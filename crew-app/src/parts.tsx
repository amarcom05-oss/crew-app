import { Children, ReactNode, useId } from 'react';
import { Platform, ScrollView, StyleProp, StyleSheet, useWindowDimensions, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Defs, Path, RadialGradient, Stop } from 'react-native-svg';
import { BODY } from './croBody';
import { Mood } from './cro';
import { Icon, IconName } from './icons';
import { Cro, Fill, Glow, Press, Pulse, Row, S, T, T2, TextBtn, usePad, useRoom } from './kit';
import { useL } from './store';
import { LIGHT, useTheme } from './theme';

/* What a page is made of: a row of bright highlights on top, then parts that each have a name, with what belongs together on one grey panel. */

const INK = '#0E0E11', GAP = 12;

/** A part of a page: its name, a line about it if it needs one, and the way to all of it. */
export function Part({ t, sub, all, onAll, gap = 12, children, style }: { t: string; sub?: string; all?: string; onAll?: () => void; gap?: number; children?: ReactNode; style?: StyleProp<ViewStyle> }) {
  const { tr } = useL();
  return (
    <View style={[{ gap }, style]}>
      <View><Row between><Fill><View accessibilityRole="header"><T2 size={25}>{t}</T2></View></Fill>{onAll ? <TextBtn sub label={all ?? tr('See all', 'شف الكل')} onPress={onAll} style={{ marginVertical: -6 }} /> : null}</Row>{sub ? <T sub>{sub}</T> : null}</View>
      {children}
    </View>
  );
}

