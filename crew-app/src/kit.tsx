import { Children, createContext, isValidElement, ReactNode, useContext, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { Animated, Easing, Keyboard, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleProp, StyleSheet, Text, TextInput, TextInputProps, TextStyle, useWindowDimensions, View, ViewStyle } from 'react-native';
import Svg, { Defs, Ellipse, G, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useIsFocused } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Cro, Mood, Seat, Seen } from './cro';
import { B } from './data';
import { Icon, IconName } from './icons';
import { useL } from './store';
import { LIGHT, useTheme } from './theme';

/* ---------------- type ----------------
 * English is Nunito Medium everywhere, as in the brand guide: size and colour carry the emphasis, not weight.
 * Arabic uses iPhone's rounded system font; Android gets the closest free one.
 * Arabic gets taller lines and no tightened tracking, so letters are never clipped. */
const EN = 'Nunito_500Medium', AR = { 500: 'BalooBhaijaan2_500Medium', 600: 'BalooBhaijaan2_600SemiBold' };
export type W = 500 | 600;
const IOS = Platform.OS === 'ios';
/* On phones 'left' means "where this language starts": inside a right-to-left view the system swaps it to the right.
 * Browsers don't swap, so they need the real side. */
const START = (rtl: boolean) => (Platform.OS === 'web' && rtl ? 'right' : 'left');
/* Android guesses direction from the first letter, so an Arabic line starting with "B2" would run backwards. */
const RLM = Platform.OS === 'android' ? '\u200F' : '';
export function useType() {
  const { rtl } = useL();
  return (size: number, w: W = 500, lh?: number): TextStyle => ({
    ...(!rtl ? { fontFamily: EN } : IOS ? ROUNDED(w) : { fontFamily: AR[w] }),
    fontSize: size, lineHeight: Math.round(size * (lh ?? (rtl ? (size >= 40 ? 1.34 : 1.5) : size >= 26 ? 1.16 : 1.4))), letterSpacing: !rtl && size >= 24 ? -size * 0.028 : 0, writingDirection: rtl ? 'rtl' : 'ltr',
  });
}
const ROUNDED = (w: W) => ({ fontFamily: 'ui-rounded', fontWeight: `${w}` as const });
/** Nunito has no Arabic letters, so on iPhone the Arabic words on an English page keep the rounded system font. */
const ARABIC = /([\u0600-\u06FF]+(?:[\s،]+[\u0600-\u06FF]+)*)/;
const arabicIn = (x: ReactNode) => IOS && Children.toArray(x).some((t) => typeof t === 'string' && ARABIC.test(t));
const arabicOnly = (x: ReactNode) => !Children.toArray(x).some((t) => typeof t !== 'string' || /[A-Za-z0-9]/.test(t));
const withArabic = (x: ReactNode, w: W) => Children.map(x, (t) => (typeof t === 'string' && ARABIC.test(t) ? t.split(ARABIC).map((s, i) => (i % 2 ? <Text key={i} style={ROUNDED(w)}>{s}</Text> : s)) : t));
type TP = { children?: ReactNode; size?: number; w?: W; color?: string; align?: 'left' | 'right' | 'center'; style?: StyleProp<TextStyle>; lines?: number; sub?: boolean; lh?: number; ltr?: boolean };
export function T({ children, size = 16, w = 500, color, align, style, lines, sub, lh, ltr }: TP) {
  const { rtl } = useL(); const { c } = useTheme(); const type = useType()(size, w, lh); const ar = !rtl && arabicIn(children);
  /* Nunito's own line is 1.364 high. On a tighter one iPhone leaves the letters high, so big text is moved back to the middle.
   * In a row aligned by baseline pass top: 0, the row has already placed it. */
  const drop = IOS && !rtl && !(ar && arabicOnly(children)) ? Math.max(0, (size * 1.364 - (type.lineHeight as number)) / 2) : 0;
  return <Text numberOfLines={lines} adjustsFontSizeToFit={lines === 1 && size >= 24} style={[type, { top: drop, color: color ?? (sub ? c.sub : c.ink), textAlign: align ?? START(rtl) }, ltr ? { writingDirection: 'ltr' } : null, style]}>{RLM && rtl && !ltr ? RLM : null}{ar ? withArabic(children, w) : children}</Text>;
}
/** Headline, title, quiet line and big number. */
export const H = ({ children, size = 31, align, style }: { children: ReactNode; size?: number; align?: 'center'; style?: StyleProp<TextStyle> }) => { const { rtl } = useL(); return <T size={rtl ? size * 0.92 : size} w={600} align={align} style={style}>{children}</T>; };
export const T2 = ({ children, size = 18, align, color, style, lines }: TP) => <T size={size} w={600} align={align} color={color} style={style} lines={lines}>{children}</T>;
export const S = ({ children, size = 15, align, style, lines }: TP) => <T size={size} sub align={align} style={style} lines={lines}>{children}</T>;
export const Num = ({ children, size = 40, align, style, color, ltr }: TP) => <T size={size} w={600} lines={1} align={align} color={color} ltr={ltr} style={style} lh={useL().rtl ? 1.32 : 1.1}>{children}</T>;

