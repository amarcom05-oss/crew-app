import { useEffect, useMemo, useRef, useState } from 'react';
import { AppState, Platform, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Moving, { Extrapolation, interpolate, SharedValue, useAnimatedProps, useAnimatedStyle, useFrameCallback, useReducedMotion, useSharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Defs, LinearGradient as Ramp, Path, Stop } from 'react-native-svg';
import { useL } from './store';
import { useTheme } from './theme';

/* The logo's opening, as in the brand film: light comes up behind the soft square, the letters are drawn one after the other, the light changes colour, and the square sinks away with the app behind it. */

/** The same dark the phone shows while the app loads, so nothing jumps when this takes over. */
export const NIGHT = '#0A0A0D';
const INK = '#050507';
/** The widths of the strokes that make the edge's glow, widest first. */
const GLOW = Array.from({ length: 24 }, (_, k) => 48 - k * 2);
/** The lights in turn, left and right, each with the pale colour of its edge. */
const LIGHTS = [['#F0744F', '#F7B24B', '#FFE9D6'], ['#8F7BF2', '#EA6FC4', '#FBE6FF'], ['#4A72F2', '#5FAEF7', '#E3F0FF']];
/** The letters' strokes in drawing order: path, length, start and end. */
const LETTERS: [string, number, number, number][] = [
  ['M86.27 26.9A43 43 0 1 0 86.27 73.1', 221.5, 520, 960], ['M134 93V34A27 27 0 0 1 161 7H220', 160.5, 640, 1120], ['M172 45L220 93', 68, 840, 1120], ['M300 7A43 43 0 0 1 300 93A43 43 0 0 1 300 7', 270.5, 960, 1460],
];
/** The letters are done at HOLD. Only then does the app load, behind a picture that stands still, so loading never breaks the movement. From there the light changes until STAY, and LEAVE is the way out. */
const HOLD = 1480, STAY = 2120, LEAVE = 620;
/** The longest step the film takes between two pictures: after a hitch it goes on from where it was instead of jumping ahead. */
const STEP = 26;
/** How far a part of the film has come at moment `t`, from 0 to 1: slow, quick, slow. With `out` it starts quick. */
const part = (t: number, from: number, to: number, out = false) => { 'worklet'; const x = interpolate(t, [from, to], [0, 1], Extrapolation.CLAMP); return out ? 1 - (1 - x) ** 3 : x < 0.5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2; };

/** Once each time the app is opened. On the web, where the app is only tried out, it has to be asked for. */
let played = Platform.OS === 'web' && !(typeof location !== 'undefined' && location.hash === '#intro');
export const useIntro = () => useState(() => { const show = !played; played = true; return show; });

const Stroke = Moving.createAnimatedComponent(Path);
function Letter({ d, len, from, to, t, calm }: { d: string; len: number; from: number; to: number; t: SharedValue<number>; calm: boolean }) {
  const draw = useAnimatedProps(() => { const p = calm ? 1 : part(t.value, from, to); return { strokeDashoffset: len * (1 - p), strokeOpacity: p > 0.001 ? 1 : 0 }; });
  return <Stroke d={d} fill="none" stroke="#FFFFFF" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={[len, len + 40]} animatedProps={draw} />;
}
/** One of the lights, there only during its turn. The sky's cover one another; what you can see through (`thin`) also has to go when the next one is there. */
function Turn({ i, t, thin, children }: { i: number; t: SharedValue<number>; thin?: boolean; children: any }) {
  const on = useAnimatedStyle(() => { const come = (k: number, late: number) => { 'worklet'; return part(t.value, HOLD + (k - 1) * 290 + late, HOLD + 350 + (k - 1) * 290 + late); }; return { opacity: (i ? come(i, 0) : 1) * (thin && i < LIGHTS.length - 1 ? 1 - come(i + 1, 40) : 1) }; });
  return <Moving.View style={[StyleSheet.absoluteFill, on]}>{children}</Moving.View>;
}

/** `onStart`: its first picture is there. `onOpen`: time to load the app; `open` says that it has. `onLight`: the page behind shows. */
export function Intro({ open, onStart, onOpen, onLight, onDone }: { open: boolean; onStart: () => void; onOpen: () => void; onLight: () => void; onDone: () => void }) {
  const { dark } = useTheme(), { tr } = useL();
  const { width: W, height: H } = useWindowDimensions(), calm = useReducedMotion(), t = useSharedValue(0), out = useSharedValue(0), leaving = useSharedValue(false);
  /* the soft square is almost as wide as the screen, and goes on past its bottom */
  const top = Math.max(H * 0.16, H / 2 - Math.min(W * 0.36, 210)), a = W * 0.478, b = Math.min(a, 330), rise = Math.min(H * 0.17, 170), pad = 60, logo = Math.min(W * 0.5, 300);
  const edge = useMemo(() => {
    const n = 2.9, P: string[] = [`M${W / 2 - a} ${H + 80}`];
    for (let k = 0; k <= 72; k++) { const q = Math.PI * (1 - k / 72), x = Math.cos(q), y = Math.sin(q); P.push(`L${(W / 2 + a * Math.sign(x) * Math.abs(x) ** (2 / n)).toFixed(2)} ${(pad + b - b * Math.abs(y) ** (2 / n)).toFixed(2)}`); }
    return [...P, `L${W / 2 + a} ${H + 80}`].join('');
  }, [W, H]);

  const end = () => { onOpen(); onLight(); onDone(); };
  /* one clock for everything, on the thread that draws. A touch leaves as soon as the app is there */
  const asked = useSharedValue(false), there = useSharedValue(false), hurry = useSharedValue(false);
  const clock = useFrameCallback(({ timeSincePreviousFrame: gap }) => {
    const step = Math.min(gap ?? 0, STEP);
    if (!leaving.value) {
      t.value = Math.min(t.value + step, there.value && !calm ? STAY : HOLD);
      if (t.value >= HOLD && !asked.value) { asked.value = true; scheduleOnRN(onOpen); }
      if (there.value && (hurry.value || t.value >= (calm ? HOLD : STAY))) leaving.value = true;
      return;
    }
    const was = out.value; if (was >= 1) return;
    out.value = Math.min(was + step / LEAVE, 1); if (was < 0.35 && out.value >= 0.35) scheduleOnRN(onLight); if (out.value >= 1) scheduleOnRN(onDone);
  }, false);
  const begun = useRef(false), begin = () => { if (begun.current) return; begun.current = true; onStart(); requestAnimationFrame(() => requestAnimationFrame(() => clock.setActive(true))); };
  useEffect(() => { if (!open) return; const settle = setTimeout(() => { there.value = true; }, 140), late = setTimeout(end, 5000); /* never stay on top of the app, whatever happens */ return () => { clearTimeout(settle); clearTimeout(late); }; }, [open]);
  useEffect(() => { const slow = setTimeout(onOpen, 4000); return () => clearTimeout(slow); }, []); /* and the app loads even if nothing is being drawn */
  useEffect(() => { const on = AppState.addEventListener('change', (s) => { if (s === 'background') end(); }); return () => on.remove(); }, []); /* left during it: the app itself is there when you come back */
  const skip = () => { hurry.value = true; asked.value = true; onOpen(); };

  /* on the way out to a light page the shade goes first, so it is the light that turns into the app, never a grey haze. After a very early touch the light comes up on the way */
  const lit = (now: number) => { 'worklet'; return dark ? now : Math.max(now, part(out.value, 0, 0.3, true)); };
  const night = useAnimatedStyle(() => ({ opacity: 1 - part(out.value, 0.2, 0.85) }));
  const shade = useAnimatedStyle(() => ({ opacity: dark ? 1 : 1 - part(out.value, 0, 0.4, true) }));
  const sky = useAnimatedStyle(() => ({ opacity: lit(calm ? part(t.value, 0, 400) : part(t.value, 160, 1050)) }));
  const body = useAnimatedStyle(() => ({ opacity: calm ? 1 - part(out.value, 0, 0.7) : 1, transform: [{ translateY: calm ? 0 : rise * (1 - part(t.value, 0, 1000)) + (H - top + 40) * part(out.value, 0, 1) }] }));
  const light = useAnimatedStyle(() => ({ opacity: lit(part(t.value, 0, 620, true)) }));
  const word = useAnimatedStyle(() => ({ opacity: (calm ? part(t.value, 200, 600) : 1) * (1 - part(out.value, 0, 0.4)) }));

  return (
    <Pressable accessible accessibilityViewIsModal accessibilityLabel="cro" accessibilityHint={tr('Skips the opening', 'يتخطّى الانترو')} onPress={skip} onLayout={begin} style={[StyleSheet.absoluteFill, { direction: 'ltr', overflow: 'hidden' }]}>
      <Moving.View style={[StyleSheet.absoluteFill, { backgroundColor: NIGHT }, night]}>
        <Moving.View style={[StyleSheet.absoluteFill, sky]}>
          {LIGHTS.map(([l, r], i) => <Turn key={i} i={i} t={t}><LinearGradient colors={[l, r] as [string, string]} start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }} style={StyleSheet.absoluteFill} /></Turn>)}
          <Moving.View style={[StyleSheet.absoluteFill, shade]}>
            <LinearGradient colors={['rgba(10,10,13,0.74)', 'rgba(10,10,13,0.3)', 'rgba(10,10,13,0)']} locations={[0, 0.55, 1]} style={{ position: 'absolute', top: 0, left: 0, right: 0, height: top }} />
            <LinearGradient colors={['rgba(10,10,13,0)', 'rgba(10,10,13,0.62)', 'rgba(10,10,13,0.8)']} locations={[0, 0.45, 1]} style={{ position: 'absolute', top, left: 0, right: 0, bottom: 0 }} />
          </Moving.View>
        </Moving.View>
      </Moving.View>
      <Moving.View style={[{ position: 'absolute', top: top - pad, left: 0, width: W, height: H - top + pad + 60 }, body]}>
        <Svg width={W} height={H - top + pad + 60} style={StyleSheet.absoluteFill}><Path d={edge} fill={INK} /></Svg>
        <Moving.View style={[StyleSheet.absoluteFill, light]}>
          {/* the glow is many thin strokes, so no steps show; the later lights are drawn while the picture stands still */}
          {LIGHTS.map(([l, r, pale], i) => i && !open ? null : <Turn key={i} i={i} t={t} thin><Svg width={W} height={H - top + pad + 60}><Defs><Ramp id={`edge${i}`} x1="0" y1="0" x2={W} y2="0" gradientUnits="userSpaceOnUse"><Stop offset="0" stopColor={l} /><Stop offset="1" stopColor={r} /></Ramp></Defs>
            {GLOW.map((w, k) => <Path key={w} d={edge} fill="none" stroke={`url(#edge${i})`} strokeWidth={w} strokeOpacity={0.008 + k * 0.0033} />)}<Path d={edge} fill="none" stroke={pale} strokeWidth={1.6} strokeOpacity={0.95} /></Svg></Turn>)}
        </Moving.View>
      </Moving.View>
      <Moving.View style={[{ position: 'absolute', left: (W - logo) / 2, top: H / 2 - logo / 7 }, word]}><Svg width={logo} height={(logo * 100) / 350} viewBox="0 0 350 100">{LETTERS.map(([d, len, from, to]) => <Letter key={d} d={d} len={len} from={from} to={to} t={t} calm={calm} />)}</Svg></Moving.View>
    </Pressable>
  );
}
