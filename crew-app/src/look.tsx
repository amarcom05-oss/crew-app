/**
 * The cro look: characters, the moving colour light inside main buttons, the logo and the sport banner.
 * Motion rules from the design: characters never float. They blink, their head marks pulse,
 * and button lights drift slowly inside the button.
 */
import { ReactNode, useEffect, useId, useMemo, useRef } from 'react';
import { Animated, Easing, Image, StyleProp, Text, View, ViewStyle } from 'react-native';
import Svg, { Circle, Defs, Ellipse, G, Line, LinearGradient as SvgLinear, Path, RadialGradient, Stop } from 'react-native-svg';
import { useTheme } from './theme';
import type { SportId } from './data';

/* ---------------- characters ---------------- */
type CharArt = { body: any; eyes?: any; marks?: any; marksLight?: any; eye: [number, number] };
export const CHARS: Record<string, CharArt> = {
  badge: { body: require('../assets/chars/badge.png'), eyes: require('../assets/chars/badge-eyes.png'), eye: [0.485, 0.387] },
  badminton: { body: require('../assets/chars/badminton.png'), eyes: require('../assets/chars/badminton-eyes.png'), eye: [0.567, 0.394] },
  basketball: { body: require('../assets/chars/basketball.png'), eyes: require('../assets/chars/basketball-eyes.png'), marks: require('../assets/chars/basketball-marks.png'), marksLight: require('../assets/chars/basketball-marks-light.png'), eye: [0.645, 0.428] },
  boxing: { body: require('../assets/chars/boxing.png'), eyes: require('../assets/chars/boxing-eyes.png'), eye: [0.501, 0.436] },
  chill: { body: require('../assets/chars/chill.png'), eyes: require('../assets/chars/chill-eyes.png'), eye: [0.539, 0.485] },
  cycling: { body: require('../assets/chars/cycling.png'), eyes: require('../assets/chars/cycling-eyes.png'), eye: [0.723, 0.468] },
  football: { body: require('../assets/chars/football.png'), eyes: require('../assets/chars/football-eyes.png'), eye: [0.523, 0.377] },
  golf: { body: require('../assets/chars/golf.png'), eyes: require('../assets/chars/golf-eyes.png'), eye: [0.640, 0.440] },
  gym: { body: require('../assets/chars/gym.png'), eyes: require('../assets/chars/gym-eyes.png'), marks: require('../assets/chars/gym-marks.png'), marksLight: require('../assets/chars/gym-marks-light.png'), eye: [0.591, 0.451] },
  hype: { body: require('../assets/chars/hype.png'), eyes: require('../assets/chars/hype-eyes.png'), marks: require('../assets/chars/hype-marks.png'), marksLight: require('../assets/chars/hype-marks-light.png'), eye: [0.508, 0.436] },
  joy: { body: require('../assets/chars/joy.png'), eyes: require('../assets/chars/joy-eyes.png'), marksLight: require('../assets/chars/joy-marks-light.png'), eye: [0.555, 0.461] },
  orbit: { body: require('../assets/chars/orbit.png'), eyes: require('../assets/chars/orbit-eyes.png'), eye: [0.690, 0.434] },
  padel: { body: require('../assets/chars/padel.png'), eyes: require('../assets/chars/padel-eyes.png'), eye: [0.600, 0.400] },
  play: { body: require('../assets/chars/play.png'), eyes: require('../assets/chars/play-eyes.png'), eye: [0.672, 0.416] },
  running: { body: require('../assets/chars/running.png'), eyes: require('../assets/chars/running-eyes.png'), eye: [0.672, 0.450] },
  spark: { body: require('../assets/chars/spark.png'), eyes: require('../assets/chars/spark-eyes.png'), eye: [0.604, 0.364] },
  stats: { body: require('../assets/chars/stats.png'), eyes: require('../assets/chars/stats-eyes.png'), eye: [0.515, 0.332] },
  swim: { body: require('../assets/chars/swim.png'), eyes: require('../assets/chars/swim-eyes.png'), eye: [0.681, 0.453] },
  tennis: { body: require('../assets/chars/tennis.png'), eyes: require('../assets/chars/tennis-eyes.png'), marks: require('../assets/chars/tennis-marks.png'), marksLight: require('../assets/chars/tennis-marks-light.png'), eye: [0.558, 0.451] },
  trophy: { body: require('../assets/chars/trophy.png'), eyes: require('../assets/chars/trophy-eyes.png'), marks: require('../assets/chars/trophy-marks.png'), marksLight: require('../assets/chars/trophy-marks-light.png'), eye: [0.545, 0.397] },
  whistle: { body: require('../assets/chars/whistle.png'), eyes: require('../assets/chars/whistle-eyes.png'), marks: require('../assets/chars/whistle-marks.png'), marksLight: require('../assets/chars/whistle-marks-light.png'), eye: [0.479, 0.397] },
};
export type CharKey = keyof typeof CHARS;