/* ---------------- layout ---------------- */
type VP = { children?: ReactNode; gap?: number; style?: StyleProp<ViewStyle> };
export const Row = ({ children, gap = 8, style, wrap, between }: VP & { wrap?: boolean; between?: boolean }) => <View style={[{ flexDirection: 'row', alignItems: 'center', gap, flexWrap: wrap ? 'wrap' : 'nowrap', justifyContent: between ? 'space-between' : undefined }, style]}>{children}</View>;
export const Col = ({ children, gap = 0, style }: VP) => <View style={[{ gap }, style]}>{children}</View>;
export const Fill = ({ children, gap = 0, style }: VP) => <View style={[{ flex: 1, minWidth: 0, gap }, style]}>{children}</View>;

export const buzz = () => { Haptics.selectionAsync().catch(() => {}); };
export const go = (to: string, params?: Record<string, any>) => router.push(params ? ({ pathname: to, params } as any) : (to as any));
export const back = () => (router.canGoBack() ? router.back() : router.replace('/home' as any));

const Tap = Animated.createAnimatedComponent(Pressable);
/** Everything you can tap. It gives under the finger at once and springs back. */
export function Press({ onPress, children, style, label, disabled, on }: { onPress?: () => void; children: ReactNode; style?: StyleProp<ViewStyle>; label?: string; disabled?: boolean; on?: boolean }) {
  const a = useRef(new Animated.Value(1)).current;
  const to = (v: number, stiffness: number, damping: number) => Animated.spring(a, { toValue: v, stiffness, damping, mass: 0.5, useNativeDriver: true }).start();
  return (
    <Tap accessibilityRole="button" accessibilityLabel={label} accessibilityState={on === undefined ? undefined : { selected: on }} disabled={disabled} onPressIn={() => to(0.94, 600, 30)} onPressOut={() => to(1, 380, 11)} onPress={() => { buzz(); onPress?.(); }}
      style={[style as any, { opacity: disabled ? 0.35 : 1, transform: [{ scale: a }] }]}>{children}</Tap>
  );
}

/* where the page is scrolled to, so far-away characters can rest */
const Scroll = createContext<{ y: number; h: number }>({ y: 0, h: 2000 });
let queue = 0;
/** Part of a long page. It is made just after the top of the page is up, and its characters only move while it is on screen. */
export function Block({ children, style }: VP) {
  const [made, setMade] = useState(false); useEffect(() => { const t = setTimeout(() => { queue--; setMade(true); }, 260 + queue++ * 50); return () => clearTimeout(t); }, []);
  const { y, h } = useContext(Scroll), seen = useContext(Seen);
  const [box, setBox] = useState<[number, number]>([0, 400]);
  return <View style={style} onLayout={(e) => setBox([e.nativeEvent.layout.y, e.nativeEvent.layout.height])}><Seen.Provider value={seen && box[0] < y + h + 140 && box[0] + box[1] > y - 140}>{made ? children : null}</Seen.Provider></View>;
}

export function Round({ icon, onPress, label, solid, size = 46, color }: { icon: IconName; onPress?: () => void; label: string; solid?: boolean; size?: number; color?: string }) {
  const { c, dark } = useTheme();
  return <Press label={label} onPress={onPress} style={[{ width: size, height: size, borderRadius: size / 2, alignItems: 'center', justifyContent: 'center', backgroundColor: solid ? c.ink : c.btn }, solid ? null : shade(dark)]}><Icon name={icon} size={size * 0.45} color={color ?? (solid ? c.bg : c.ink)} w={2.6} /></Press>;
}
export const shade = (dark: boolean): ViewStyle => (dark ? { borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' } : { boxShadow: '0px 6px 18px -6px rgba(14,14,17,0.20)', borderWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(14,14,17,0.08)' } as any);

