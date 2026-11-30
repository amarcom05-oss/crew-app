import { ReactNode, useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleProp, StyleSheet, Text, TextProps, TextStyle, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { C, F, R } from '@/theme/tokens';
import { SPORTS, SportId } from '@/theme/sports';
import { Icon, IconName } from './Icon';
import { AR_FONT, useT } from '@/i18n';

/* ---------- Text ---------- */
type Variant = 'display' | 'h1' | 'h2' | 'h3' | 'body' | 'label' | 'small' | 'tiny';
const V: Record<Variant, TextStyle> = {
  display: { fontFamily: F.bold, fontSize: 80, letterSpacing: -4, lineHeight: 84 },
  h1: { fontFamily: F.bold, fontSize: 40, letterSpacing: -1.8, lineHeight: 44 },
  h2: { fontFamily: F.bold, fontSize: 28, letterSpacing: -1, lineHeight: 32 },
  h3: { fontFamily: F.bold, fontSize: 20, letterSpacing: -0.5, lineHeight: 24 },
  body: { fontFamily: F.medium, fontSize: 15, lineHeight: 21 },
  label: { fontFamily: F.semibold, fontSize: 14, lineHeight: 18 },
  small: { fontFamily: F.medium, fontSize: 13, lineHeight: 17 },
  tiny: { fontFamily: F.semibold, fontSize: 11, lineHeight: 14 },
};
export function T({ v = 'body', color = C.ink, style, children, ...rest }: TextProps & { v?: Variant; color?: string; style?: StyleProp<TextStyle>; children?: ReactNode }) {
  const { isRTL } = useT();
  if (!isRTL) return <Text {...rest} style={[V[v], { color }, style]}>{children}</Text>;
  // Arabic: Arabic font, no tight tracking (it breaks joined letters), taller lines, right-aligned.
  const flat = StyleSheet.flatten([V[v], { textAlign: 'right' as const }, { color }, style]) as TextStyle;
  const fs = flat.fontSize ?? 15;
  const ar: TextStyle = {
    ...flat,
    fontFamily: (flat.fontFamily && AR_FONT[flat.fontFamily]) || flat.fontFamily || AR_FONT[F.medium],
    letterSpacing: 0,
    lineHeight: Math.max(flat.lineHeight ?? 0, Math.round(fs * 1.38)),
    writingDirection: 'rtl',
  };
  return <Text {...rest} style={ar}>{children}</Text>;
}

/* ---------- Buttons ---------- */
type Tone = 'dark' | 'blue' | 'lime' | 'white' | 'ghost';
const TONE: Record<Tone, { bg: string; fg: string; circle: string; circleFg: string; border?: string }> = {
  dark: { bg: C.ink, fg: C.white, circle: C.lime, circleFg: C.ink },
  blue: { bg: C.blue, fg: C.white, circle: C.white, circleFg: C.blue },
  lime: { bg: C.lime, fg: C.ink, circle: C.ink, circleFg: C.lime },
  white: { bg: C.white, fg: C.ink, circle: C.ink, circleFg: C.white },
  ghost: { bg: 'transparent', fg: C.ink, circle: C.ink, circleFg: C.white, border: C.line2 },
};
export function PillButton({ label, onPress, tone = 'dark', icon = 'arrow', disabled, style, height = 64 }: {
  label: string; onPress?: () => void; tone?: Tone; icon?: IconName | null; disabled?: boolean; style?: StyleProp<ViewStyle>; height?: number;
}) {
  const t = TONE[tone];
  const { isRTL } = useT();
  const padA = icon ? 26 : 20, padB = icon ? 8 : 20;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} disabled={disabled} onPress={onPress}
      style={({ pressed }) => [{ height, borderRadius: R.pill, backgroundColor: t.bg, borderWidth: t.border ? 1.5 : 0, borderColor: t.border, flexDirection: 'row', alignItems: 'center', justifyContent: icon ? 'space-between' : 'center', paddingLeft: isRTL ? padB : padA, paddingRight: isRTL ? padA : padB, opacity: disabled ? 0.45 : 1, transform: [{ scale: pressed ? 0.97 : 1 }] }, style]}>
      <T v="label" color={t.fg} style={{ fontSize: 17 }}>{label}</T>
      {icon ? (
        <View style={{ width: height - 16, height: height - 16, borderRadius: R.pill, backgroundColor: t.circle, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={icon} color={t.circleFg} size={20} width={2.4} />
        </View>
      ) : null}
    </Pressable>
  );
}

export function IconButton({ name, onPress, bg = C.white, color = C.ink, size = 44, label }: { name: IconName; onPress?: () => void; bg?: string; color?: string; size?: number; label: string }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} hitSlop={8}
      style={({ pressed }) => ({ width: size, height: size, borderRadius: R.pill, backgroundColor: bg, alignItems: 'center', justifyContent: 'center', transform: [{ scale: pressed ? 0.92 : 1 }] })}>
      <Icon name={name} color={color} size={20} />
    </Pressable>
  );
}

