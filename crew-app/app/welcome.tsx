import { useEffect, useRef } from 'react';
import { Animated, Easing, View } from 'react-native';
import { router } from 'expo-router';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import { useApp, useL } from '@/store';
import { CharKey, Character, Logo } from '@/look';
import { useTheme } from '@/theme';
import { CTA, Screen, Seg, T } from '@/ui';

/* The race, copied from the approved Welcome design: eight lanes, each character surging back and forth
 * on its own rhythm (rA / rB / rC), speed streaks flying past, soft colour fog drifting behind. */
const KEYS = {
  rA: { at: [0, 0.22, 0.4, 0.62, 0.82, 1], x: [-90, 60, 110, -20, -110, -90] },
  rB: { at: [0, 0.2, 0.45, 0.7, 0.88, 1], x: [90, -60, -110, 30, 120, 90] },
  rC: { at: [0, 0.25, 0.5, 0.75, 1], x: [0, 110, 40, -110, 0] },
};
type Lane = { name: CharKey; k: keyof typeof KEYS; left: number; top: number; dur: number; delay: number; s: number };
const LANES: Lane[] = [
  { name: 'swim', k: 'rA', left: 112, top: 0, dur: 4.2, delay: 0, s: 50 },
  { name: 'boxing', k: 'rB', left: 222, top: 14, dur: 4.8, delay: -2.1, s: 46 },
  { name: 'golf', k: 'rC', left: 170, top: 52, dur: 3.8, delay: -3.3, s: 48 },
  { name: 'tennis', k: 'rC', left: 112, top: 86, dur: 4.0, delay: -0.6, s: 74 },
  { name: 'football', k: 'rB', left: 204, top: 92, dur: 3.6, delay: -1.2, s: 68 },
  { name: 'padel', k: 'rA', left: 178, top: 150, dur: 3.4, delay: -1.7, s: 104 },
  { name: 'basketball', k: 'rC', left: 116, top: 234, dur: 4.4, delay: -3.0, s: 96 },
  { name: 'running', k: 'rB', left: 168, top: 279, dur: 3.9, delay: -2.6, s: 104 },
];
// top, width, seconds per pass, start fraction
const STREAKS = [[30, 70, 1.1, 0.2], [84, 110, 0.9, 0.7], [130, 60, 1.3, 0.4], [176, 90, 1.0, 0.9], [214, 130, 0.8, 0.1], [262, 80, 1.2, 0.5], [300, 100, 0.95, 0.3], [330, 60, 1.15, 0.8]];
const ease = Easing.bezier(0.45, 0, 0.55, 1);

/** Run t from `from` to 1 once, then loop 0→1 forever. Keeps every lane out of step, like the design. */
function useLoop(seconds: number, from: number) {
  const t = useRef(new Animated.Value(from)).current;
  useEffect(() => {
    const ms = seconds * 1000;
    let alive = true;
    Animated.timing(t, { toValue: 1, duration: Math.max(1, ms * (1 - from)), easing: Easing.linear, useNativeDriver: true }).start(() => {
      if (!alive) return;
      t.setValue(0);
      Animated.loop(Animated.timing(t, { toValue: 1, duration: ms, easing: Easing.linear, useNativeDriver: true })).start();
    });
    return () => { alive = false; t.stopAnimation(); };
  }, []);
  return t;
}

function Racer({ l }: { l: Lane }) {
  const t = useLoop(l.dur, ((-l.delay) % l.dur) / l.dur);
  const K = KEYS[l.k];
  // ease each leg like the design's cubic-bezier by sampling between key points
  const at: number[] = [], xs: number[] = [];
  for (let i = 0; i < K.at.length - 1; i++) {
    for (let j = 0; j < 6; j++) {
      const p = j / 6;
      at.push(K.at[i] + (K.at[i + 1] - K.at[i]) * p);
      xs.push(K.x[i] + (K.x[i + 1] - K.x[i]) * ease(p));
    }
  }
  at.push(1); xs.push(K.x[K.x.length - 1]);
  // a little stretch while it surges: the motion-blur feel without a blur filter
  const stretch = at.map((_, i) => (i === 0 ? 1 : 1 + Math.min(0.12, Math.abs(xs[i] - xs[i - 1]) / 300)));
  return (
    <Animated.View style={{ position: 'absolute', left: l.left, top: l.top, transform: [{ translateX: t.interpolate({ inputRange: at, outputRange: xs }) }, { scaleX: t.interpolate({ inputRange: at, outputRange: stretch }) }] }}>
      <Character name={l.name} size={l.s} wind />
    </Animated.View>
  );
}