/** The page's parts come up one after the other when it opens. One native animation moves all of them. */
function Rise({ children }: { children: ReactNode }) {
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => { Animated.timing(a, { toValue: 1, duration: 620, easing: Easing.linear, useNativeDriver: true }).start(); }, []);
  const ease = [0, 0.42, 0.72, 0.9, 0.98, 1];
  return <>{Children.map(children, (x: any, i) => {
    if (!isValidElement(x) || x.type === Block || i > 7) return x;
    const p = (x.props as any), st = StyleSheet.flatten(p?.style) as any, from = i * 0.075, r = ease.map((_, k) => from + k * 0.09);
    if (st?.position === 'absolute' || st?.flex || st?.flexGrow) return x;
    return <Animated.View style={{ alignSelf: st?.alignSelf, opacity: a.interpolate({ inputRange: [from, from + 0.2], outputRange: [0, 1], extrapolate: 'clamp' }), transform: [{ translateY: a.interpolate({ inputRange: r, outputRange: ease.map((e) => 26 * (1 - e)), extrapolate: 'clamp' }) }] }}>{x}</Animated.View>;
  })}</>;
}
type ScreenP = { children: ReactNode; title?: string | ReactNode; noBack?: boolean; x?: boolean; onBack?: () => void; left?: ReactNode; right?: ReactNode; footer?: ReactNode; tab?: boolean; scroll?: boolean; gap?: number; pad?: number; bare?: boolean };
/** True while the iPhone keyboard is up. Android resizes the window by itself. */
function useKeyboardUp() {
  const [up, setUp] = useState(false);
  useEffect(() => {
    if (!IOS) return;
    const a = Keyboard.addListener('keyboardWillShow', () => setUp(true)), b = Keyboard.addListener('keyboardWillHide', () => setUp(false));
    return () => { a.remove(); b.remove(); };
  }, []);
  return up;
}
/** A page: round back button and title on top, scrolling body, main button held at the bottom. */
export function Screen({ children, title, noBack, x, onBack, left, right, footer, tab, scroll = true, gap = 20, pad = 24, bare }: ScreenP) {
  const { c } = useTheme(); const { tr } = useL(); const ins = useSafeAreaInsets(); const focus = useIsFocused(); const { height } = useWindowDimensions();
  const [pos, setPos] = useState({ y: 0, h: height }); const [fh, setFh] = useState(0);
  const typing = useKeyboardUp() && !!footer; /* the page then ends above the footer, so it never covers the field you type in */
  const top = ins.top + (bare ? 0 : 62), bottom = typing ? 12 : (footer ? fh + 20 : 28 + ins.bottom) + (tab ? 92 : 0);
  return (
    <Seen.Provider value={focus}>
      <KeyboardAvoidingView behavior={IOS ? 'padding' : undefined} keyboardVerticalOffset={-ins.bottom} style={{ flex: 1, backgroundColor: c.bg }}>
        {/* The footer is absolute, so it needs its own box here to rise above the iPhone keyboard.
          * It already leaves room for the home bar, which the offset takes off while the keyboard is up. */}
        <View style={{ flex: 1 }}>
        {scroll ? (
          <ScrollView style={{ flex: 1, marginBottom: typing ? fh : 0 }} contentContainerStyle={{ paddingTop: top + 10, paddingHorizontal: pad, paddingBottom: bottom, gap, minHeight: '100%' }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} scrollEventThrottle={120}
            onScroll={(e) => { const y = e.nativeEvent.contentOffset.y; if (Math.abs(y - pos.y) > 90) setPos({ y, h: e.nativeEvent.layoutMeasurement.height }); }}>
            <Scroll.Provider value={pos}><Rise>{children}</Rise></Scroll.Provider>
          </ScrollView>
        ) : <View style={{ flex: 1, paddingTop: top + 6, paddingBottom: footer ? fh : tab ? 92 + ins.bottom : 0 }}>{children}</View>}
        {bare ? null : (
          <>
            <LinearGradient pointerEvents="none" colors={[c.bg, c.bg, c.bg + '00']} locations={[0, 0.8, 1]} style={{ position: 'absolute', left: 0, right: 0, top: 0, height: top + 8 }} />
            <View style={{ position: 'absolute', left: 20, right: 20, top: ins.top + 10, minHeight: 46, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              {typeof title === 'string' ? <View pointerEvents="none" style={{ position: 'absolute', left: 54, right: 54, top: 0, bottom: 0, justifyContent: 'center' }}><T2 size={16} align="center" lines={1}>{title}</T2></View> : title ? <View pointerEvents="none" style={{ position: 'absolute', left: 54, right: 54, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>{title}</View> : null}
              {left ?? (noBack ? <View /> : <Round icon={x ? 'close' : 'back'} label={x ? tr('Close', 'إغلاق') : tr('Back', 'رجوع')} onPress={onBack ?? back} />)}
              {right ?? <View />}
            </View>
          </>
        )}
        {footer ? (
          <View onLayout={(e) => setFh(e.nativeEvent.layout.height)} pointerEvents="box-none" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 20, paddingTop: typing ? 8 : 34, paddingBottom: ins.bottom + (typing ? 10 : 22) }}>
            {scroll ? <LinearGradient pointerEvents="none" colors={[c.bg + '00', c.bg, c.bg]} locations={[0, 0.34, 1]} style={StyleSheet.absoluteFill} /> : null}
            {footer}
          </View>
        ) : null}
        </View>
      </KeyboardAvoidingView>
    </Seen.Provider>
  );
}

/* ---------------- motion ---------------- */
export function useLoop(ms: number, from = 0, bounce = false, ease = Easing.inOut(Easing.sin)) {
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const one = (to: number, d = ms) => Animated.timing(a, { toValue: to, duration: d, easing: bounce ? ease : Easing.linear, useNativeDriver: true });
    const l = Animated.loop(bounce ? Animated.sequence([one(1), one(0)]) : one(1)); const t = setTimeout(() => l.start(), from);
    return () => { clearTimeout(t); l.stop(); };
  }, []);
  return a;
}
/** Comes in softly: up from below, or growing into place. */
export function Pop({ children, delay = 0, style, k, from = 'pop' }: VP & { delay?: number; k?: any; from?: 'pop' | 'up' }) {
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => { a.setValue(0); Animated.spring(a, { toValue: 1, delay, damping: 15, stiffness: 300, mass: 0.7, useNativeDriver: true }).start(); }, [k]);
  return <Animated.View style={[style, { opacity: a.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, 1, 1], extrapolate: 'clamp' }), transform: from === 'up' ? [{ translateY: a.interpolate({ inputRange: [0, 1], outputRange: [22, 0] }) }] : [{ scale: a.interpolate({ inputRange: [0, 1], outputRange: [0.72, 1] }) }] }]}>{children}</Animated.View>;
}
/** Breathes in and out. */
export function Pulse({ children, style, to = 1.1, ms = 900 }: VP & { to?: number; ms?: number }) {
  const a = useLoop(ms, 0, true);
  return <Animated.View style={[style, { transform: [{ scale: a.interpolate({ inputRange: [0, 1], outputRange: [1, to] }) }] }]}>{children}</Animated.View>;
}
/** Glides to a new place whenever x, y, scale or opacity change. */
export function Glide({ x, y, s = 1, o = 1, children, style, still }: VP & { x: number; y: number; s?: number; o?: number; still?: boolean }) {
  const p = useRef(new Animated.ValueXY({ x, y })).current, q = useRef(new Animated.Value(s)).current, r = useRef(new Animated.Value(o)).current;
  useEffect(() => { if (still) { p.setValue({ x, y }); return; } Animated.spring(p, { toValue: { x, y }, damping: 17, stiffness: 210, mass: 0.8, useNativeDriver: true }).start(); }, [x, y, still]);
  useEffect(() => { Animated.spring(q, { toValue: s, damping: 12, stiffness: 240, mass: 0.7, useNativeDriver: true }).start(); }, [s]);
  useEffect(() => { Animated.timing(r, { toValue: o, duration: 180, useNativeDriver: true }).start(); }, [o]);
  return <Animated.View style={[{ position: 'absolute', left: 0, top: 0, opacity: r, transform: [{ translateX: p.x }, { translateY: p.y }, { scale: q }] }, style]}>{children}</Animated.View>;
}