/* ---------- Chips, segmented, toggle ---------- */
export function Chip({ label, on, onPress, count }: { label: string; on?: boolean; onPress?: () => void; count?: number }) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected: !!on }} onPress={onPress}
      style={{ paddingHorizontal: 15, height: 40, borderRadius: R.pill, borderWidth: 1.5, borderColor: on ? C.ink : C.line2, backgroundColor: on ? C.ink : C.white, flexDirection: 'row', alignItems: 'center', gap: 4 }}>
      <T v="label" color={on ? C.white : C.ink}>{label}</T>
      {count != null ? <T v="tiny" color={on ? C.white : C.mute} style={{ marginTop: -6 }}>{count}</T> : null}
    </Pressable>
  );
}

export function Segmented<T2 extends string>({ options, value, onChange, bg = C.white, labels }: { options: readonly T2[]; value: T2; onChange: (v: T2) => void; bg?: string; labels?: Partial<Record<T2, string>> }) {
  const { t } = useT();
  return (
    <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', backgroundColor: bg, borderRadius: R.pill, padding: 4, height: 56 }}>
      {options.map((o) => {
        const on = o === value;
        return (
          <Pressable key={o} accessibilityRole="radio" accessibilityState={{ selected: on }} onPress={() => onChange(o)}
            style={{ flex: 1, borderRadius: R.pill, backgroundColor: on ? C.ink : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
            <T v="label" color={on ? C.white : C.ink} style={{ fontSize: 15, textAlign: 'center' }}>{labels?.[o] ?? t(o)}</T>
          </Pressable>
        );
      })}
    </View>
  );
}

export function Toggle({ on, onPress, locked, label }: { on: boolean; onPress?: () => void; locked?: boolean; label: string }) {
  const x = useRef(new Animated.Value(on ? 1 : 0)).current;
  const { isRTL } = useT();
  useEffect(() => { Animated.spring(x, { toValue: on ? 1 : 0, useNativeDriver: true, bounciness: 8 }).start(); }, [on]);
  return (
    <Pressable accessibilityRole="switch" accessibilityLabel={label} accessibilityState={{ checked: on, disabled: locked }} disabled={locked} onPress={onPress}
      style={{ width: 52, height: 32, borderRadius: R.pill, backgroundColor: on ? C.lime : C.line2, padding: 3 }}>
      <Animated.View style={{ width: 26, height: 26, borderRadius: R.pill, backgroundColor: C.ink, transform: [{ translateX: x.interpolate({ inputRange: [0, 1], outputRange: [0, isRTL ? -20 : 20] }) }] }} />
    </Pressable>
  );
}

/* ---------- Avatars ---------- */
export function Avatar({ initials, bg, fg, size = 40, ring, name }: { initials: string; bg: string; fg: string; size?: number; ring?: string; name?: string }) {
  const { t, isRTL } = useT();
  // In Arabic show the first letter of the Arabic name when we have one.
  const ar = isRTL && name ? t(name) : '';
  const label = ar && ar !== name ? ar.charAt(0) : initials;
  return (
    <View style={{ width: size, height: size, borderRadius: R.pill, backgroundColor: bg, alignItems: 'center', justifyContent: 'center', borderWidth: ring ? 2 : bg === C.white ? 1.5 : 0, borderColor: ring ?? C.line2 }}>
      <T v="tiny" color={fg} style={{ fontSize: size * (label.length === 1 ? 0.42 : 0.32), textAlign: 'center' }}>{label}</T>
    </View>
  );
}
export function AvatarStack({ people, size = 40, ring = C.white }: { people: { initials: string; color: string; fg: string; name?: string }[]; size?: number; ring?: string }) {
  const { isRTL } = useT();
  return (
    <View style={{ flexDirection: 'row' }}>
      {people.map((p, i) => (
        <View key={p.initials + i} style={isRTL ? { marginRight: i ? -size * 0.3 : 0 } : { marginLeft: i ? -size * 0.3 : 0 }}><Avatar initials={p.initials} name={p.name} bg={p.color} fg={p.fg} size={size} ring={ring} /></View>
      ))}
    </View>
  );
}

/* ---------- Sport visuals ---------- */
export function SportTile({ sport, style, children, radius = R.lg }: { sport: SportId; style?: StyleProp<ViewStyle>; children?: ReactNode; radius?: number }) {
  const s = SPORTS[sport];
  return (
    <View style={[{ borderRadius: radius, overflow: 'hidden' }, style]}>
      <LinearGradient colors={s.colors} start={{ x: 0.2, y: 0 }} end={{ x: 0.8, y: 1 }} style={StyleSheet.absoluteFill} />
      <View pointerEvents="none" style={{ position: 'absolute', right: -40, bottom: -40, width: 160, height: 160, borderRadius: 999, backgroundColor: s.glow, opacity: 0.55 }} />
      {children}
    </View>
  );
}

export function Ball({ sport, size, style }: { sport: SportId; size: number; style?: StyleProp<ViewStyle> }) {
  const s = SPORTS[sport];
  return (
    <View style={[{ width: size, height: size, borderRadius: 999, overflow: 'hidden' }, style]}>
      <LinearGradient colors={s.ball} start={{ x: 0.25, y: 0.2 }} end={{ x: 0.85, y: 1 }} style={StyleSheet.absoluteFill} />
      <View style={{ position: 'absolute', left: size * 0.18, top: size * 0.14, width: size * 0.32, height: size * 0.22, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.45)' }} />
    </View>
  );
}

// Gentle float used for the few playful objects v3 keeps.
export function Float({ children, delay = 0, distance = 10, duration = 2600, style }: { children: ReactNode; delay?: number; distance?: number; duration?: number; style?: StyleProp<ViewStyle> }) {
  const y = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(y, { toValue: 1, duration, delay, useNativeDriver: true }),
      Animated.timing(y, { toValue: 0, duration, useNativeDriver: true }),
    ]));
    loop.start();
    return () => loop.stop();
  }, []);
  return <Animated.View style={[style, { transform: [{ translateY: y.interpolate({ inputRange: [0, 1], outputRange: [0, -distance] }) }, { rotate: y.interpolate({ inputRange: [0, 1], outputRange: ['-6deg', '6deg'] }) }] }]}>{children}</Animated.View>;
}