/** Which character stands for each sport. Sports without their own character return undefined. */
export const SPORT_CHAR: Partial<Record<SportId, CharKey>> = {
  padel: 'padel', football: 'football', gym: 'gym', running: 'running', tennis: 'tennis', basketball: 'basketball', cycling: 'cycling',
};

const loop = (_v: Animated.Value, seq: Animated.CompositeAnimation[]) => Animated.loop(Animated.sequence(seq));

/** One character. `size` is the box it sits in; the art spills a little past it, like the design. */
export function Character({ name, size = 64, style }: { name: CharKey | string; size?: number; style?: StyleProp<ViewStyle> }) {
  const { dark } = useTheme();
  const art = CHARS[name] ?? CHARS.joy;
  const blink = useRef(new Animated.Value(1)).current;
  const pulse = useRef(new Animated.Value(0)).current;
  const wait = useMemo(() => 2600 + Math.floor(Math.random() * 2400), []);
  useEffect(() => {
    const b = loop(blink, [
      Animated.delay(wait),
      Animated.timing(blink, { toValue: 0.12, duration: 70, useNativeDriver: true }),
      Animated.timing(blink, { toValue: 1, duration: 110, useNativeDriver: true }),
    ]);
    const p = loop(pulse, [
      Animated.timing(pulse, { toValue: 1, duration: 900, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      Animated.timing(pulse, { toValue: 0, duration: 900, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
    ]);
    b.start(); p.start();
    return () => { b.stop(); p.stop(); };
  }, []);
  const big = size * 1.32;
  const img = { position: 'absolute' as const, left: 0, top: 0, width: big, height: big };
  const marks = dark ? art.marks : art.marksLight ?? art.marks;
  return (
    <View style={[{ width: size, height: size }, style]} pointerEvents="none">
      <View style={{ position: 'absolute', left: -size * 0.16, top: -size * 0.16, width: big, height: big }}>
        <Image source={art.body} style={img} />
        {art.eyes ? (
          <Animated.Image source={art.eyes} style={[img, { transformOrigin: `${art.eye[0] * 100}% ${art.eye[1] * 100}%`, transform: [{ scaleY: blink }] }]} />
        ) : null}
        {marks ? (
          <Animated.Image source={marks} style={[img, { opacity: pulse.interpolate({ inputRange: [0, 1], outputRange: [0.55, 1] }), transform: [{ scale: pulse.interpolate({ inputRange: [0, 1], outputRange: [0.97, 1.03] }) }] }]} />
        ) : null}
      </View>
    </View>
  );
}

/* ---------------- moving light ---------------- */
const sid = (s: string) => s.replace(/[^a-zA-Z0-9]/g, '');

function Blob({ color, w, h, id }: { color: string; w: number; h: number; id: string }) {
  return (
    <Svg width={w} height={h}>
      <Defs>
        <RadialGradient id={id} cx="50%" cy="50%" rx="50%" ry="50%">
          <Stop offset="0" stopColor={color} stopOpacity={0.95} />
          <Stop offset="0.55" stopColor={color} stopOpacity={0.45} />
          <Stop offset="1" stopColor={color} stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <Ellipse cx={w / 2} cy={h / 2} rx={w / 2} ry={h / 2} fill={`url(#${id})`} />
    </Svg>
  );
}

/**
 * Two soft lights that drift toward each other and back (6 s), like the approved button "option A".
 * Light mode: they sit low and spill just past the bottom edge. Dark mode: kept inside, dimmer.
 */
export function Lights({ g1, g2, w, h, inside }: { g1: string; g2: string; w: number; h: number; inside?: boolean }) {
  const id = sid(useId());
  const t = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const a = Animated.loop(Animated.sequence([
      Animated.timing(t, { toValue: 1, duration: 6000, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      Animated.timing(t, { toValue: 0, duration: 6000, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
    ]));
    a.start();
    return () => a.stop();
  }, []);
  const bw = w * 0.62, bh = h * (inside ? 1.5 : 1.35);
  const top = h * (inside ? 0.35 : 0.42);
  const travel = w * 0.36;
  const op = inside ? 0.5 : 0.62;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 0, top: 0, width: w, height: h }}>
      <Animated.View style={{ position: 'absolute', left: w * 0.02, top, opacity: op, transform: [{ translateX: t.interpolate({ inputRange: [0, 1], outputRange: [0, travel] }) }, { scale: t.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 1.12, 0.95] }) }] }}>
        <Blob color={g1} w={bw} h={bh} id={`a${id}`} />
      </Animated.View>
      <Animated.View style={{ position: 'absolute', right: w * 0.02, top, opacity: op, transform: [{ translateX: t.interpolate({ inputRange: [0, 1], outputRange: [0, -travel] }) }, { scale: t.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 0.92, 1.08] }) }] }}>
        <Blob color={g2} w={bw} h={bh} id={`b${id}`} />
      </Animated.View>
    </View>
  );
}

