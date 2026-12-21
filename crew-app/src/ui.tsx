import { ReactNode, useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, ScrollView, StyleProp, StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useL } from './store';
import { LinearGradient } from 'expo-linear-gradient';
import { COURT, glow, PAL, pairFor, R, RED, RED_TEXT, useTheme } from './theme';
import { Lights } from './look';
import { Icon, IconName } from './icons';

/* ---------------- type ----------------
 * Arabic gets its own font, taller lines and no tightened tracking,
 * so letters are never clipped inside pills and circles. */
const EN = { 400: 'InterTight_400Regular', 500: 'InterTight_500Medium', 600: 'InterTight_600SemiBold' };
const AR = { 400: 'IBMPlexSansArabic_400Regular', 500: 'IBMPlexSansArabic_500Medium', 600: 'IBMPlexSansArabic_600SemiBold' };
export type W = 400 | 500 | 600;

export function useType() {
  const { rtl } = useL();
  return (size: number, w: W = 400): TextStyle => ({
    fontFamily: (rtl ? AR : EN)[w],
    fontSize: size,
    lineHeight: Math.round(size * (rtl ? 1.55 : size >= 26 ? 1.18 : 1.38)),
    letterSpacing: !rtl && size >= 24 ? -size * 0.03 : 0,
    writingDirection: rtl ? 'rtl' : 'ltr',
  });
}

type TP = { children?: ReactNode; size?: number; w?: W; color?: string; align?: 'left' | 'right' | 'center'; style?: StyleProp<TextStyle>; lines?: number; sub?: boolean };
export function T({ children, size = 15, w = 400, color, align, style, lines, sub }: TP) {
  const { rtl } = useL();
  const { c } = useTheme();
  const type = useType();
  return (
    <Text numberOfLines={lines} style={[type(size, w), { color: color ?? (sub ? c.sub : c.ink), textAlign: align ?? (rtl ? 'right' : 'left') }, style]}>
      {children}
    </Text>
  );
}

/** Text with **bold** parts marked as <b>…</b>. */
export function Rich({ text, size = 15 }: { text: string; size?: number }) {
  const type = useType();
  const parts = text.split(/(<b>.*?<\/b>)/g).filter(Boolean);
  return (
    <T size={size}>
      {parts.map((p, i) => (p.startsWith('<b>') ? <Text key={i} style={type(size, 600)}>{p.slice(3, -4)}</Text> : p))}
    </T>
  );
}

export const H1 = ({ children, size = 34, align }: { children: ReactNode; size?: number; align?: 'center' }) => <T size={size} w={600} align={align}>{children}</T>;
export const Lead = ({ children, align }: { children: ReactNode; align?: 'center' }) => <T size={15} sub align={align} style={{ marginTop: 6 }}>{children}</T>;
export const Label = ({ children, color }: { children: ReactNode; color?: string }) => <T size={13} sub color={color}>{children}</T>;
export function Num({ v, u, size = 26, color }: { v: string; u?: string; size?: number; color?: string }) {
  const type = useType();
  const { c } = useTheme();
  return (
    <T size={size} w={600} color={color}>
      {v}
      {u ? <Text style={[type(13, 500), { color: c.sub, letterSpacing: 0 }]}>{' '}{u}</Text> : null}
    </T>
  );
}

/* ---------------- layout ---------------- */
export function Row({ children, gap = 8, style, wrap }: { children: ReactNode; gap?: number; style?: StyleProp<ViewStyle>; wrap?: boolean }) {
  return <View style={[{ flexDirection: 'row', alignItems: 'center', gap, flexWrap: wrap ? 'wrap' : 'nowrap' }, style]}>{children}</View>;
}
export function Col({ children, gap = 4, style }: { children: ReactNode; gap?: number; style?: StyleProp<ViewStyle> }) {
  return <View style={[{ gap }, style]}>{children}</View>;
}