/** Grows and shrinks without redrawing what is inside. */
export function Grow({ to, children, style }: VP & { to: number }) {
  const a = useRef(new Animated.Value(to)).current;
  useEffect(() => { Animated.spring(a, { toValue: to, damping: 11, stiffness: 320, mass: 0.7, useNativeDriver: true }).start(); }, [to]);
  return <Animated.View style={[style, { transform: [{ scale: a }] }]}>{children}</Animated.View>;
}
/** A number whose digits roll when they change. */
export function Roll({ v, size }: { v: string; size: number }) { return <View accessible accessibilityLabel={v} style={{ alignSelf: 'flex-start', flexDirection: 'row', direction: 'ltr', overflow: 'hidden' }}>{v.split('').map((x, i) => <Digit key={v.length - i} x={x} size={size} />)}</View>; }
function Digit({ x, size }: { x: string; size: number }) {
  const a = useRef(new Animated.Value(1)).current, first = useRef(true);
  useLayoutEffect(() => { if (first.current) { first.current = false; return; } a.setValue(0); Animated.spring(a, { toValue: 1, damping: 17, stiffness: 260, mass: 0.7, useNativeDriver: true }).start(); }, [x]);
  return <Animated.View style={{ opacity: a.interpolate({ inputRange: [0, 0.4, 1], outputRange: [0, 1, 1], extrapolate: 'clamp' }), transform: [{ translateY: a.interpolate({ inputRange: [0, 1], outputRange: [-size * 0.5, 0] }) }] }}><T size={size} w={600} lh={useL().rtl ? 1.32 : 1.1} align="center" style={{ fontVariant: ['tabular-nums'], minWidth: /[0-9٠-٩]/.test(x) ? size * 0.57 : undefined }}>{x}</T></Animated.View>;
}

