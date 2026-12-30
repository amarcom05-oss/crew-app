import { type ComponentRef, Children, createContext, isValidElement, ReactNode, useContext, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Keyboard, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleProp, StyleSheet, Text, TextInput, TextInputProps, TextStyle, useWindowDimensions, View, ViewStyle } from 'react-native';
import Svg, { Defs, Ellipse, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GestureDetector, useCompetingGestures, usePanGesture, useTapGesture } from 'react-native-gesture-handler';
import Moving, { cancelAnimation, Easing as Ease, interpolate, SharedValue, useAnimatedStyle, useDerivedValue, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { LinearGradient } from 'expo-linear-gradient';
import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect';
import { router, useIsFocused } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Cro, Mood, Seat, Seen } from './cro';
import { B } from './data';
import { Icon, IconName } from './icons';
import { useL } from './store';
import { GREEN, LIGHT, useTheme } from './theme';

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
type TP = { children?: ReactNode; size?: number; w?: W; color?: string; align?: 'left' | 'right' | 'center'; style?: StyleProp<TextStyle>; lines?: number; sub?: boolean; lh?: number; ltr?: boolean; /** how far the phone's larger text sizes may grow it, where the room is fixed */ cap?: number; /** gets a little smaller before it is cut */ fit?: boolean };
export function T({ children, size = 16, w = 500, color, align, style, lines, sub, lh, ltr, cap, fit }: TP) {
  const { rtl } = useL(); const { c } = useTheme(); const type = useType()(size, w, lh); const ar = !rtl && arabicIn(children);
  /* Nunito's own line is 1.364 high. On a tighter one iPhone leaves the letters high, so big text is moved back to the middle.
   * In a row aligned by baseline pass top: 0, the row has already placed it. */
  const drop = IOS && !rtl && !(ar && arabicOnly(children)) ? Math.max(0, (size * 1.364 - (type.lineHeight as number)) / 2) : 0;
  return <Text numberOfLines={lines} maxFontSizeMultiplier={cap} adjustsFontSizeToFit={fit || (lines === 1 && size >= 24)} minimumFontScale={fit ? 0.8 : undefined} style={[type, { top: drop, color: color ?? (sub ? c.sub : c.ink), textAlign: align ?? START(rtl) }, ltr ? { writingDirection: 'ltr' } : null, style]}>{RLM && rtl && !ltr ? RLM : null}{ar ? withArabic(children, w) : children}</Text>;
}
/** Headline, title, quiet line and big number. */
export const H = ({ children, size = 31, align, style }: { children: ReactNode; size?: number; align?: 'center'; style?: StyleProp<TextStyle> }) => { const { rtl } = useL(); return <T size={rtl ? size * 0.92 : size} w={600} align={align} style={style}>{children}</T>; };
export const T2 = ({ children, size = 18, align, color, style, lines, cap, fit }: TP) => <T size={size} w={600} align={align} color={color} style={style} lines={lines} cap={cap} fit={fit}>{children}</T>;
export const S = ({ children, size = 15, align, style, lines, lh }: TP) => <T size={size} sub align={align} style={style} lines={lines} lh={lh}>{children}</T>;
export const Num = ({ children, size = 40, align, style, color, ltr, cap }: TP) => <T size={size} w={600} lines={1} align={align} color={color} ltr={ltr} cap={cap} style={style} lh={useL().rtl ? 1.32 : 1.1}>{children}</T>;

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
export function Press({ onPress, children, style, label, disabled, on, slop }: { onPress?: () => void; children: ReactNode; style?: StyleProp<ViewStyle>; label?: string; disabled?: boolean; on?: boolean; /** makes a small one easier to hit */ slop?: { top?: number; bottom?: number; left?: number; right?: number } }) {
  const a = useRef(new Animated.Value(1)).current;
  const to = (v: number, stiffness: number, damping: number) => Animated.spring(a, { toValue: v, stiffness, damping, mass: 0.5, useNativeDriver: true }).start();
  return (
    <Tap accessibilityRole="button" accessibilityLabel={label} accessibilityState={on === undefined ? undefined : { selected: on }} disabled={disabled} hitSlop={slop} onPressIn={() => to(0.94, 600, 30)} onPressOut={() => to(1, 380, 11)} onPress={() => { buzz(); onPress?.(); }}
      style={[style as any, { opacity: disabled ? 0.35 : 1, transform: [{ scale: a }] }]}>{children}</Tap>
  );
}

/* where the page is scrolled to, so far-away characters can rest */
const Scroll = createContext<{ y: number; h: number }>({ y: 0, h: 2000 });
let queue = 0;
/** Part of a long page. It is made just after the top of the page is up (`now`: with it), and its characters only move while it is on screen. */
export function Block({ children, style, now }: VP & { now?: boolean }) {
  const [made, setMade] = useState(!!now); useEffect(() => { if (now) return; const t = setTimeout(() => { queue--; setMade(true); }, 260 + queue++ * 50); return () => clearTimeout(t); }, []);
  const { y, h } = useContext(Scroll), seen = useContext(Seen);
  const [box, setBox] = useState<[number, number]>([0, 400]);
  return <View style={style} onLayout={(e) => setBox([e.nativeEvent.layout.y, e.nativeEvent.layout.height])}><Seen.Provider value={seen && box[0] < y + h + 140 && box[0] + box[1] > y - 140}>{made ? children : null}</Seen.Provider></View>;
}