/** A page: safe-area top, scrolling body, optional pinned footer and room for the tab bar. */
export function Screen({ children, footer, tab, scroll = true, bg }: { children: ReactNode; footer?: ReactNode; tab?: boolean; scroll?: boolean; bg?: string }) {
  const { c } = useTheme();
  const ins = useSafeAreaInsets();
  const padBottom = (footer ? 120 : 28) + (tab ? 96 : 0) + ins.bottom;
  return (
    <View style={{ flex: 1, backgroundColor: bg ?? c.bg }}>
      {scroll ? (
        <ScrollView contentContainerStyle={{ paddingTop: ins.top + 8, paddingHorizontal: 16, paddingBottom: padBottom }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <FadeIn>{children}</FadeIn>
        </ScrollView>
      ) : (
        <View style={{ flex: 1, paddingTop: ins.top + 8, paddingHorizontal: 16 }}>{children}</View>
      )}
      {footer ? <View style={{ position: 'absolute', left: 16, right: 16, bottom: ins.bottom + 14 }}>{footer}</View> : null}
    </View>
  );
}

/** Gentle rise-in when a screen opens. */
export function FadeIn({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(a, { toValue: 1, duration: 420, delay, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  }, []);
  return <Animated.View style={{ opacity: a, transform: [{ translateY: a.interpolate({ inputRange: [0, 1], outputRange: [14, 0] }) }] }}>{children}</Animated.View>;
}

/* ---------------- controls ---------------- */
export const tap = () => Haptics.selectionAsync().catch(() => {});

export function Press({ onPress, children, style, label, disabled }: { onPress?: () => void; children: ReactNode; style?: StyleProp<ViewStyle>; label?: string; disabled?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={() => { tap(); onPress?.(); }}
      style={({ pressed }) => [style as ViewStyle, { opacity: disabled ? 0.4 : pressed ? 0.85 : 1, transform: [{ scale: pressed ? 0.97 : 1 }] }]}
    >
      {children}
    </Pressable>
  );
}

/** Round icon button. */
export function Btn({ icon, onPress, size = 48, solid = true, label, danger }: { icon: IconName | ReactNode; onPress?: () => void; size?: number; solid?: boolean; label: string; danger?: boolean }) {
  const { c } = useTheme();
  const fg = solid || danger ? '#FFFFFF' : c.ink;
  return (
    <Press label={label} onPress={onPress} style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: danger ? RED : solid ? c.btn : c.card, alignItems: 'center', justifyContent: 'center' }}>
      {typeof icon === 'string' ? <Icon name={icon as IconName} color={fg} /> : icon}
    </Press>
  );
}

export const back = () => (router.canGoBack() ? router.back() : router.replace('/home'));

export function TopBar({ title, right, onBack }: { title?: string; right?: ReactNode; onBack?: () => void }) {
  const { tr } = useL();
  return (
    <Row style={{ justifyContent: 'space-between', minHeight: 48 }}>
      <Btn icon="back" label={tr('Back', 'رجوع')} onPress={onBack ?? back} />
      {title ? <T size={16} w={600} style={{ flexShrink: 1 }} align="center" lines={1}>{title}</T> : null}
      {right ?? <View style={{ width: 48 }} />}
    </Row>
  );
}

/**
 * The main pill button. Light mode: ink button with two soft colour lights low inside that spill just past the
 * bottom edge and drift together. Dark mode: dark glass with a top sheen, a thin coloured rim and the light kept inside.
 * Colours are a soft pair picked from the label, so neighbouring screens differ but never turn rainbow.
 */