/* ---------- Ticket ---------- */
export function Ticket({ children, cutAt, notchColor = C.bg, style }: { children: ReactNode; cutAt: number; notchColor?: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ backgroundColor: C.white, borderRadius: R.xl, overflow: 'hidden' }, style]}>
      {children}
      <View pointerEvents="none" style={{ position: 'absolute', left: 22, right: 22, top: cutAt, borderTopWidth: 2, borderStyle: 'dashed', borderColor: C.line2 }} />
      <View pointerEvents="none" style={{ position: 'absolute', left: -14, top: cutAt - 14, width: 28, height: 28, borderRadius: 999, backgroundColor: notchColor }} />
      <View pointerEvents="none" style={{ position: 'absolute', right: -14, top: cutAt - 14, width: 28, height: 28, borderRadius: 999, backgroundColor: notchColor }} />
    </View>
  );
}

/* ---------- Count up ---------- */
export function useCountUp(target: number, duration = 900) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf = 0; const t0 = Date.now();
    const tick = () => {
      const k = Math.min(1, (Date.now() - t0) / duration);
      setV(Math.round(target * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return v;
}

/* ---------- Progress bar ---------- */
export function Bar({ value, color = C.blue, track = C.line, height = 10 }: { value: number; color?: string; track?: string; height?: number }) {
  const w = useRef(new Animated.Value(0)).current;
  useEffect(() => { Animated.timing(w, { toValue: value, duration: 700, useNativeDriver: false }).start(); }, [value]);
  return (
    <View style={{ height, borderRadius: 999, backgroundColor: track, overflow: 'hidden' }}>
      <Animated.View style={{ height, borderRadius: 999, backgroundColor: color, width: w.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }} />
    </View>
  );
}