/** The panel that holds things of one kind. */
export function Pane({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const { c } = useTheme(); const tight = useRoom() < 300;
  return <View style={[{ borderRadius: 34, backgroundColor: c.pane, paddingHorizontal: tight ? 12 : 16, paddingVertical: 12 }, style]}>{children}</View>;
}

/** The highlights: bright cards that go past the edge of the screen, so it is clear that there are more. They are all as high as the highest. */
export function Brights({ children }: { children: ReactNode }) {
  const pad = usePad(), { width } = useWindowDimensions(), { rtl } = useL(), w = useBright(), n = Children.toArray(children).length;
  /* it comes to rest with a card on the margin. iPhone counts from the side the row starts on, so Arabic needs nothing of its own */
  const far = Math.max(0, pad * 2 + n * w + (n - 1) * GAP - width), stops = [...new Set(Array.from({ length: n }, (_, i) => Math.min(far, i * (w + GAP))))];
  return <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" decelerationRate="fast" snapToOffsets={Platform.OS === 'ios' || (Platform.OS !== 'web' && !rtl) ? stops : undefined} style={{ marginHorizontal: -pad, flexGrow: 0 }} contentContainerStyle={{ paddingHorizontal: pad, gap: GAP, alignItems: 'stretch' }}>{children}</ScrollView>;
}
/** How wide a highlight is: the next one always shows. */
export const useBright = () => Math.min(300, useRoom() - 40);

/** What a highlight is about, in a word. `now` is for what is going on this minute. */
const About = ({ t, now }: { t: string; now?: boolean }) => <View style={{ alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 7, minHeight: 30, borderRadius: 15, paddingHorizontal: 12, backgroundColor: 'rgba(255,255,255,0.62)' }}>{now ? <Pulse to={1.35}><View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#E0301E' }} /></Pulse> : null}<T2 size={14} color={INK} lines={1}>{t}</T2></View>;

/** One highlight, in the light of its sport (`light`, if the character on it is someone with a light of their own). The whole card is the button, and `act` says what it does. Without `onPress` it holds buttons of its own. */
export function Bright({ k, light = k, face, mood, about, now, t, sub, act, onPress, children }: { k: string; light?: string; face?: boolean; mood?: Mood; about: string; now?: boolean; t?: string; sub?: string; act?: string; onPress?: () => void; children?: ReactNode }) {
  const { tr, rtl } = useL(); const w = useBright(), size = Math.round(Math.min(116, w * 0.4)), [one, two] = LIGHT[light] ?? LIGHT.gym;
  const box: ViewStyle = { width: w, minHeight: 200, borderRadius: 36, overflow: 'hidden' }, inside = <>
    {/* the character stands on the second light, so the first one shows inside it */}<LinearGradient colors={[one, two]} start={{ x: rtl ? 1 : 0, y: 0 }} end={{ x: rtl ? 0 : 1, y: 1 }} style={StyleSheet.absoluteFill} />
    <View style={{ flex: 1, padding: 16, gap: 8, justifyContent: 'space-between' }}>
      <About t={about} now={now} />
      {children ?? <>
        <View style={{ maxWidth: w - 32 - size * 0.9, gap: 1 }}><T2 size={w < 260 ? 21 : 24} color={INK} lh={1.24}>{t}</T2>{sub ? <T size={w < 260 ? 15 : 15.5} color={INK}>{sub}</T> : null}</View>
        {act ? <View style={{ alignSelf: 'flex-start', minHeight: 40, borderRadius: 20, paddingHorizontal: 18, justifyContent: 'center', backgroundColor: INK }}><T2 size={15} color="#FFFFFF" lines={1}>{act}</T2></View> : null}
        <View pointerEvents="none" style={{ position: 'absolute', end: 8, bottom: 8 }}><Cro k={k} face={face} mood={mood} size={size} still /></View>
      </>}
    </View>
  </>;
  return onPress ? <Press label={[about, t, sub, act].filter(Boolean).join(tr(', ', '، ')).replace(/\u00a0/g, ' ')} onPress={onPress} style={box}>{inside}</Press> : <View style={box}>{inside}</View>;
}

/** An icon on the body of a character: the same two lights inside it and under it. */
export function Sign({ icon, k = 'add', size = 54 }: { icon: IconName; k?: string; size?: number }) {
  const { c } = useTheme(); const [one, two] = LIGHT[k], id = 's' + useId().replace(/[^a-zA-Z0-9]/g, ''), light = (n: number, x: number, y: number, r: number, color: string, o: number) => <RadialGradient id={id + n} gradientUnits="userSpaceOnUse" cx={x} cy={y} rx={r} ry={r}><Stop offset="0" stopColor={color} stopOpacity={o} /><Stop offset="0.45" stopColor={color} stopOpacity={o * 0.45} /><Stop offset="1" stopColor={color} stopOpacity={0} /></RadialGradient>;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View pointerEvents="none" style={{ position: 'absolute', bottom: -size * 0.16, left: 0, right: 0, height: size * 0.46, flexDirection: 'row', justifyContent: 'center', direction: 'ltr' }}><Glow color={one} w={size * 0.66} h={size * 0.46} /><View style={{ marginLeft: -size * 0.26 }}><Glow color={two} w={size * 0.66} h={size * 0.46} /></View></View>
      <Svg width={size * 1.16} height={size * 1.16} viewBox="0 0 120 120" style={{ position: 'absolute' }}><Defs>{light(1, 42, 111, 59, one, 0.97)}{light(2, 86, 114, 54, two, 0.92)}</Defs><Path d={BODY} fill={c.ink} /><Path d={BODY} fill={`url(#${id}1)`} /><Path d={BODY} fill={`url(#${id}2)`} /></Svg>
      <View><Icon name={icon} size={size * 0.48} color={c.bg} w={2.4} /></View>
    </View>
  );
}

/** One way into the rest of the app: a sign and its name, four in a row. `sub` is read out loud. */
export function Door({ icon, k, t, sub, onPress }: { icon: IconName; k: string; t: string; sub: string; onPress: () => void }) {
  const { c } = useTheme(); const { tr } = useL(); const tight = useRoom() < 300;
  return (
    <Press label={`${t}${tr(', ', '، ')}${sub}`} onPress={onPress} style={{ flex: 1, minHeight: 100, borderRadius: 28, backgroundColor: c.pane, paddingHorizontal: 4, paddingTop: 12, paddingBottom: 9, alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
      <Sign icon={icon} k={k} size={tight ? 38 : 44} />
      <T2 size={tight ? 14 : 16} align="center" lines={1}>{t}</T2>
    </Press>
  );
}