/** Two lights circling each other inside a round button (the tab bar's create button, 5 s). */
export function OrbitLights({ g1, g2, size }: { g1: string; g2: string; size: number }) {
  const id = sid(useId());
  const t = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const a = Animated.loop(Animated.timing(t, { toValue: 1, duration: 5000, easing: Easing.linear, useNativeDriver: true }));
    a.start();
    return () => a.stop();
  }, []);
  const b = size * 0.8;
  const r = size * 0.22;
  const steps = [0, 0.25, 0.5, 0.75, 1];
  const xs = (s: number) => steps.map((_, i) => s * r * Math.cos((i / 4) * Math.PI * 2));
  const ys = (s: number) => steps.map((_, i) => s * r * Math.sin((i / 4) * Math.PI * 2));
  const at = (s: number) => [{ translateX: t.interpolate({ inputRange: steps, outputRange: xs(s) }) }, { translateY: t.interpolate({ inputRange: steps, outputRange: ys(s) }) }];
  const pos = { position: 'absolute' as const, left: (size - b) / 2, top: (size - b) / 2, opacity: 0.85 };
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 0, top: 0, width: size, height: size }}>
      <Animated.View style={[pos, { transform: at(1) }]}><Blob color={g1} w={b} h={b} id={`a${id}`} /></Animated.View>
      <Animated.View style={[pos, { transform: at(-1) }]}><Blob color={g2} w={b} h={b} id={`b${id}`} /></Animated.View>
    </View>
  );
}

/* ---------------- logo ---------------- */
const LOGO = [
  'M90.451 79.389A50 50 0 1 1 90.451 20.611A9.0 9.0 0 0 1 75.889 31.191A32 32 0 1 0 75.889 68.809A9.0 9.0 0 0 1 90.451 79.389Z',
  'M127 91V34A34 34 0 0 1 161 0H218A9.0 9.0 0 0 1 218 18H161A16 16 0 0 0 145 34V91A9.0 9.0 0 0 1 127 91Z',
  'M167.636 53.364L211.636 97.364A9.0 9.0 0 0 0 224.364 84.636L180.364 40.636A9.0 9.0 0 0 0 167.636 53.364Z',
  'M250 50A50 50 0 1 0 350 50A50 50 0 1 0 250 50ZM268 50A32 32 0 1 1 332 50A32 32 0 1 1 268 50Z',
];
/** The approved "arrow R" cro wordmark, black on light, white on dark. */
export function Logo({ width = 178, color }: { width?: number; color?: string }) {
  const { c } = useTheme();
  return (
    <Svg width={width} height={(width * 100) / 350} viewBox="0 0 350 100" accessibilityLabel="cro">
      {LOGO.map((d, i) => <Path key={i} d={d} fill={color ?? c.ink} fillRule="evenodd" />)}
    </Svg>
  );
}