export function CTA({ label, onPress, dot = true, disabled, secondary, onSecondary, danger, colors }: { label: string; onPress?: () => void; dot?: boolean; disabled?: boolean; secondary?: string; onSecondary?: () => void; danger?: boolean; colors?: [string, string] }) {
  const { dark } = useTheme();
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [g1, g2] = colors ?? pairFor(label);
  void dot;
  return (
    <View style={{ gap: 2 }}>
      <Press disabled={disabled} onPress={onPress} label={label}
        style={[{ borderRadius: R.pill, overflow: dark ? 'hidden' : 'visible', backgroundColor: danger ? RED : dark ? '#1B1C22' : '#15161A' },
          !danger && dark ? { shadowColor: g2, shadowOpacity: 0.35, shadowRadius: 14, shadowOffset: { width: 0, height: 8 } } : null]}>
        <View onLayout={(e) => setSize({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })} style={{ paddingVertical: 17, paddingHorizontal: 24, alignItems: 'center', justifyContent: 'center' }}>
          {!danger && dark ? <LinearGradient colors={['#3A3D46', '#1B1C22', '#131418']} locations={[0, 0.55, 1]} style={StyleSheet.absoluteFill} /> : null}
          {!danger && size.w ? <Lights g1={g1} g2={g2} w={size.w} h={size.h} inside={dark} /> : null}
          {!danger && dark ? (
            <>
              <View pointerEvents="none" style={{ position: 'absolute', left: 18, right: 18, top: 0, height: 1, backgroundColor: 'rgba(255,255,255,0.24)' }} />
              <LinearGradient pointerEvents="none" colors={[g1, g2]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={{ position: 'absolute', left: 14, right: 14, bottom: 0, height: 1.5, opacity: 0.85 }} />
            </>
          ) : null}
          {!danger && !dark ? <View pointerEvents="none" style={{ position: 'absolute', left: 18, right: 18, top: 0, height: 1, backgroundColor: 'rgba(255,255,255,0.16)' }} /> : null}
          <T size={17} w={600} color="#FFFFFF" align="center">{label}</T>
        </View>
      </Press>
      {secondary ? (
        <Press onPress={onSecondary} label={secondary} style={{ padding: 12 }}>
          <T size={15} w={500} align="center">{secondary}</T>
        </Press>
      ) : null}
    </View>
  );
}

/** Secondary full-width button (outline or grey). */
export function Ghost({ label, onPress, style }: { label: string; onPress?: () => void; style?: StyleProp<ViewStyle> }) {
  const { c } = useTheme();
  return (
    <Press onPress={onPress} label={label} style={[{ flex: 1, paddingVertical: 12, paddingHorizontal: 14, borderRadius: R.pill, borderWidth: 1, borderColor: c.line, alignItems: 'center' }, style]}>
      <T size={15} align="center">{label}</T>
    </Press>
  );
}
export function Solid({ label, onPress, style }: { label: string; onPress?: () => void; style?: StyleProp<ViewStyle> }) {
  const { c } = useTheme();
  return (
    <Press onPress={onPress} label={label} style={[{ flex: 1, paddingVertical: 12, paddingHorizontal: 14, borderRadius: R.pill, backgroundColor: c.btn, alignItems: 'center' }, style]}>
      <T size={15} w={600} color="#FFFFFF" align="center">{label}</T>
    </Press>
  );
}

/** Rounded chip. Sized by its padding, never a fixed height, so text always fits. */
export function Pill({ label, on, onPress, icon, style }: { label: string; on?: boolean; onPress?: () => void; icon?: ReactNode | ((fg: string) => ReactNode); style?: StyleProp<ViewStyle> }) {
  const { c, dark } = useTheme();
  // selected: black in light mode, white in dark mode, so it always stands out
  const bg = on ? (dark ? '#FFFFFF' : c.btn) : c.card;
  const fg = on ? (dark ? '#141414' : '#FFFFFF') : c.ink;
  const inner = (
    <View style={[{ paddingVertical: 9, paddingHorizontal: 15, borderRadius: R.pill, flexDirection: 'row', alignItems: 'center', gap: 8, alignSelf: 'flex-start' }, style, { backgroundColor: on ? bg : (style as any)?.backgroundColor ?? bg }]}>
      {typeof icon === 'function' ? icon(fg) : icon}
      <T size={14} w={500} color={fg}>{label}</T>
    </View>
  );
  return onPress ? <Press onPress={onPress} label={label}>{inner}</Press> : inner;
}

export function Seg({ items, value, onChange }: { items: string[]; value: number; onChange?: (i: number) => void }) {
  const { c } = useTheme();
  return (
    <View style={{ flexDirection: 'row', padding: 4, borderRadius: R.pill, backgroundColor: c.card }}>
      {items.map((x, i) => (
        <Press key={i} label={x} onPress={() => onChange?.(i)} style={[{ flex: 1, paddingVertical: 8, paddingHorizontal: 10, borderRadius: R.pill, alignItems: 'center' }, i === value ? { backgroundColor: c.card2, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 1 } : null]}>
          <T size={14} w={i === value ? 600 : 400} color={i === value ? c.ink : c.sub} align="center">{x}</T>
        </Press>
      ))}
    </View>
  );
}

export function Toggle({ value, onChange, label }: { value: boolean; onChange?: (v: boolean) => void; label?: string }) {
  const { c } = useTheme();
  const a = useRef(new Animated.Value(value ? 1 : 0)).current;
  useEffect(() => {
    Animated.timing(a, { toValue: value ? 1 : 0, duration: 180, useNativeDriver: false }).start();
  }, [value]);
  return (
    <Pressable accessibilityRole="switch" accessibilityLabel={label} accessibilityState={{ checked: value }} onPress={() => { tap(); onChange?.(!value); }}
      style={{ width: 52, height: 32, borderRadius: 16, backgroundColor: c.line, justifyContent: 'center', overflow: 'hidden' }}>
      {value ? <LinearGradient colors={[PAL.pink, PAL.peri]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={StyleSheet.absoluteFill} /> : null}
      <Animated.View style={{ position: 'absolute', start: a.interpolate({ inputRange: [0, 1], outputRange: [3, 23] }), width: 26, height: 26, borderRadius: 13, backgroundColor: '#FFFFFF', shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 3, shadowOffset: { width: 0, height: 2 }, elevation: 2 }} />
    </Pressable>
  );
}

export function Stepper({ value, onChange, min = 2, max = 12 }: { value: number; onChange: (v: number) => void; min?: number; max?: number }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, direction: 'ltr' }}>
      <Btn icon="minus" label="−" size={40} solid={false} onPress={() => onChange(Math.max(min, value - 1))} />
      <T size={22} w={600} align="center" style={{ minWidth: 26 }}>{String(value)}</T>
      <Btn icon="plus" label="+" size={40} onPress={() => onChange(Math.min(max, value + 1))} />
    </View>
  );
}