function Streak({ top, w, dur, from, color }: { top: number; w: number; dur: number; from: number; color: string }) {
  const t = useLoop(dur, from);
  return <Animated.View style={{ position: 'absolute', left: 0, top, width: w, height: 2, borderRadius: 2, backgroundColor: color, opacity: 0.4, transform: [{ translateX: t.interpolate({ inputRange: [0, 1], outputRange: [440, -160] }) }] }} />;
}

/** Soft colour fog: a big radial light drifting slowly behind the race. */
function Fog({ x, y, size, color, delay }: { x: number; y: number; size: number; color: string; delay: number }) {
  const t = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const a = Animated.loop(Animated.sequence([
      Animated.delay(delay),
      Animated.timing(t, { toValue: 1, duration: 9000, easing: ease, useNativeDriver: true }),
      Animated.timing(t, { toValue: 0, duration: 9000, easing: ease, useNativeDriver: true }),
    ]));
    a.start();
    return () => a.stop();
  }, []);
  const id = `fog${color.slice(1)}`;
  return (
    <Animated.View pointerEvents="none" style={{ position: 'absolute', left: x, top: y, width: size, height: size, transform: [{ translateX: t.interpolate({ inputRange: [0, 1], outputRange: [0, 40] }) }, { translateY: t.interpolate({ inputRange: [0, 1], outputRange: [0, -30] }) }, { scale: t.interpolate({ inputRange: [0, 1], outputRange: [1, 1.2] }) }] }}>
      <Svg width={size} height={size}>
        <Defs><RadialGradient id={id} cx="50%" cy="50%" rx="50%" ry="50%"><Stop offset="0" stopColor={color} stopOpacity={0.55} /><Stop offset="1" stopColor={color} stopOpacity={0} /></RadialGradient></Defs>
        <Rect width={size} height={size} fill={`url(#${id})`} />
      </Svg>
    </Animated.View>
  );
}

export default function Welcome() {
  const { tr, rtl } = useL();
  const { c, dark } = useTheme();
  const set = useApp((s) => s.set);
  return (
    <Screen scroll={false} footer={
      <View style={{ gap: 10 }}>
        <T size={13} sub align="center">{tr('Your people for every game, near you', 'ناسك لكل لعبة، قريبين منك')}</T>
        <CTA label={tr('Find my crew', 'دوّر شلّتك')} onPress={() => router.push('/phone')} secondary={tr('I already have an account', 'عندي حساب من قبل')} onSecondary={() => router.push('/phone')} />
      </View>
    }>
      <View pointerEvents="none" style={{ position: 'absolute', left: -16, right: -16, top: 0, height: 700, opacity: dark ? 1 : 0.7 }}>
        <Fog x={-60} y={40} size={300} color="#9BE15D" delay={0} />
        <Fog x={180} y={120} size={280} color="#C77DFF" delay={3000} />
        <Fog x={40} y={300} size={300} color="#FF9F45" delay={6000} />
      </View>
      <View style={{ flexDirection: 'row', justifyContent: rtl ? 'flex-start' : 'flex-end' }}>
        <View style={{ width: 170 }}>
          <Seg items={['English', 'العربية']} value={rtl ? 1 : 0} onChange={(i) => set({ lang: i ? 'ar' : 'en' })} />
        </View>
      </View>
      {/* the race keeps the same layout in both languages */}
      <View style={{ height: 403, marginTop: 18, marginHorizontal: -16, overflow: 'hidden', direction: 'ltr' }}>
        {STREAKS.map(([top, w, dur, from], i) => <Streak key={i} top={top} w={w} dur={dur} from={from} color={c.sub} />)}
        {LANES.map((l) => <Racer key={l.name} l={l} />)}
      </View>
      <View style={{ alignItems: 'center', marginTop: 40 }}>
        <Logo width={178} />
      </View>
    </Screen>
  );
}