/* ---------------- sport banner ---------------- */
type BannerSpec = { top: string; bottom: string; glow: string; line: string; ball: string };
const BANNERS: Partial<Record<SportId, BannerSpec>> & { padel: BannerSpec } = {
  padel: { top: '#163A2B', bottom: '#0E2A1F', glow: '#9BE15D', line: 'rgba(255,255,255,0.62)', ball: '#E9FF7A' },
};

/** Point on the ball's rally arc (near court → over the net → far court). */
function arc(p: number) {
  const x0 = 128, y0 = 186, cx = 176, cy = 34, x1 = 228, y1 = 96;
  const x = (1 - p) * (1 - p) * x0 + 2 * (1 - p) * p * cx + p * p * x1;
  const y = (1 - p) * (1 - p) * y0 + 2 * (1 - p) * p * cy + p * p * y1;
  return [18 + x * 0.9, 36 + y * 0.9];
}

/** The sport page's top card: the court in the sport's colours and a ball rallying back and forth. */
export function SportBanner({ sport, title, sub, width, rtl }: { sport: SportId; title: string; sub: string; width: number; rtl?: boolean }) {
  const s = BANNERS[sport] ?? BANNERS.padel;
  const h = 236;
  const k = width / 358;
  const t = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const ease = Easing.bezier(0.45, 0, 0.55, 1);
    const a = Animated.loop(Animated.sequence([
      Animated.timing(t, { toValue: 1, duration: 1300, easing: ease, useNativeDriver: true }),
      Animated.timing(t, { toValue: 0, duration: 1300, easing: ease, useNativeDriver: true }),
    ]));
    a.start();
    return () => a.stop();
  }, []);
  const n = 12;
  const inR = Array.from({ length: n + 1 }, (_, i) => i / n);
  const pts = inR.map(arc);
  const bx = t.interpolate({ inputRange: inR, outputRange: pts.map((p) => p[0] * k) });
  const by = t.interpolate({ inputRange: inR, outputRange: pts.map((p) => p[1] * k) });
  const bs = t.interpolate({ inputRange: [0, 1], outputRange: [1, 0.62] });
  const shx = t.interpolate({ inputRange: [0, 1], outputRange: [(18 + 128 * 0.9) * k, (18 + 228 * 0.9) * k] });
  const shy = t.interpolate({ inputRange: [0, 1], outputRange: [(36 + 190 * 0.9) * k, (36 + 99 * 0.9) * k] });
  const X = (tt: number, side: number) => (side < 0 ? 104 - 82 * tt : 254 + 82 * tt);
  const Y = (tt: number) => 70 + 144 * tt;
  const hl = (tt: number) => <Line x1={X(tt, -1)} y1={Y(tt)} x2={X(tt, 1)} y2={Y(tt)} stroke={s.line} strokeWidth={1.1} />;
  const net = 0.44;
  const id = sid(useId());
  return (
    <View style={{ width, height: h * k, borderRadius: 30, overflow: 'hidden', backgroundColor: s.bottom }}>
      <Svg width={width} height={h * k} viewBox="0 0 358 236" style={{ position: 'absolute' }}>
        <Defs>
          <SvgLinear id={`bg${id}`} x1="0" y1="0" x2="0" y2="1"><Stop offset="0" stopColor={s.top} /><Stop offset="1" stopColor={s.bottom} /></SvgLinear>
          <RadialGradient id={`gl${id}`} cx="78%" cy="10%" rx="80%" ry="70%"><Stop offset="0" stopColor={s.glow} stopOpacity={0.25} /><Stop offset="0.7" stopColor={s.glow} stopOpacity={0} /></RadialGradient>
          <SvgLinear id={`ct${id}`} x1="0" y1="0" x2="0" y2="1"><Stop offset="0" stopColor={s.top} /><Stop offset="1" stopColor="#1F5A3E" /></SvgLinear>
        </Defs>
        <Path d="M0 0H358V236H0Z" fill={`url(#bg${id})`} />
        <Path d="M0 0H358V236H0Z" fill={`url(#gl${id})`} />
        <G transform="translate(18 36) scale(0.9)">
          <Path d={`M${X(0, -1)} ${Y(0)} L${X(0, -1)} ${Y(0) - 26} L${X(0, 1)} ${Y(0) - 26} L${X(0, 1)} ${Y(0)}`} fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.25)" strokeWidth={0.8} />
          <Path d={`M${X(0, -1)} ${Y(0)} L${X(0, -1)} ${Y(0) - 26} L${X(0.3, -1)} ${Y(0.3) - 30} L${X(0.3, -1)} ${Y(0.3)}`} fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.18)" strokeWidth={0.8} />
          <Path d={`M${X(0, 1)} ${Y(0)} L${X(0, 1)} ${Y(0) - 26} L${X(0.3, 1)} ${Y(0.3) - 30} L${X(0.3, 1)} ${Y(0.3)}`} fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.18)" strokeWidth={0.8} />
          <Path d={`M${X(0, -1)} ${Y(0)} L${X(0, 1)} ${Y(0)} L${X(1, 1)} ${Y(1)} L${X(1, -1)} ${Y(1)} Z`} fill={`url(#ct${id})`} stroke={s.line} strokeWidth={1.6} />
          {hl(0.17)}{hl(0.74)}
          <Line x1={179} y1={Y(0.17)} x2={179} y2={Y(0.74)} stroke={s.line} strokeWidth={1.1} />
          <Path d={`M${X(net, -1) - 6} ${Y(net)} L${X(net, -1) - 6} ${Y(net) - 9} L${X(net, 1) + 6} ${Y(net) - 9} L${X(net, 1) + 6} ${Y(net)}`} fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.35)" strokeWidth={0.8} />
          <Line x1={X(net, -1) - 6} y1={Y(net)} x2={X(net, 1) + 6} y2={Y(net)} stroke="#FFFFFF" strokeWidth={2.2} opacity={0.9} />
        </G>
      </Svg>
      <Animated.View style={{ position: 'absolute', left: -7 * k, top: -2.6 * k, width: 14 * k, height: 5.2 * k, borderRadius: 7 * k, backgroundColor: 'rgba(0,0,0,0.45)', transform: [{ translateX: shx }, { translateY: shy }, { scaleX: bs }] }} />
      <Animated.View style={{ position: 'absolute', left: -16 * k, top: -16 * k, width: 32 * k, height: 32 * k, transform: [{ translateX: bx }, { translateY: by }, { scale: bs }] }}>
        <Svg width={32 * k} height={32 * k} viewBox="-16 -16 32 32">
          <Defs><RadialGradient id={`bl${id}`} cx="50%" cy="50%" rx="50%" ry="50%"><Stop offset="0" stopColor={s.ball} stopOpacity={0.55} /><Stop offset="1" stopColor={s.ball} stopOpacity={0} /></RadialGradient></Defs>
          <Circle r={16} fill={`url(#bl${id})`} />
          <Circle r={6.5} fill={s.ball} />
          <Path d="M-6 -1 Q 0 3 6 -1" stroke="rgba(0,0,0,0.25)" strokeWidth={1} fill="none" />
        </Svg>
      </Animated.View>
      <View style={{ position: 'absolute', top: 18, [rtl ? 'right' : 'left']: 20, gap: 2 }}>
        <Title text={title} rtl={rtl} />
        <Sub text={sub} rtl={rtl} />
      </View>
    </View>
  );
}

/* tiny text helpers kept local so this file does not import ui.tsx (ui imports it) */
const Title = ({ text, rtl }: { text: string; rtl?: boolean }) => (
  <Text style={{ color: '#FFFFFF', fontSize: 34, lineHeight: rtl ? 50 : 38, fontFamily: rtl ? 'IBMPlexSansArabic_600SemiBold' : 'InterTight_600SemiBold', letterSpacing: rtl ? 0 : -1, textAlign: rtl ? 'right' : 'left' }}>{text}</Text>
);
const Sub = ({ text, rtl }: { text: string; rtl?: boolean }) => (
  <Text style={{ color: 'rgba(255,255,255,0.72)', fontSize: 13, lineHeight: rtl ? 21 : 18, fontFamily: rtl ? 'IBMPlexSansArabic_400Regular' : 'InterTight_400Regular', textAlign: rtl ? 'right' : 'left' }}>{text}</Text>
);

export type { ReactNode };