/* ---------------- surfaces ---------------- */
export function GDot({ c = PAL.lilac, s = 10 }: { c?: string; s?: number }) {
  return <View style={[{ width: s, height: s, borderRadius: s / 2, backgroundColor: c, opacity: 0.9 }, glow(c, s * 0.8)]} />;
}

export function Card({ children, style, onPress, radius = R.md, dark: inv }: { children: ReactNode; style?: StyleProp<ViewStyle>; onPress?: () => void; radius?: number; dark?: boolean }) {
  const { c } = useTheme();
  const st: StyleProp<ViewStyle> = [{ borderRadius: radius, backgroundColor: inv ? c.btn : c.card, paddingVertical: 14, paddingHorizontal: 16 }, style];
  return onPress ? <Press onPress={onPress} style={st}>{children}</Press> : <View style={st}>{children}</View>;
}

export function Tile({ label, children, grow = true, onPress }: { label: string; children: ReactNode; grow?: boolean; onPress?: () => void }) {
  return (
    <Card onPress={onPress} style={{ flexGrow: grow ? 1 : 0, flexBasis: grow ? 100 : 'auto', gap: 4 }}>
      <Label>{label}</Label>
      {children}
    </Card>
  );
}

/** A settings-style line: title (and sub) with something on the far side. */
export function Line({ title, sub, right, onPress, last }: { title: string; sub?: string; right?: ReactNode; onPress?: () => void; last?: boolean }) {
  const { c } = useTheme();
  const body = (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, borderBottomWidth: last ? 0 : StyleSheet.hairlineWidth, borderBottomColor: c.line }}>
      <View style={{ flex: 1, gap: 2 }}>
        <T size={16}>{title}</T>
        {sub ? <Label>{sub}</Label> : null}
      </View>
      {right ?? <Icon name="next" color={c.sub} />}
    </View>
  );
  return onPress ? <Press onPress={onPress} label={title}>{body}</Press> : body;
}
export function Group({ children }: { children: ReactNode }) {
  const { c } = useTheme();
  return <View style={{ borderRadius: R.md, backgroundColor: c.card, paddingHorizontal: 16, paddingVertical: 2 }}>{children}</View>;
}

export function Steps({ n, of = 4 }: { n: number; of?: number }) {
  const { c } = useTheme();
  return (
    <View style={{ flexDirection: 'row', gap: 6 }}>
      {Array.from({ length: of }).map((_, i) => <View key={i} style={{ flex: 1, height: 4, borderRadius: 2, backgroundColor: i < n ? c.ink : c.line }} />)}
    </View>
  );
}

export function Slots({ f, n, color, s = 12 }: { f: number; n: number; color?: string; s?: number }) {
  const { c } = useTheme();
  void color; // level dots are plain ink now; the old per-sport colour is ignored
  return (
    <View style={{ flexDirection: 'row', gap: 5, flexWrap: 'wrap' }}>
      {Array.from({ length: n }).map((_, i) => (
        <View key={i} style={[{ width: s, height: s, borderRadius: s / 2 }, i < f ? { backgroundColor: c.ink } : { borderWidth: 1.5, borderStyle: 'dashed', borderColor: c.sub }]} />
      ))}
    </View>
  );
}