/** A soft pool of light. */
export function Glow({ color, w, h, o = 0.9 }: { color: string; w: number; h: number; o?: number }) {
  const id = 'g' + useId().replace(/[^a-zA-Z0-9]/g, '');
  return <Svg width={w} height={h}><Defs><RadialGradient id={id} cx="50%" cy="50%" rx="50%" ry="50%"><Stop offset="0" stopColor={color} stopOpacity={o} /><Stop offset="0.4" stopColor={color} stopOpacity={o * 0.55} /><Stop offset="1" stopColor={color} stopOpacity={0} /></RadialGradient></Defs><Ellipse cx={w / 2} cy={h / 2} rx={w / 2} ry={h / 2} fill={`url(#${id})`} /></Svg>;
}
function Lights({ a, b, w, inside }: { a: string; b: string; w: number; inside?: boolean }) {
  const { dark } = useTheme();
  const p = useLoop(dark ? 2300 : 2000, 0, true), q = useLoop(dark ? 2900 : 2500, 200, true);
  const lw = w * 0.62, lh = inside ? 74 : 84, top = inside ? 14 : 14, far = dark ? w * 0.44 : 18;
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { direction: 'ltr' }]}>
      <Animated.View style={{ position: 'absolute', left: -w * 0.05, top, opacity: inside ? 0.8 : dark ? 0.75 : 0.8, transform: [{ translateX: p.interpolate({ inputRange: [0, 1], outputRange: [0, far] }) }] }}><Glow color={a} w={lw} h={lh} /></Animated.View>
      <Animated.View style={{ position: 'absolute', right: -w * 0.05, top, opacity: inside ? 0.7 : dark ? 0.66 : 0.75, transform: [{ translateX: q.interpolate({ inputRange: [0, 1], outputRange: [0, -far] }) }] }}><Glow color={b} w={lw} h={lh} /></Animated.View>
    </View>
  );
}
/** The main button. Light: ink pill with two soft lights spilling below. Dark: dark glass, lights moving inside and outside. */
export function Go({ label, side, onPress, k = 'padel', off, red }: { label: string; side?: string; onPress?: () => void; k?: string; off?: boolean; red?: boolean }) {
  const { c, dark } = useTheme(); const [w, setW] = useState(0); const [a, b] = LIGHT[k] ?? LIGHT.padel;
  return (
    <Press label={label} disabled={off} onPress={onPress} style={{ height: 62 }}>
      <View style={{ height: 62 }} onLayout={(e) => setW(e.nativeEvent.layout.width)}>
        {w && !red ? <Lights a={a} b={b} w={w} /> : null}
        <View style={{ height: 62, borderRadius: 31, overflow: 'hidden', backgroundColor: red ? '#D9342B' : c.cta, borderWidth: dark && !red ? 1 : 0, borderColor: 'rgba(255,255,255,0.10)', flexDirection: 'row', alignItems: 'center', paddingStart: 24, paddingEnd: 8, gap: 12 }}>
          {w && dark && !red ? <Lights a={a} b={b} w={w} inside /> : null}
          <T size={17} w={600} color="#FFFFFF" lines={1} style={{ flex: 1 }}>{label}</T>
          {side ? <T size={16} color="rgba(255,255,255,0.8)" lines={1}>{side}</T> : null}
          <View style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' }}><Icon name="go" size={20} color="#0E0E11" w={2.8} /></View>
        </View>
      </View>
    </Press>
  );
}
export const TextBtn = ({ label, onPress, sub, red, size = 16, style }: { label: string; onPress?: () => void; sub?: boolean; red?: boolean; size?: number; style?: StyleProp<ViewStyle> }) => { const { c } = useTheme(); return <Press label={label} onPress={onPress} style={[{ minHeight: 46, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 6 }, style]}><T2 size={size} align="center" color={red ? c.red : sub ? c.sub : c.ink}>{label}</T2></Press>; };
/** Main button with a quiet one under it. */
export const Foot = ({ children, sub, onSub, red }: { children: ReactNode; sub?: string; onSub?: () => void; red?: boolean }) => <View>{children}{sub ? <TextBtn label={sub} onPress={onSub} red={red} style={{ marginTop: 10, marginBottom: -10 }} /> : null}</View>;