/** iPhones with Liquid Glass. */
export const GLASS = isLiquidGlassAvailable();
/* The buttons at the top of a page float over it, so there they are the system's own glass. Buttons inside a page stay plain. */
const Top = createContext(false);
export const TopBar = ({ children }: { children: ReactNode }) => <Top.Provider value={GLASS}>{children}</Top.Provider>;
/* Glass inside a page. There a button starts plain: iOS does not draw glass inside something see-through, and a page fades in. */
function usePageGlass(on = true) {
  const [up, setUp] = useState(false), down = useRef(false), due = useRef(false);
  useEffect(() => { if (!on || !GLASS) return; const id = setTimeout(() => { if (down.current) due.current = true; else setUp(true); }, 700); return () => clearTimeout(id); }, [on]);
  /* never under a finger: the button would be a new one and lose the tap */
  const lift = () => { down.current = false; if (due.current) { due.current = false; setTimeout(() => setUp(true), 80); } };
  return { glass: on && up, hold: { onTouchStart: () => { down.current = true; }, onTouchEnd: lift, onTouchCancel: lift } };
}
export function Round({ icon, onPress, label, solid, size = 46, color, glass: inside, off }: { icon: IconName; onPress?: () => void; label: string; solid?: boolean; size?: number; color?: string; glass?: boolean; off?: boolean }) {
  const { c, dark } = useTheme(); const top = useContext(Top) && !solid, page = usePageGlass(!!inside), glass = top || page.glass, fg = color ?? (solid ? c.bg : c.ink);
  /* a new look needs new glass: iOS drops the glass of a page whose look changes while it is hidden */
  const sign = <View style={{ opacity: off ? 0.3 : 1 }}><Icon name={icon} size={size * 0.45} color={fg} w={2.6} /></View>;
  const button = glass ? <GlassView key={dark ? 'dark' : 'light'} glassEffectStyle={solid ? 'regular' : 'clear'} tintColor={solid ? c.ink : undefined} isInteractive colorScheme={dark ? 'dark' : 'light'} style={{ width: size, height: size, borderRadius: size / 2 }}><Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={off ? { disabled: true } : undefined} disabled={off} onPress={() => { buzz(); onPress?.(); }} style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>{sign}</Pressable></GlassView>
    : <Press label={label} onPress={off ? undefined : onPress} style={[{ width: size, height: size, borderRadius: size / 2, alignItems: 'center', justifyContent: 'center', backgroundColor: solid ? c.ink : c.btn }, solid ? null : shade(dark)]}>{sign}</Press>;
  return inside ? <View {...page.hold}>{button}</View> : button;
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
type ScreenP = { children: ReactNode; title?: string | ReactNode; noBack?: boolean; x?: boolean; onBack?: () => void; left?: ReactNode; right?: ReactNode; footer?: ReactNode; tab?: boolean; scroll?: boolean; gap?: number; bare?: boolean; /** when this changes, the page goes back to its top */ fresh?: number };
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
export function Screen({ children, title, noBack, x, onBack, left, right, footer, tab, scroll = true, gap = 20, bare, fresh }: ScreenP) {
  const { c } = useTheme(); const { tr } = useL(); const ins = useSafeAreaInsets(); const up = useContext(Seen) /* not while the logo's opening covers the app */, focus = useIsFocused() && up; const { height } = useWindowDimensions(), pad = usePad();
  const [pos, setPos] = useState({ y: 0, h: height }); const [fh, setFh] = useState(0);
  /* once while it is covered, so nothing is seen to move, and once more when it shows: a page that is put away may not scroll */
  const page = useRef<ComponentRef<typeof ScrollView>>(null), was = useRef(fresh); useEffect(() => { if (was.current === fresh) return; if (focus) was.current = fresh; page.current?.scrollTo({ y: 0, animated: false }); setPos((p) => ({ ...p, y: 0 })); }, [fresh, focus]);
  const typing = useKeyboardUp() && !!footer; /* the page then ends above the footer, so it never covers the field you type in */
  const top = ins.top + (bare ? 0 : 62), bottom = typing ? 12 : (footer ? fh + 20 : 28 + ins.bottom) + (tab ? 92 : 0);
  return (
    <Seen.Provider value={focus}>
      <KeyboardAvoidingView behavior={IOS ? 'padding' : undefined} keyboardVerticalOffset={-ins.bottom} style={{ flex: 1, backgroundColor: c.bg }}>
        {/* The footer is absolute, so it needs its own box here to rise above the iPhone keyboard.
          * It already leaves room for the home bar, which the offset takes off while the keyboard is up. */}
        <View style={{ flex: 1 }}>
        {scroll ? (
          <ScrollView ref={page} style={{ flex: 1, marginBottom: typing ? fh : 0 }} contentContainerStyle={{ paddingTop: top + 10, paddingHorizontal: pad, paddingBottom: bottom, gap, minHeight: '100%' }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} scrollEventThrottle={120}
            onScroll={(e) => { const y = e.nativeEvent.contentOffset.y; if (Math.abs(y - pos.y) > 90) setPos({ y, h: e.nativeEvent.layoutMeasurement.height }); }}>
            <Scroll.Provider value={pos}><Rise>{children}</Rise></Scroll.Provider>
          </ScrollView>
        ) : <View style={{ flex: 1, paddingTop: top + 6, paddingBottom: footer ? fh : tab ? 92 + ins.bottom : 0 }}>{children}</View>}
        {bare ? null : (
          <TopBar>
            {/* glass needs the page behind it, so there the fade is lighter under the buttons */}
            <LinearGradient pointerEvents="none" colors={GLASS ? [c.bg + 'FA', c.bg + 'E0', c.bg + '00'] : [c.bg, c.bg, c.bg + '00']} locations={GLASS ? [0.4, 0.8, 1] : [0, 0.8, 1]} style={{ position: 'absolute', left: 0, right: 0, top: 0, height: top + (GLASS ? 14 : 8) }} />
            <View style={{ position: 'absolute', left: pad - 4, right: pad - 4, top: ins.top + 10, minHeight: 46, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              {typeof title === 'string' ? <View pointerEvents="none" style={{ position: 'absolute', left: 54, right: 54, top: 0, bottom: 0, justifyContent: 'center' }}><T2 size={16} align="center" lines={1}>{title}</T2></View> : title ? <View pointerEvents="none" style={{ position: 'absolute', left: 54, right: 54, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>{title}</View> : null}
              {left ?? (noBack ? <View /> : <Round icon={x ? 'close' : 'back'} label={x ? tr('Close', 'إغلاق') : tr('Back', 'رجوع')} onPress={onBack ?? back} />)}
              {right ?? <View />}
            </View>
          </TopBar>
        )}
        {footer ? (
          <View onLayout={(e) => setFh(e.nativeEvent.layout.height)} pointerEvents="box-none" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: pad - 4, paddingTop: typing ? 8 : 34, paddingBottom: ins.bottom + (typing ? 10 : 22) }}>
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
/** Glides to a new place whenever x, y, scale or opacity change. `slow` is for a long way, so the eye can follow it. */
export function Glide({ x, y, s = 1, o = 1, children, style, still, slow }: VP & { x: number; y: number; s?: number; o?: number; still?: boolean; slow?: boolean }) {
  const p = useRef(new Animated.ValueXY({ x, y })).current, q = useRef(new Animated.Value(s)).current, r = useRef(new Animated.Value(o)).current;
  useEffect(() => { if (still) { p.setValue({ x, y }); return; } Animated.spring(p, { toValue: { x, y }, ...(slow ? { damping: 17, stiffness: 90, mass: 0.9 } : { damping: 17, stiffness: 210, mass: 0.8 }), useNativeDriver: true }).start(); }, [x, y, still]);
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
/* ---------------- the main button ----------------
 * Its arrow is a handle. Under a finger the two lights gather beneath the arrow, which turns to show the way, and they trail behind it as it is pulled.
 * Let go past the middle, or flick it, and the button does its job; let go earlier and the arrow comes home. A plain tap sends the arrow across by itself.
 * All of it runs on the phone's drawing thread, so it stays under the finger whatever the page is doing. */
const TALL = 62, KNOB = 46, POOL = 132, PAST = 0.55;
const OUT = Ease.bezier(0.23, 1, 0.32, 1), SWAY = Ease.inOut(Ease.sin);
const mix = (from: number, to: number, t: number) => { 'worklet'; return from + (to - from) * t; };

/** One of the button's two lights. It drifts along its half of the button until `hold` brings it to `at`, the middle of the arrow. */
function Light({ color, w, at, hold, drift, right, inside }: { color: string; w: number; at: SharedValue<number>; hold: SharedValue<number>; drift: SharedValue<number>; right?: boolean; inside?: boolean }) {
  const { dark } = useTheme();
  const lw = w * 0.62, lh = inside ? 74 : 84, far = dark ? w * 0.44 : 18, side = right ? -1 : 1;
  const rest = inside ? (dark ? (right ? 0.7 : 0.8) : 0) : dark ? (right ? 0.66 : 0.75) : right ? 0.75 : 0.8;
  const st = useAnimatedStyle(() => {
    const d = drift.get(), t = hold.get(), idle = (right ? w * 1.05 - lw / 2 : lw / 2 - w * 0.05) + side * far * d;
    return { opacity: mix(rest, 1, t), transform: [{ translateX: mix(idle, at.get() - side * (8 + 10 * d), t) - lw / 2 }, { scaleX: mix(1, POOL / lw, t) }, { scaleY: mix(1, 1.12, t) }] };
  });
  return <Moving.View style={[{ position: 'absolute', left: 0, top: 14 }, st]}><Glow color={color} w={lw} h={lh} /></Moving.View>;
}
/** Light: ink pill with two soft lights spilling below. Dark: dark glass, lights moving inside and outside. */
export function Go({ label, side, onPress, k = 'padel', off, red }: { label: string; side?: string; onPress?: () => void; k?: string; off?: boolean; red?: boolean }) {
  const { c, dark } = useTheme(); const { rtl } = useL(); const seen = useContext(Seen), calm = useReducedMotion();
  const [w, setW] = useState(0); const [a, b] = LIGHT[k] ?? LIGHT.padel;
  const edge = dark && !red ? 1 : 0, pad = 8 + edge, end = Math.max(0, w - KNOB - pad * 2);
  const way = rtl ? 1 : -1, home = rtl ? pad + KNOB / 2 : w - pad - KNOB / 2; /* the arrow rests where the line ends and is pulled back over the words */

  const x = useSharedValue(0), from = useSharedValue(0), hold = useSharedValue(0), past = useSharedValue(false), busy = useSharedValue(false), mine = useSharedValue(false);
  const p = useSharedValue(0), q = useSharedValue(0);
  const near = useDerivedValue(() => withSpring(home + way * x.get(), { stiffness: 1200, damping: 60, mass: 0.8 }), [home, way]);
  const late = useDerivedValue(() => withSpring(home + way * x.get(), { stiffness: 380, damping: 36, mass: 0.9 }), [home, way]);
  useEffect(() => {
    if (!seen || red) return;
    const sway = (v: SharedValue<number>, ms: number) => { const to = (n: number) => withTiming(n, { duration: ms, easing: SWAY }); v.set(withSequence(to(1), withRepeat(to(0), -1, true))); };
    sway(p, dark ? 2300 : 2000); sway(q, dark ? 2900 : 2500);
    return () => { cancelAnimation(p); cancelAnimation(q); };
  }, [seen, dark, red]);

  const job = useRef(onPress); useEffect(() => { job.current = onPress; });
  const wait = useRef<ReturnType<typeof setTimeout>[]>([]); useEffect(() => () => wait.current.forEach(clearTimeout), []);
  const rest = () => { x.set(withSpring(0, { duration: 420, dampingRatio: 0.85 })); hold.set(withTiming(0, { duration: 260, easing: OUT })); past.set(false); busy.set(false); };
  /** Does the button's job once, then puts the arrow back for the next time this page is seen. */
  const run = (ms: number, felt: boolean) => { if (!felt) buzz(); wait.current = [setTimeout(() => job.current?.(), ms), setTimeout(rest, ms + 480)]; };
  const cross = () => { 'worklet'; busy.set(true); hold.set(withTiming(1, { duration: 160, easing: OUT })); if (!calm) x.set(withTiming(end, { duration: 340, easing: OUT })); scheduleOnRN(run, calm ? 0 : 90, false); };

  const pan = usePanGesture({
    /* only the way the arrow goes, so a swipe back that starts here still goes back */
    enabled: !off, activeOffsetX: way > 0 ? [-9999, 8] : [-8, 9999], failOffsetX: way > 0 ? [-14, 9999] : [-9999, 14], failOffsetY: [-14, 14],
    onBegin: () => { if (!busy.get()) hold.set(withTiming(1, { duration: 220, easing: OUT })); },
    /* a pull that starts while the last job is still running is not a new one */
    onActivate: () => { from.set(x.get()); mine.set(!busy.get()); },
    onUpdate: (e) => {
      if (busy.get() || !mine.get()) return;
      const to = from.get() + way * e.translationX, now = to > end * PAST;
      x.set(to < 0 ? to * 0.12 : to > end ? end + (to - end) * 0.12 : to);
      if (now !== past.get()) { past.set(now); if (now) scheduleOnRN(buzz); }
    },
    onDeactivate: (e) => {
      if (busy.get() || !mine.get() || e.canceled) return;
      const v = way * e.velocityX;
      if (x.get() + v * 0.12 < end * PAST) return;
      busy.set(true); x.set(withSpring(end, { duration: 300, dampingRatio: 0.9, velocity: v, overshootClamping: true }));
      scheduleOnRN(run, 0, past.get());
    },
    onFinalize: () => { if (busy.get()) return; x.set(withSpring(0, { duration: 420, dampingRatio: 0.8 })); hold.set(withTiming(0, { duration: 260, easing: OUT })); past.set(false); },
  });
  const tap = useTapGesture({ enabled: !off, maxDuration: 60000, maxDistance: 14, onActivate: () => { if (!busy.get()) cross(); } });
  const touch = useCompetingGestures(pan, tap);
  /* a screen reader has no finger to pull with */
  const speak = () => { if (off || busy.get()) return; busy.set(true); run(0, false); };

  const knob = useAnimatedStyle(() => ({ transform: [{ translateX: way * x.get() }, { scale: 1 + 0.06 * hold.get() }] }));
  const turn = useAnimatedStyle(() => ({ transform: [{ rotate: `${way * 135 * hold.get()}deg` }] }));
  const words = useAnimatedStyle(() => ({ opacity: end ? interpolate(x.get(), [end * 0.2, end * 0.75], [1, 0], 'clamp') : 1 }));
  const lights = (inside?: boolean) => (w && !red ? <View pointerEvents="none" style={[StyleSheet.absoluteFill, { direction: 'ltr' }]}><Light color={a} w={w} at={near} hold={hold} drift={p} inside={inside} /><Light color={b} w={w} at={late} hold={hold} drift={q} right inside={inside} /></View> : null);
  return (
    <GestureDetector gesture={touch} touchAction="pan-y">
      <View accessible accessibilityRole="button" accessibilityLabel={side ? `${label}, ${side}` : label} accessibilityState={{ disabled: !!off }} accessibilityActions={IOS ? undefined : [{ name: 'activate' }]} onAccessibilityAction={speak} onAccessibilityTap={speak}
        onLayout={(e) => setW(e.nativeEvent.layout.width)} style={{ height: TALL, opacity: off ? 0.35 : 1 }}>
        {lights()}
        <View style={{ height: TALL, borderRadius: TALL / 2, overflow: 'hidden', backgroundColor: red ? '#D9342B' : c.cta, borderWidth: edge, borderColor: 'rgba(255,255,255,0.10)', flexDirection: 'row', alignItems: 'center', paddingStart: 24, paddingEnd: 8, gap: 12 }}>
          {lights(true)}
          <Moving.View style={[{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 }, words]}>
            <T size={17} w={600} color="#FFFFFF" lines={1} style={{ flex: 1 }}>{label}</T>
            {side ? <T size={16} color="rgba(255,255,255,0.8)" lines={1}>{side}</T> : null}
          </Moving.View>
          <Moving.View style={[{ width: KNOB, height: KNOB, borderRadius: KNOB / 2, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' }, knob]}><Moving.View style={turn}><Icon name="go" size={20} color="#0E0E11" w={2.8} /></Moving.View></Moving.View>
        </View>
      </View>
    </GestureDetector>
  );
}
export const TextBtn = ({ label, onPress, sub, red, size = 16, style }: { label: string; onPress?: () => void; sub?: boolean; red?: boolean; size?: number; style?: StyleProp<ViewStyle> }) => { const { c } = useTheme(); return <Press label={label} onPress={onPress} style={[{ minHeight: 46, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 6 }, style]}><T2 size={size} align="center" color={red ? c.red : sub ? c.sub : c.ink}>{label}</T2></Press>; };
/** Main button with a quiet one under it. */
export const Foot = ({ children, sub, onSub, red }: { children: ReactNode; sub?: string; onSub?: () => void; red?: boolean }) => <View>{children}{sub ? <TextBtn label={sub} onPress={onSub} red={red} style={{ marginTop: 10, marginBottom: -10 }} /> : null}</View>;

/* ---------------- controls ---------------- */
/** Ink pill (solid) or grey chip. */
export function Chip({ label, on, onPress, icon, size = 16, style, light }: { label: string; on?: boolean; onPress?: () => void; icon?: IconName; size?: number; style?: StyleProp<ViewStyle>; light?: string }) {
  const { c } = useTheme(); const fg = light ? '#0E0E11' : on ? c.bg : c.ink;
  const inner = <>{light ? <LinearGradient colors={LIGHT[light] as any} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} /> : null}{icon ? <Icon name={icon} size={20} color={fg} /> : null}<T2 size={size} color={fg} align="center" lines={1} fit style={{ flexShrink: 1 }}>{label}</T2></>;
  const st: StyleProp<ViewStyle> = [{ minHeight: 46, paddingHorizontal: 17, borderRadius: 23, overflow: 'hidden', backgroundColor: on ? c.ink : c.card, flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center' }, style];
  return onPress ? <Press label={label} on={on} onPress={onPress} style={st}>{inner}</Press> : <View style={st}>{inner}</View>;
}
/** Read out loud, after what the phone is already saying. */
export const aloud = (s: string) => (IOS ? AccessibilityInfo.announceForAccessibilityWithOptions(s, { queue: true }) : AccessibilityInfo.announceForAccessibility(s));
/* The edge that goes first, and the one that follows it. A slanting move keeps its shape. */
const LEAD = { duration: 300, dampingRatio: 0.9 }, TAIL = { duration: 480, dampingRatio: 0.9 }, WHOLE = { duration: 400, dampingRatio: 0.9 };
/** Tells the page about a choice. With `later` it waits until the pill is there, since building a whole page would hold up the slide. `asked` changes after every answer,
 * so the pill can go back when the page did not take the choice. Leaving early does not lose it. */
function useTell(value: number, onChange?: (i: number) => void, later?: boolean) {
  const live = useRef({ value, onChange }); useLayoutEffect(() => { live.current = { value, onChange }; });
  const wait = useRef<{ id: ReturnType<typeof setTimeout>; now: () => void } | null>(null), [asked, ask] = useState(0);
  useEffect(() => () => { const w = wait.current; if (w) { clearTimeout(w.id); w.now(); } }, []);
  const tell = (i: number) => {
    const now = () => { wait.current = null; if (i !== live.current.value) live.current.onChange?.(i); ask((x) => x + 1); };
    if (wait.current) clearTimeout(wait.current.id);
    if (later) wait.current = { id: setTimeout(now, 260), now }; else now();
  };
  return { asked, tell, wait };
}
type SV = SharedValue<number>;
export const HIDDEN = { pointerEvents: 'none', 'aria-hidden': true, accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' } as const;
const SegWord = ({ x, color }: { x: string; color: string }) => <T2 size={15.5} color={color} align="center" lines={1} fit>{x}</T2>;
const SEG: ViewStyle = { flex: 1, minHeight: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 };
/** A few choices side by side. The pill slides from one to the next: its front edge goes first and its back edge follows. It can also be pulled with a finger.
 * The words never move: the pill carries the same words in its own colour, held still, so passing over them uncovers them.
 * `page` is for choices that swap a whole page. */
/** `onSame`: the one that is already chosen was touched. */
export function Seg({ items, value, onChange, onSame, page }: { items: string[]; value: number; onChange?: (i: number) => void; onSame?: () => void; page?: boolean }) {
  const { c } = useTheme(); const { rtl } = useL(); const way = rtl ? -1 : 1, last = items.length - 1;
  const [w, setW] = useState(0); const slot = (w - 8 - 4 * last) / items.length, step = slot + 4;
  const lo = useSharedValue(value), hi = useSharedValue(value), from = useSharedValue(value), near = useSharedValue(value); /* the pill's two edges, counted in choices */
  const goal = useRef(value), freed = useRef(0), { asked, tell, wait } = useTell(value, onChange, page);
  const go = (i: number) => { if (goal.current === i) return; const up = i > goal.current; goal.current = i; hi.set(withSpring(i, up ? LEAD : TAIL)); lo.set(withSpring(i, up ? TAIL : LEAD)); };
  useEffect(() => { if (!wait.current) go(value); }, [value, asked]); /* a page that comes late does not call the pill back from a newer choice */
  /* a page that turns round for the other language does not slide */
  const side = useRef(rtl); useLayoutEffect(() => { if (side.current === rtl) return; side.current = rtl; goal.current = value; lo.set(value); hi.set(value); }, [rtl, value]);
  /* in a browser the end of a pull is also a click */
  const pick = (i: number) => { if (Date.now() - freed.current < 60) return; if (goal.current === i) return onSame?.(); buzz(); go(i); tell(i); };
  const dropped = (i: number) => { goal.current = i; freed.current = Date.now(); tell(i); };
  /* It is pulled by the pill itself, and only where there is room, so a swipe back that starts anywhere else on it still goes back. */
  const at = rtl ? last - value : value, left = 4 + at * step;
  const pull = usePanGesture({
    enabled: w > 0, hitSlop: { left: -left, right: -(w - left - slot) },
    activeOffsetX: [at > 0 ? -8 : -9999, at < last ? 8 : 9999], failOffsetX: [at > 0 ? -9999 : -14, at < last ? 9999 : 14], failOffsetY: [-14, 14],
    onActivate: () => { from.set((lo.get() + hi.get()) / 2); near.set(Math.round(from.get())); },
    onUpdate: (e) => {
      const p = Math.min(last, Math.max(0, from.get() + (way * e.translationX) / step)), up = p > (lo.get() + hi.get()) / 2, i = Math.round(p);
      const first = { duration: 70, dampingRatio: 1 }, then = { duration: 200, dampingRatio: 1 };
      hi.set(withSpring(p, up ? first : then)); lo.set(withSpring(p, up ? then : first));
      if (i !== near.get()) { near.set(i); scheduleOnRN(buzz); }
    },
    onDeactivate: (e) => {
      const p = Math.min(last, Math.max(0, from.get() + (way * e.translationX) / step));
      const i = e.canceled ? value : Math.min(last, Math.max(0, Math.round(p + (way * e.velocityX * 0.12) / step))), up = i > (lo.get() + hi.get()) / 2;
      hi.set(withSpring(i, up ? LEAD : TAIL)); lo.set(withSpring(i, up ? TAIL : LEAD)); scheduleOnRN(dropped, i);
    },
  });
  return (
    <GestureDetector gesture={pull} touchAction="pan-y">
      <View onLayout={(e) => setW(e.nativeEvent.layout.width)} style={{ flexDirection: 'row', padding: 4, gap: 4, borderRadius: 27, backgroundColor: c.card }}>
        {items.map((x, i) => { const on = i === value; return <Pressable key={i} accessibilityRole="button" accessibilityLabel={x} accessibilityState={{ selected: on }} onPress={() => pick(i)} style={[SEG, !w && on ? { backgroundColor: c.ink } : null]}><SegWord x={x} color={!w && on ? c.bg : c.sub} /></Pressable>; })}
        {w ? <SegPill items={items} lo={lo} hi={hi} way={way} slot={slot} w={w} /> : null}
      </View>
    </GestureDetector>
  );
}
/* made once the width is known, so its first frame is already in place */
function SegPill({ items, lo, hi, way, slot, w }: { items: string[]; lo: SV; hi: SV; way: number; slot: number; w: number }) {
  const { c } = useTheme(); const step = slot + 4;
  const pill = useAnimatedStyle(() => ({ width: slot + Math.max(-0.1, hi.get() - lo.get()) * step, transform: [{ translateX: way * lo.get() * step }] }));
  const still = useAnimatedStyle(() => ({ transform: [{ translateX: -way * lo.get() * step }] }));
  return (
    <Moving.View {...HIDDEN} style={[{ position: 'absolute', start: 4, top: 4, bottom: 4, borderRadius: 23, overflow: 'hidden', backgroundColor: c.ink }, pill]}>
      <Moving.View style={[{ position: 'absolute', start: 0, top: 0, bottom: 0, width: w - 8, flexDirection: 'row', gap: 4 }, still]}>{items.map((x, i) => <View key={i} style={SEG}><SegWord x={x} color={c.bg} /></View>)}</Moving.View>
    </Moving.View>
  );
}
type Box = { x: number; y: number; w: number; h: number };
/** One of several chips: in a line, on several lines (`wrap`) or in columns (`cols`). One pill slides to the chip you tap and uncovers its word, like in `Seg`. */
export function OneOf({ items, value, onChange, off, now, wrap, cols, gap = 6, size = 15, h = 46, r = 23, pad = 17, style }: { items: string[]; value: number; onChange: (i: number) => void; off?: (i: number) => boolean; now?: boolean; wrap?: boolean; cols?: number; gap?: number; size?: number; h?: number; r?: number; pad?: number; style?: StyleProp<ViewStyle> }) {
  const { c } = useTheme(); const { asked, tell, wait } = useTell(value, onChange, !now);
  const [aim, setAim] = useState(value); useEffect(() => { if (!wait.current) setAim(value); }, [value, asked]);
  const got = useRef<Box[]>([]), [boxes, setBoxes] = useState<Box[]>([]), edge = cols ? gap / 2 : 0;
  const measured = (i: number, l: { x: number; y: number; width: number; height: number }) => {
    const b = { x: l.x + edge, y: l.y, w: l.width - edge * 2, h: l.height }, o = got.current[i];
    if (o && o.x === b.x && o.y === b.y && o.w === b.w && o.h === b.h) return;
    got.current[i] = b; if (items.every((_, k) => got.current[k])) setBoxes(got.current.slice(0, items.length));
  };
  const ready = boxes.length === items.length && !!boxes[aim], room = useRoom(), word = cols ? Math.min(size, room / cols / 5.5) : size; /* a browser only tells about a new size, not a new place, so there the chips are made again when the window changes */
  return (
    <View style={[{ flexDirection: 'row', flexWrap: wrap || cols ? 'wrap' : 'nowrap', rowGap: gap, columnGap: cols ? 0 : gap }, style]}>
      {items.map((x, i) => { const on = i === aim, own = on && !ready, no = !!off?.(i); /* one that can't be picked now stays in its place and fades, so nothing moves */ return (
        <Moving.View key={Platform.OS === 'web' ? `${i} ${room}` : i} onLayout={(e) => measured(i, e.nativeEvent.layout)} style={[cols ? { width: `${100 / cols}%`, paddingHorizontal: edge } : null, off ? { opacity: no ? 0.32 : 1, transitionProperty: 'opacity', transitionDuration: 220 } : null]}>
          <Pressable accessibilityRole="button" accessibilityLabel={x} disabled={no} accessibilityState={{ selected: on, disabled: no }} onPress={() => { if (!on) { buzz(); setAim(i); tell(i); } }} style={{ minHeight: h, borderRadius: r, paddingHorizontal: cols ? 4 : pad, alignItems: 'center', justifyContent: 'center', backgroundColor: own ? c.ink : c.card }}><T2 size={word} color={own ? c.bg : c.ink} align="center" lines={1}>{x}</T2></Pressable>
        </Moving.View>
      ); })}
      {ready ? <View pointerEvents="none" style={[StyleSheet.absoluteFill, { direction: 'ltr' }]}><OnePill items={items} boxes={boxes} aim={aim} r={r} size={word} /></View> : null}
    </View>
  );
}
function OnePill({ items, boxes, aim, r, size }: { items: string[]; boxes: Box[]; aim: number; r: number; size: number }) {
  const { c } = useTheme(); const { rtl } = useL(); const b = boxes[aim], was = useRef({ aim, boxes });
  const x0 = useSharedValue(b.x), x1 = useSharedValue(b.x + b.w), y0 = useSharedValue(b.y), y1 = useSharedValue(b.y + b.h);
  useEffect(() => {
    const p = was.current, o = p.boxes[p.aim]; if (p.aim === aim && p.boxes === boxes) return; was.current = { aim, boxes };
    /* the chips themselves moved: go along, without a slide */
    if (p.aim === aim) { x0.set(b.x); x1.set(b.x + b.w); y0.set(b.y); y1.set(b.y + b.h); return; }
    const dx = b.x - (o?.x ?? b.x), dy = b.y - (o?.y ?? b.y), slant = Math.abs(dx) > 1 && Math.abs(dy) > 1, front = slant ? WHOLE : LEAD, back = slant ? WHOLE : TAIL;
    x0.set(withSpring(b.x, dx > 0 ? back : front)); x1.set(withSpring(b.x + b.w, dx > 0 ? front : back));
    y0.set(withSpring(b.y, dy > 0 ? back : front)); y1.set(withSpring(b.y + b.h, dy > 0 ? front : back));
  }, [aim, boxes]);
  const pill = useAnimatedStyle(() => ({ width: Math.max(0, x1.get() - x0.get()), height: Math.max(0, y1.get() - y0.get()), transform: [{ translateX: x0.get() }, { translateY: y0.get() }] }));
  const still = useAnimatedStyle(() => ({ transform: [{ translateX: -x0.get() }, { translateY: -y0.get() }] }));
  return (
    <Moving.View {...HIDDEN} style={[{ position: 'absolute', left: 0, top: 0, borderRadius: r, overflow: 'hidden', backgroundColor: c.ink, direction: 'ltr' }, pill]}>
      <Moving.View style={[{ position: 'absolute', left: 0, top: 0 }, still]}>{boxes.map((q, i) => <View key={i} style={{ position: 'absolute', left: q.x, top: q.y, width: q.w, height: q.h, alignItems: 'center', justifyContent: 'center', direction: rtl ? 'rtl' : 'ltr' }}><T2 size={size} color={c.bg} align="center" lines={1}>{items[i]}</T2></View>)}</Moving.View>
    </Moving.View>
  );
}
export function Switch({ on }: { on: boolean }) {
  const { c } = useTheme(); const { rtl } = useL(); const a = useRef(new Animated.Value(on ? 1 : 0)).current;
  useEffect(() => { Animated.spring(a, { toValue: on ? 1 : 0, damping: 18, stiffness: 420, mass: 0.7, useNativeDriver: true }).start(); }, [on]);
  return <View style={{ width: 58, height: 34, borderRadius: 17, backgroundColor: on ? GREEN : c.dot, justifyContent: 'center' }}><Animated.View style={{ width: 26, height: 26, borderRadius: 13, marginStart: 4, backgroundColor: '#FFFFFF', transform: [{ translateX: a.interpolate({ inputRange: [0, 1], outputRange: [0, rtl ? -24 : 24] }) }] }} /></View>;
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
export function Stepper({ v, set, min, max, label }: { v: number; set: (n: number) => void; min: number; max: number; label: string }) {
  const { tr } = useL(); const to = (x: number) => set(Math.min(max, Math.max(min, x)));
  return <Row gap={8}><Round glass icon="minus" off={v <= min} label={`${label}, ${tr('fewer', 'أقل')}`} onPress={() => to(v - 1)} /><Wheel v={v} min={min} max={max} label={label} to={to} /><Round glass icon="plus" solid off={v >= max} label={`${label}, ${tr('more', 'أكثر')}`} onPress={() => to(v + 1)} /></Row>;
}
/** The numbers stand on a wheel, one under the other, and it turns to the one that counts. `at` turns it from outside. */
export function Wheel({ v, min, max, size = 32, wide, at, label, to }: { v: number; min: number; max: number; size?: number; wide?: number; at?: SV; label?: string; to?: (n: number) => void }) {
  const { n } = useL(); const k = Math.min(1.5, Math.max(1, useWindowDimensions().fontScale)), h = Math.round(size * 1.44 * k); /* taller for larger text */
  const own = useSharedValue(v), pos = at ?? own; useEffect(() => { if (!at) own.set(withSpring(v, { duration: 420, dampingRatio: 0.82 })); }, [v]);
  const turn = useAnimatedStyle(() => ({ transform: [{ translateY: (min - pos.get()) * h }] }));
  return (
    <View accessible accessibilityRole={to ? 'adjustable' : 'text'} accessibilityLabel={label ?? n(v)} accessibilityValue={to ? { min, max, now: v, text: n(v) } : undefined} accessibilityActions={to ? [{ name: 'increment' }, { name: 'decrement' }] : undefined} onAccessibilityAction={to ? (e) => to(v + (e.nativeEvent.actionName === 'increment' ? 1 : -1)) : undefined} accessibilityLiveRegion={at ? 'none' : 'polite'} style={{ width: wide ? wide * k : h, height: h, overflow: 'hidden' }}>
      <Moving.View style={turn}>{Array.from({ length: max - min + 1 }, (_, i) => <View key={i} style={{ height: h, justifyContent: 'center' }}><Num size={size} align="center" cap={k}>{n(min + i)}</Num></View>)}</Moving.View>
    </View>
  );
}

/* ---------------- words that change ---------------- */
type Turned = { n: number; id: any; node: ReactNode };
/** Something that changes in place: a line, or several lines that go one after the other. The old ones roll up and out, the new ones follow from below, and nothing fades.
 * What leaves keeps its own layout, so it stays where it was even if the new lines are longer or shorter. `wait` holds the new ones back until the old ones are away, for when they would not cover each other.
 * `mid` centres them in the room they are given, `spill` lets a leaving word be wider than the new one. */
export function Swap({ id, children, gap = 0, wait = 0, mid, spill = 0, style }: VP & { id: any; gap?: number; wait?: number; mid?: boolean; spill?: number }) {
  const [list, setList] = useState<Turned[]>([{ n: 0, id, node: null }]), now = list[list.length - 1], shown = useRef<ReactNode>(children);
  if (now.id !== id) setList([...list.slice(-5).map((x) => (x === now ? { ...x, node: shown.current } : x)), { n: now.n + 1, id, node: null }]);
  useEffect(() => { shown.current = children; });
  return <View style={style}>{list.map((x) => {
    const out = x !== now, lines = Children.toArray(out ? x.node : children);
    return <View key={x.n} {...(out ? HIDDEN : null)} style={[{ gap }, mid || out ? { position: 'absolute', top: 0, start: -spill, end: -spill } : null, mid ? { bottom: 0, justifyContent: 'center' } : null]}>
      {lines.map((y, i) => <Turning key={i} fresh={x.n > 0} out={out} order={i} wait={wait} gone={i === lines.length - 1 ? () => setList((l) => l.filter((z) => z.n !== x.n)) : undefined}>{y}</Turning>)}</View>;
  })}</View>;
}
function Turning({ fresh, out, order, wait, gone, children }: { fresh: boolean; out: boolean; order: number; wait: number; gone?: () => void; children: ReactNode }) {
  const y = useSharedValue(fresh ? 1 : 0); const belt = { duration: 440, dampingRatio: 0.92 };
  useEffect(() => { if (out) y.set(withDelay(order * (wait ? 30 : 60), withSpring(-1, belt, (done) => { if (done && gone) scheduleOnRN(gone); }))); else if (fresh) y.set(withDelay(wait + order * 60, withSpring(0, belt))); }, [out]);
  const roll = useAnimatedStyle(() => ({ transform: [{ translateY: `${y.get() * 100}%` }] }));
  /* each has a window of its own height */
  return <View style={{ overflow: 'hidden' }}><Moving.View style={roll}>{children}</Moving.View></View>;
}
/** The same for something big, in a window `far` high. All of them stay made, so the next one is ready. */
export function Belt({ on, far, children, style }: VP & { on: boolean; far: number }) {
  const y = useSharedValue(on ? 0 : 1);
  useEffect(() => {
    const belt = { duration: 560, dampingRatio: 0.92 }, now = y.get();
    if (on) y.set(Math.abs(now) < 0.9 ? withSpring(0, belt) : withSequence(withTiming(1, { duration: 0 }), withSpring(0, belt))); /* called back halfway, it turns around */
    else if (now < 0.9) y.set(withSpring(-1, belt));
  }, [on]);
  const roll = useAnimatedStyle(() => ({ transform: [{ translateY: y.get() * far }] }), [far]);
  return <Moving.View pointerEvents="none" style={[style, roll]}>{children}</Moving.View>;
}
/** A button whose words can change: they roll, and the button glides to their width. */
export function Say({ label, onPress, solid, size = 16 }: { label: string; onPress: () => void; solid?: boolean; size?: number }) {
  const { c, dark } = useTheme(); const { glass, hold } = usePageGlass(), w = useSharedValue(0), fg = solid ? c.bg : c.ink, [made, setMade] = useState(false);
  const slim = useRoom() < 312, pad = slim ? 32 : 44, cap = slim ? 1.1 : 1.2; /* two of them fit next to each other, also with larger text */
  const wide = useAnimatedStyle(() => ({ width: w.get() ? w.get() + pad : 'auto' }), [pad]);
  const words = <Swap id={label} spill={120}><T2 size={size} color={fg} align="center" lines={1} cap={cap}>{label}</T2></Swap>, mid: ViewStyle = { flex: 1, borderRadius: 23, alignItems: 'center', justifyContent: 'center', paddingHorizontal: made ? 0 : pad / 2 };
  return (
    <Moving.View {...hold} style={[{ height: 46 }, wide]}>
      {glass ? <GlassView key={dark ? 'dark' : 'light'} glassEffectStyle={solid ? 'regular' : 'clear'} tintColor={solid ? c.ink : undefined} isInteractive colorScheme={dark ? 'dark' : 'light'} style={{ flex: 1, borderRadius: 23 }}><Pressable accessibilityRole="button" accessibilityLabel={label} onPress={() => { buzz(); onPress(); }} style={mid}>{words}</Pressable></GlassView>
        : <Press label={label} onPress={onPress} style={[mid, { backgroundColor: solid ? c.ink : c.btn }, solid ? null : shade(dark)]}>{words}</Press>}
      <View {...HIDDEN} style={{ position: 'absolute', opacity: 0, width: 600, alignItems: 'flex-start' }}><View onLayout={(e) => { const x = Math.ceil(e.nativeEvent.layout.width); setMade(true); if (!w.get()) w.set(x); else w.set(withSpring(x, { duration: 420, dampingRatio: 0.9 })); }}><T2 size={size} lines={1} cap={cap}>{label}</T2></View></View>
    </Moving.View>
  );
}

/* ---------------- characters in use ---------------- */
const Tick = ({ on, end = -1, top = -1 }: { on: boolean; end?: number; top?: number }) => { const { c } = useTheme(); return on ? <Pop from="pop" style={{ position: 'absolute', top, end, width: 24, height: 24, borderRadius: 12, backgroundColor: c.ink, borderWidth: 3, borderColor: c.bg, alignItems: 'center', justifyContent: 'center', boxSizing: 'content-box' } as any}><Icon name="ok" size={14} color={c.bg} w={3.6} /></Pop> : null; };
/** One of a set to choose from. The chosen one is bigger, with a small tick. No colour behind it. */
export function Pick({ k, pack, size = 92, on, label, onPress, face, mood, style, ts = 15, sub, tick = true }: { k: string; /** a few small ones instead, for a choice that stands for several */ pack?: string[]; size?: number; on: boolean; label?: string; onPress: () => void; face?: boolean; mood?: Mood; style?: StyleProp<ViewStyle>; ts?: number; sub?: string; tick?: boolean }) {
  const { c } = useTheme(); const a = useRef(new Animated.Value(on ? 1 : 0.8)).current;
  useEffect(() => { Animated.spring(a, { toValue: on ? 1 : 0.8, damping: 10, stiffness: 320, mass: 0.7, useNativeDriver: true }).start(); }, [on]);
  return (
    <Press label={label ?? k} on={on} onPress={onPress} style={[{ alignItems: 'center', gap: 4 }, style]}>
      <Animated.View style={{ transformOrigin: '50% 88%', transform: [{ scale: a }] }}>{pack ? <View style={{ width: size, height: size, paddingTop: size * 0.12, flexDirection: 'row', flexWrap: 'wrap', alignContent: 'center', justifyContent: 'center' }}>{pack.slice(0, 4).map((x) => <Cro key={x} k={x} size={size * (pack.length > 1 ? 0.44 : 0.9)} still />)}</View> : <Cro k={k} size={size} face={face} mood={mood} still playKey={on} />}{tick ? <Tick on={on} end={pack && pack.length > 1 ? -14 : size < 84 ? 5 : -1} top={pack && pack.length > 1 ? -4 : -1} /> : null}</Animated.View>
      {label ? <T2 size={ts} align="center" color={on ? c.ink : c.sub} style={{ paddingHorizontal: 2 }}>{label}</T2> : null}{sub ? <S size={14} align="center">{sub}</S> : null}
    </Press>
  );
}
/** A wrapping grid with equal columns. */
export const Grid = ({ cols, children, gap = 0, style }: { cols: number; children: ReactNode[]; gap?: number; style?: StyleProp<ViewStyle> }) => <View style={[{ flexDirection: 'row', flexWrap: 'wrap', rowGap: gap }, style]}>{children.map((x, i) => <View key={i} style={{ width: `${100 / cols}%` }}>{x}</View>)}</View>;
/** Sideways strip that bleeds to the screen edges. The room on top keeps a check mark whole and takes no space. */
export const Strip = ({ children, gap = 8, style }: VP) => { const pad = usePad(); return <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={[{ marginHorizontal: -pad, marginTop: -10, flexGrow: 0 }, style]} contentContainerStyle={{ paddingHorizontal: pad, paddingTop: 10, gap, alignItems: 'center' }}>{children}</ScrollView>; };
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
  const { c } = useTheme(); const ins = useSafeAreaInsets(); const { tr } = useL(); const pad = usePad(); const y = useRef(new Animated.Value(500)).current;
  useEffect(() => { Animated.spring(y, { toValue: 0, damping: 27, stiffness: 340, mass: 0.8, useNativeDriver: true }).start(); }, []);
  return (
    <KeyboardAvoidingView behavior={IOS ? 'padding' : 'height'} style={{ flex: 1, justifyContent: 'flex-end' }}>
      <Pressable accessibilityLabel={tr('Close', 'إغلاق')} style={[StyleSheet.absoluteFill, { backgroundColor: c.dim }]} onPress={back} />
      <Animated.View style={{ borderTopLeftRadius: 40, borderTopRightRadius: 40, backgroundColor: c.sheet, paddingHorizontal: pad, paddingTop: 16, paddingBottom: ins.bottom + 26, transform: [{ translateY: y }], borderTopWidth: 1, borderColor: c.edge }}>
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
/** The page's side margin. Only a strip that scrolls sideways goes past it. On a wide screen the page stays a column in the middle. */
export const COLUMN = 520;
export const usePad = () => Math.max(24, Math.round((useWindowDimensions().width - COLUMN) / 2));
/** How much there is between the margins. */
export const useRoom = () => Math.min(useWindowDimensions().width - 48, COLUMN);
/** `n` characters in a row of equal cells: how big they are with some air between them, and how far the row itself goes past the margin (`marginHorizontal`) so that the first and last character stand right on it. A character's body is 78.4% of its size. */
export function useCell(n: number, most: number) {
  const room = useRoom(), size = Math.floor(Math.min(most, (room - (n - 1) * 8) / n / 0.784)), out = n > 1 ? (room / (2 * n) - size * 0.392) / (1 - 1 / n) - 1 : 0;
  return { size, row: { marginHorizontal: -out } };
}
/** A big character at the end of the page with text next to it. The character's own edge stands on the margin, and both give way on a narrow phone. */
export function useAside(text: number, most: number) {
  const room = useRoom(), maxWidth = Math.min(text, room * 0.6), size = Math.round(Math.min(most, (room - maxWidth - 10) / 0.784));
  return { size, end: -size * 0.108, maxWidth };
}
/** Width of the page's stage, for anything drawn on the 342-wide design grid. */
export function useStage(base = 342) { const { width } = useWindowDimensions(); return Math.min(1.25, (Math.min(width, 460) - 48) / base); }
export type { B };
/** A line with an icon, a title and what it does. */
export const LineIcon = (p: { icon: IconName; t: string; sub: string; onPress: () => void }) => <Line h={74} {...p} />;