/** Blurred-looking silhouette: real photos unlock only after both people say yes. */
export function Avatar({ size = 48, tone = '#D6D6DA', ring }: { size?: number; tone?: string; ring?: string }) {
  const { c } = useTheme();
  return (
    <View style={[{ width: size, height: size, borderRadius: size / 2, overflow: 'hidden', backgroundColor: tone }, ring ? { borderWidth: 2, borderColor: ring } : null]}>
      <View style={{ position: 'absolute', left: size * 0.27, top: size * 0.16, width: size * 0.46, height: size * 0.5, borderRadius: size, backgroundColor: '#1C1C1A', opacity: 0.32 }} />
      <View style={{ position: 'absolute', left: size * 0.06, top: size * 0.64, width: size * 0.88, height: size * 0.66, borderRadius: size, backgroundColor: '#1C1C1A', opacity: 0.32 }} />
      {ring ? <View style={{ ...StyleSheet.absoluteFill, borderRadius: size / 2, borderWidth: 2, borderColor: c.bg }} /> : null}
    </View>
  );
}

/** Top-down padel court. */
export function Court({ w, h, color = COURT[0], ball = '#E9FF7A' }: { w: number; h: number; color?: string; ball?: string }) {
  const L = 'rgba(255,255,255,0.8)';
  return (
    <View style={[{ width: w, height: h, borderRadius: 10, backgroundColor: color }, { shadowColor: color, shadowOpacity: 0.4, shadowRadius: 12, shadowOffset: { width: 0, height: 6 } }]}>
      <View style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, borderWidth: 1.5, borderColor: L, borderRadius: 10 }} />
      <View style={{ position: 'absolute', left: w / 2 - 1, top: -3, bottom: -3, width: 2, backgroundColor: '#FFFFFF' }} />
      <View style={{ position: 'absolute', left: w * 0.24, right: w * 0.24, top: h / 2, height: 1.2, backgroundColor: L }} />
      <View style={{ position: 'absolute', left: w * 0.24, top: 0, bottom: 0, width: 1.2, backgroundColor: L }} />
      <View style={{ position: 'absolute', right: w * 0.24, top: 0, bottom: 0, width: 1.2, backgroundColor: L }} />
      <View style={[{ position: 'absolute', left: w * 0.62, top: h * 0.3, width: 7, height: 7, borderRadius: 4, backgroundColor: ball }, glow(ball, 6)]} />
    </View>
  );
}

/** Bottom sheet for modal routes (tap outside to close). */
export function Sheet({ children }: { children: ReactNode }) {
  const { c } = useTheme();
  const ins = useSafeAreaInsets();
  const y = useRef(new Animated.Value(400)).current;
  useEffect(() => {
    Animated.spring(y, { toValue: 0, damping: 22, stiffness: 220, useNativeDriver: true }).start();
  }, []);
  return (
    <View style={{ flex: 1, justifyContent: 'flex-end' }}>
      <Pressable accessibilityLabel="Close" style={[StyleSheet.absoluteFill, { backgroundColor: c.dim }]} onPress={back} />
      <Animated.View style={{ marginHorizontal: 8, marginBottom: ins.bottom + 8, borderRadius: 40, backgroundColor: c.bg, paddingHorizontal: 18, paddingTop: 10, paddingBottom: 20, gap: 14, transform: [{ translateY: y }] }}>
        <View style={{ alignSelf: 'center', width: 40, height: 5, borderRadius: 3, backgroundColor: c.line }} />
        {children}
      </Animated.View>
    </View>
  );
}

/** A big row inside sheets: coloured square icon, title, sub. */
export function Option({ icon, title, sub, onPress, danger }: { icon: ReactNode; title: string; sub: string; onPress: () => void; danger?: boolean }) {
  const { c } = useTheme();
  return (
    <Press onPress={onPress} label={title} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 12, borderRadius: 22, backgroundColor: c.card }}>
      <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: danger ? RED : c.btn, alignItems: 'center', justifyContent: 'center' }}>{icon}</View>
      <View style={{ flex: 1, gap: 2 }}>
        <T size={16} w={600} color={danger ? RED_TEXT : undefined}>{title}</T>
        <Label>{sub}</Label>
      </View>
      <Icon name="next" color={c.sub} />
    </Press>
  );
}

export function Divider() {
  const { c } = useTheme();
  return <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: c.line }} />;
}