/* ---------------- controls ---------------- */
/** Ink pill (solid) or grey chip. */
export function Chip({ label, on, onPress, icon, size = 16, style, light }: { label: string; on?: boolean; onPress?: () => void; icon?: IconName; size?: number; style?: StyleProp<ViewStyle>; light?: string }) {
  const { c } = useTheme(); const fg = light ? '#0E0E11' : on ? c.bg : c.ink;
  const inner = <>{light ? <LinearGradient colors={LIGHT[light] as any} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} /> : null}{icon ? <Icon name={icon} size={20} color={fg} /> : null}<T2 size={size} color={fg} align="center" lines={1}>{label}</T2></>;
  const st: StyleProp<ViewStyle> = [{ minHeight: 46, paddingHorizontal: 17, borderRadius: 23, overflow: 'hidden', backgroundColor: on ? c.ink : c.card, flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center' }, style];
  return onPress ? <Press label={label} on={on} onPress={onPress} style={st}>{inner}</Press> : <View style={st}>{inner}</View>;
}
export function Seg({ items, value, onChange }: { items: string[]; value: number; onChange?: (i: number) => void }) {
  const { c } = useTheme();
  return <View style={{ flexDirection: 'row', padding: 4, gap: 4, borderRadius: 27, backgroundColor: c.card }}>{items.map((x, i) => <Press key={i} label={x} on={i === value} onPress={() => onChange?.(i)} style={{ flex: 1, minHeight: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6, backgroundColor: i === value ? c.ink : 'transparent' }}><T2 size={15.5} color={i === value ? c.bg : c.sub} align="center" lines={1}>{x}</T2></Press>)}</View>;
}
export function Switch({ on }: { on: boolean }) {
  const { c } = useTheme(); const { rtl } = useL(); const a = useRef(new Animated.Value(on ? 1 : 0)).current;
  useEffect(() => { Animated.spring(a, { toValue: on ? 1 : 0, damping: 18, stiffness: 420, mass: 0.7, useNativeDriver: true }).start(); }, [on]);
  return <View style={{ width: 58, height: 34, borderRadius: 17, backgroundColor: on ? c.ink : c.dot, justifyContent: 'center' }}><Animated.View style={{ width: 26, height: 26, borderRadius: 13, marginStart: 4, backgroundColor: on ? c.bg : '#FFFFFF', transform: [{ translateX: a.interpolate({ inputRange: [0, 1], outputRange: [0, rtl ? -24 : 24] }) }] }} /></View>;
}
export const SwRow = ({ t, sub, on, onChange, icon }: { t: string; sub?: string; on: boolean; onChange: (v: boolean) => void; icon?: IconName }) => <Press label={t} on={on} onPress={() => onChange(!on)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 62 }}>{icon ? <Mark icon={icon} /> : null}<Fill><T2>{t}</T2>{sub ? <S>{sub}</S> : null}</Fill><Switch on={on} /></Press>;
export const Mark = ({ icon, color }: { icon: IconName; color?: string }) => <View style={{ width: 40, height: 44, alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} size={25} color={color} w={2.4} /></View>;
export const Next = () => { const { c } = useTheme(); return <Icon name="next" size={18} color={c.sub} />; };
/** A line that opens something. */
export function Line({ t, sub, side, onPress, icon, red, h = 58, arrow = true }: { t: string; sub?: string; side?: string; onPress?: () => void; icon?: IconName; red?: boolean; h?: number; arrow?: boolean }) {
  const { c } = useTheme();
  return <Press label={t} onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: h }}>{icon ? <Mark icon={icon} color={red ? c.red : undefined} /> : null}<Fill><T2 color={red ? c.red : undefined}>{t}</T2>{sub ? <S>{sub}</S> : null}</Fill>{side ? <S>{side}</S> : null}{arrow ? <Next /> : null}</Press>;
}
export const Radio = ({ on }: { on: boolean }) => { const { c } = useTheme(); return <View style={{ width: 26, height: 26, borderRadius: 13, borderWidth: on ? 8 : 2.5, borderColor: on ? c.ink : c.dot }} />; };
export function Field({ big, style, ...p }: TextInputProps & { big?: boolean }) {
  const { c } = useTheme(); const { rtl } = useL(); const type = useType();
  return <TextInput placeholderTextColor={c.sub} {...p} style={[big ? type(27, 600) : type(17), !rtl && arabicIn(p.value) ? ROUNDED(big ? 600 : 500) : null, { lineHeight: undefined, color: c.ink, textAlign: rtl ? 'right' : 'left', minHeight: 52 }, big ? null : { backgroundColor: c.card, borderRadius: 26, paddingHorizontal: 22 }, style as any]} />;
}
export function Stepper({ v, set, min, max }: { v: number; set: (n: number) => void; min: number; max: number }) {
  const { n, tr } = useL();
  return <Row gap={8}><Round icon="minus" label={tr('Fewer', 'أقل')} onPress={() => set(Math.max(min, v - 1))} /><View style={{ minWidth: 46 }}><Num size={32} align="center">{n(v)}</Num></View><Round icon="plus" solid label={tr('More', 'أكثر')} onPress={() => set(Math.min(max, v + 1))} /></Row>;
}

