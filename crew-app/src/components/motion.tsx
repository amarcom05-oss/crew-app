// Pieces of the Motion kit look: dot-matrix numbers, frosted sport gradients, glass pills.
import { ReactNode, useEffect, useRef } from 'react';
import { Animated, Easing, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Circle, Path } from 'react-native-svg';
import { SPORTS, SportId } from '@/theme/sports';

/* ---------- Dot-matrix numbers ---------- */
const GLYPH: Record<string, string[]> = {
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
  '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['00110', '01000', '10000', '11110', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
  ':': ['0', '0', '1', '0', '1', '0', '0'],
  '-': ['000', '000', '000', '111', '000', '000', '000'],
  ' ': ['0', '0', '0', '0', '0', '0', '0'],
};

// Renders "19:30" or "21" as a 5x7 dot grid. Unlit dots stay faintly visible, like the Motion kit.
export function DotDigits({ value, dot = 5, gap = 2.4, on = '#0B0B0F', off = 'rgba(11,11,15,0.08)', label }: {
  value: string; dot?: number; gap?: number; on?: string; off?: string; label?: string;
}) {
  const chars = value.split('').filter((c) => GLYPH[c]);
  const step = dot + gap;
  let x = 0;
  const circles: { cx: number; cy: number; lit: boolean }[] = [];
  chars.forEach((c, ci) => {
    const g = GLYPH[c];
    const w = g[0].length;
    for (let r = 0; r < 7; r++) for (let k = 0; k < w; k++) circles.push({ cx: x + k * step + dot / 2, cy: r * step + dot / 2, lit: g[r][k] === '1' });
    x += w * step + (ci < chars.length - 1 ? step * 0.9 : 0);
  });
  const width = Math.max(1, x - gap), height = 7 * step - gap;
  return (
    <View accessible accessibilityLabel={label ?? value} style={{ direction: 'ltr' }}>
      <Svg width={width} height={height}>
        {circles.map((c, i) => <Circle key={i} cx={c.cx} cy={c.cy} r={dot / 2} fill={c.lit ? on : off} />)}
      </Svg>
    </View>
  );
}

/* ---------- Frosted sport gradient ---------- */
export function Glass({ sport, style, children, radius = 36 }: { sport: SportId; style?: StyleProp<ViewStyle>; children?: ReactNode; radius?: number }) {
  const g = SPORTS[sport].glass;
  const drift = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const l = Animated.loop(Animated.sequence([
      Animated.timing(drift, { toValue: 1, duration: 6000, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      Animated.timing(drift, { toValue: 0, duration: 6000, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
    ]));
    l.start();
    return () => l.stop();
  }, []);
  return (
    <View style={[{ borderRadius: radius, overflow: 'hidden' }, style]}>
      <LinearGradient colors={[g[0], g[1]]} start={{ x: 0, y: 0.2 }} end={{ x: 1, y: 0.6 }} style={StyleSheet.absoluteFill} />
      {/* a slow moving light and a darker pool give the frosted depth */}
      <Animated.View pointerEvents="none" style={{ position: 'absolute', right: -80, top: -90, width: 280, height: 280, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.2)',
        transform: [{ translateX: drift.interpolate({ inputRange: [0, 1], outputRange: [0, -30] }) }, { translateY: drift.interpolate({ inputRange: [0, 1], outputRange: [0, 24] }) }] }} />
      <LinearGradient pointerEvents="none" colors={['rgba(0,0,0,0)', g[2] + 'CC']} start={{ x: 0.3, y: 0.4 }} end={{ x: 0.1, y: 1 }} style={StyleSheet.absoluteFill} />
      {children}
    </View>
  );
}

// Translucent pill used on top of the glass (crew row, join row).
export function GlassPill({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.62)', borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.85)', flexDirection: 'row', alignItems: 'center', padding: 6 }, style]}>
      {children}
    </View>
  );
}

export function SportGlyph({ sport, size = 22, color = '#0B0B0F', width = 2 }: { sport: SportId; size?: number; color?: string; width?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d={SPORTS[sport].icon} stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

// Week of dots for streaks: filled = trained, black = today, grey = still to come.
export function StreakDots({ done, total = 14, size = 13, accent = '#C6F432' }: { done: number; total?: number; size?: number; accent?: string }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, width: size * 7 + 8 * 6, direction: 'ltr' }}>
      {Array.from({ length: total }, (_, i) => (
        <View key={i} style={{ width: size, height: size, borderRadius: size, backgroundColor: i < done ? accent : i === done ? '#0B0B0F' : '#E2E2E6' }} />
      ))}
    </View>
  );
}

// Soft pastel backgrounds for people tiles on Match.
export const PASTEL: [string, string][] = [
  ['#A9C1DE', '#D9E4F0'], ['#FFFFFF', '#F4F4F2'], ['#C8C2E4', '#E6E2F4'], ['#B7D3C2', '#DCEADF'], ['#E2DACD', '#F1ECE4'],
];
