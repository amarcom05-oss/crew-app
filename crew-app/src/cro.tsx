import { createContext, memo, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Pressable, StyleProp, View, ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import * as Haptics from 'expo-haptics';
import { BODY } from './croBody';
import { BOX, KINDS, motion } from './croMotion';
import { Motion } from './Motion';
import { LIGHT, useTheme } from './theme';

export type Mood = 'auto' | 'listening' | 'thinking' | 'happy' | 'confused' | 'sleep';
/** False while a screen or section is out of sight, so its characters stop costing anything. */
export const Seen = createContext(true);

let calm = false;
AccessibilityInfo.isReduceMotionEnabled().then((v) => { calm = !!v; }).catch(() => {});

/* characters that arrive together come in one after the other */
let batch = 0, batchAt = 0;
const place = () => { const now = Date.now(); if (now - batchAt > 90) batch = 0; batchAt = now; return Math.min(batch++ * 32, 360); };

type P = { k: string; size: number; face?: boolean; mood?: Mood; lit?: boolean; still?: boolean; playKey?: any; label?: string; style?: StyleProp<ViewStyle>; onTap?: () => void };
/**
 * A living character. `k` is its sport. `face` shows the face instead of the sport sign.
 * Tap it to see its move, unless it sits inside something that is a button itself (`still`).
 */
export const Cro = memo(function Cro({ k, size, face = false, mood = 'auto', lit = true, still = false, playKey, label, style, onTap }: P) {
  const { dark } = useTheme(); const seen = useContext(Seen); const sport = KINDS.includes(k) ? k : 'gym';
  const [act, setAct] = useState<'' | 'play' | 'joy'>('');
  const feel = mood !== 'auto' && (face || mood !== 'sleep') ? mood : null;
  const want = act === 'play' ? 'play' : feel ?? (act === 'joy' ? 'happy' : face ? 'face' : 'sign');
  const id = `${sport}|${want}|${dark}|${lit}`;

  /* what is on show. A new look is loaded on top, then the old one is dropped, so it never blinks */
  const [stack, setStack] = useState<{ id: string; sport: string; what: string; n: number }[]>([{ id, sport, what: want, n: 0 }]);
  const n = useRef(0), alive = useRef(true), last = useRef(id);
  const press = useRef(new Animated.Value(0)).current, enter = useRef(new Animated.Value(0)).current;
  const speed = useMemo(() => 0.94 + Math.random() * 0.16, []);
  useEffect(() => { alive.current = true; Animated.spring(enter, { toValue: 1, delay: calm ? 0 : place(), stiffness: 260, damping: 15, mass: 0.7, useNativeDriver: true }).start(); return () => { alive.current = false; }; }, []);
  useEffect(() => {
    if (last.current === id) return;
    const was = last.current.split('|')[1], soft = ['sign', 'play'].includes(was) && ['sign', 'play'].includes(want); last.current = id;
    const swap = () => { if (alive.current && last.current === id) { n.current++; setStack((s) => [...s.slice(-1), { id, sport, what: want, n: n.current }]); } };
    if (soft || calm) return swap();
    // one quick dip hides the change of face, then it springs back up
    Animated.timing(press, { toValue: 1.5, duration: 70, easing: Easing.out(Easing.quad), useNativeDriver: true }).start(() => { swap(); if (alive.current) Animated.spring(press, { toValue: 0, stiffness: 340, damping: 11, mass: 0.6, useNativeDriver: true }).start(); });
  }, [id]);
  const settle = (m: number) => setStack((s) => (s.length > 1 && s[s.length - 1].n === m ? s.slice(-1) : s));

  const play = () => { if (!calm) setAct('play'); };
  const once = useRef(true);
  useEffect(() => { if (once.current) { once.current = false; return; } play(); }, [playKey]);
  useEffect(() => { if (!act) return; const t = setTimeout(() => setAct(''), act === 'joy' ? 1500 : 3200); return () => clearTimeout(t); }, [act]);
  // if it scrolls away in the middle of a move, let it finish quietly
  useEffect(() => { if (!seen && act) setAct(''); }, [seen]);

  const z = size / 120, box = useMemo<ViewStyle>(() => ({ position: 'absolute', left: BOX.x * z, top: BOX.y * z, width: BOX.w * z, height: BOX.h * z }), [z]);
  const body = (
    <Animated.View style={{ width: size, height: size, direction: 'ltr', transformOrigin: '50% 88%', opacity: enter.interpolate({ inputRange: [0, 0.35, 1], outputRange: [0, 1, 1], extrapolate: 'clamp' }), transform: [{ scale: enter.interpolate({ inputRange: [0, 1], outputRange: [0.5, 1] }) }, { scaleX: press.interpolate({ inputRange: [-1, 0, 1], outputRange: [0.94, 1, 1.07] }) }, { scaleY: press.interpolate({ inputRange: [-1, 0, 1], outputRange: [1.09, 1, 0.89] }) }] }}>
      {stack.map((s) => { const [, , dk, lt] = s.id.split('|'); return <Motion key={s.n} source={motion(s.sport, s.what, LIGHT[s.sport], dk === 'true', lt === 'true')} loop={s.what !== 'play'} on={seen && !calm} speed={s.what === 'play' ? 1 : speed} style={box} onReady={() => settle(s.n)} onDone={s.what === 'play' ? () => setAct(face ? 'joy' : '') : undefined} />; })}
    </Animated.View>
  );
  if (still) return <View pointerEvents="none" accessibilityLabel={label} style={style}>{body}</View>;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label ?? k} style={style}
      onPressIn={() => Animated.spring(press, { toValue: 1, stiffness: 500, damping: 26, mass: 0.5, useNativeDriver: true }).start()} onPressOut={() => Animated.spring(press, { toValue: 0, stiffness: 340, damping: 10, mass: 0.6, useNativeDriver: true }).start()}
      onPress={() => { Haptics.selectionAsync().catch(() => {}); play(); onTap?.(); }}>{body}</Pressable>
  );
});

/** An empty place: the character's outline, dashed. */
export function Seat({ size, strong, children }: { size: number; strong?: boolean; children?: any }) {
  const { c } = useTheme();
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} viewBox="0 0 120 120" style={{ position: 'absolute' }}><Path d={BODY} fill="none" stroke={strong ? c.ink : c.dot} strokeWidth={3} strokeDasharray="4 6.655" strokeLinecap="round" /></Svg>
      {children}
    </View>
  );
}