/* ---------------- characters in use ---------------- */
const Tick = ({ on }: { on: boolean }) => { const { c } = useTheme(); return on ? <Pop from="pop" style={{ position: 'absolute', top: -1, end: -1, width: 24, height: 24, borderRadius: 12, backgroundColor: c.ink, borderWidth: 3, borderColor: c.bg, alignItems: 'center', justifyContent: 'center', boxSizing: 'content-box' } as any}><Icon name="ok" size={14} color={c.bg} w={3.6} /></Pop> : null; };
/** One of a set to choose from. The chosen one is bigger, with a small tick. No colour behind it. */
export function Pick({ k, size = 92, on, label, onPress, face, mood, style, ts = 15, sub, tick = true }: { k: string; size?: number; on: boolean; label?: string; onPress: () => void; face?: boolean; mood?: Mood; style?: StyleProp<ViewStyle>; ts?: number; sub?: string; tick?: boolean }) {
  const { c } = useTheme(); const a = useRef(new Animated.Value(on ? 1 : 0.8)).current;
  useEffect(() => { Animated.spring(a, { toValue: on ? 1 : 0.8, damping: 10, stiffness: 320, mass: 0.7, useNativeDriver: true }).start(); }, [on]);
  return (
    <Press label={label ?? k} on={on} onPress={onPress} style={[{ alignItems: 'center', gap: 4 }, style]}>
      <Animated.View style={{ transformOrigin: '50% 88%', transform: [{ scale: a }] }}><Cro k={k} size={size} face={face} mood={mood} still playKey={on} />{tick ? <Tick on={on} /> : null}</Animated.View>
      {label ? <T2 size={ts} align="center" color={on ? c.ink : c.sub} style={{ paddingHorizontal: 2 }}>{label}</T2> : null}{sub ? <S size={14} align="center">{sub}</S> : null}
    </Press>
  );
}
/** A wrapping grid with equal columns. */
export const Grid = ({ cols, children, gap = 0, style }: { cols: number; children: ReactNode[]; gap?: number; style?: StyleProp<ViewStyle> }) => <View style={[{ flexDirection: 'row', flexWrap: 'wrap', rowGap: gap }, style]}>{children.map((x, i) => <View key={i} style={{ width: `${100 / cols}%` }}>{x}</View>)}</View>;
/** Sideways strip that bleeds to the screen edges. */
export const Strip = ({ children, gap = 8, style }: VP) => <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={[{ marginHorizontal: -24, flexGrow: 0 }, style]} contentContainerStyle={{ paddingHorizontal: 24, gap, alignItems: 'center' }}>{children}</ScrollView>;
/** Character, title and line underneath, in a row. */
export function Who({ k, size = 78, face, mood, t, sub, right, onPress, h, ts = 18, live, children }: { k: string; size?: number; face?: boolean; mood?: Mood; t: string; sub?: string; right?: ReactNode; onPress?: () => void; h?: number; ts?: number; live?: boolean; children?: ReactNode }) {
  const st: ViewStyle = { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: h ?? size + 10 };
  const inner = <><Cro k={k} size={size} face={face} mood={mood} still={!live} style={{ marginStart: -8 }} /><Fill><T2 size={ts}>{t}</T2>{sub ? <S>{sub}</S> : null}{children}</Fill></>;
  return <View style={st}>{onPress ? <Press label={t} onPress={onPress} style={[st, { flex: 1 }]}>{inner}</Press> : inner}{right}</View>;
}
/** Number with its word under it. */
export const Fact = ({ v, t, size = 32, align, onPress }: { v: string; t: string; size?: number; align?: 'center'; onPress?: () => void }) => { const x = <><Num size={size} align={align}>{v}</Num><S align={align}>{t}</S></>; return onPress ? <Press label={t} onPress={onPress} style={{ flex: 1 }}>{x}</Press> : <View style={{ flex: 1 }}>{x}</View>; };
export const Dot = ({ c = '#2FB45A', s = 9 }: { c?: string; s?: number }) => <View style={{ width: s, height: s, borderRadius: s / 2, backgroundColor: c }} />;
export { Cro, Seat };

/** Bottom sheet for modal routes. Tap outside to close. */
export function Sheet({ children }: { children: ReactNode }) {
  const { c } = useTheme(); const ins = useSafeAreaInsets(); const { tr } = useL(); const y = useRef(new Animated.Value(500)).current;
  useEffect(() => { Animated.spring(y, { toValue: 0, damping: 27, stiffness: 340, mass: 0.8, useNativeDriver: true }).start(); }, []);
  return (
    <KeyboardAvoidingView behavior={IOS ? 'padding' : 'height'} style={{ flex: 1, justifyContent: 'flex-end' }}>
      <Pressable accessibilityLabel={tr('Close', 'إغلاق')} style={[StyleSheet.absoluteFill, { backgroundColor: c.dim }]} onPress={back} />
      <Animated.View style={{ borderTopLeftRadius: 40, borderTopRightRadius: 40, backgroundColor: c.sheet, paddingHorizontal: 24, paddingTop: 16, paddingBottom: ins.bottom + 26, transform: [{ translateY: y }], borderTopWidth: 1, borderColor: c.edge }}>
        <View style={{ alignSelf: 'center', width: 44, height: 5, borderRadius: 3, backgroundColor: c.dot, marginBottom: 14 }} />
        {children}
      </Animated.View>
    </KeyboardAvoidingView>
  );
}
/** The wordmark, on the guide's grid: 100 high, letters 100 / 100 / 100 wide, gaps 27 and 23, one round line of 14. */
export function Logo({ w = 84 }: { w?: number }) {
  const { c } = useTheme();
  return <Svg width={w} height={(w * 100) / 350} viewBox="0 0 350 100"><Path d="M86.27 73.1A43 43 0 1 1 86.27 26.9M134 93V34A27 27 0 0 1 161 7H220M172 45L220 93M257 50a43 43 0 1 0 86 0a43 43 0 1 0 -86 0" fill="none" stroke={c.ink} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></Svg>;
}
/** The protein tub, filled to `level` (0 to 1). */
export function Tub({ w, level }: { w: number; level: number }) {
  const { c } = useTheme(); const h = (w * 210) / 170; const a = useLoop(2600); const top = 56 + 150 * (1 - Math.max(0, Math.min(1, level))); const g = useRef(new Animated.Value(top)).current; const k = w / 170;
  useEffect(() => { Animated.spring(g, { toValue: top, damping: 14, stiffness: 70, useNativeDriver: true }).start(); }, [top]);
  return (
    <View style={{ width: w, height: h, direction: 'ltr' }}>
      <View style={{ position: 'absolute', left: 17 * k, top: 56 * k, width: 136 * k, height: 148 * k, overflow: 'hidden', borderTopLeftRadius: 9 * k, borderTopRightRadius: 9 * k, borderBottomLeftRadius: 26 * k, borderBottomRightRadius: 26 * k }}>
        <Animated.View style={{ position: 'absolute', left: 0, top: 0, transform: [{ translateY: Animated.multiply(Animated.subtract(g, 56), k) as any }] }}>
          <Animated.View style={{ transform: [{ translateX: a.interpolate({ inputRange: [0, 1], outputRange: [-80 * k, 0] }) }] }}>
            <Svg width={300 * k} height={220 * k} viewBox="0 0 300 220"><Path d="M0 8q20-9 40 0t40 0 40 0 40 0 40 0 40 0 40 0v212H0z" fill="#C065EC" /></Svg>
          </Animated.View>
        </Animated.View>
        <LinearGradient pointerEvents="none" colors={['rgba(142,134,255,0.35)', 'rgba(255,98,210,0)']} style={StyleSheet.absoluteFill} />
      </View>
      <Svg width={w} height={h} viewBox="0 0 170 210" style={{ position: 'absolute' }}><Path d="M27 56h116a10 10 0 0 1 10 10v112a26 26 0 0 1-26 26H43a26 26 0 0 1-26-26V66a10 10 0 0 1 10-10z" fill="none" stroke={c.ink} strokeWidth={7} /><Rect x={11} y={14} width={148} height={34} rx={13} fill="none" stroke={c.ink} strokeWidth={7} /></Svg>
    </View>
  );
}
/** Width of the page's stage, for anything drawn on the 342-wide design grid. */
export function useStage(base = 342) { const { width } = useWindowDimensions(); return Math.min(1.25, (Math.min(width, 460) - 48) / base); }
export type { B };
/** A line with an icon, a title and what it does. */
export const LineIcon = (p: { icon: IconName; t: string; sub: string; onPress: () => void }) => <Line h={74} {...p} />;
