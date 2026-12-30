import { useEffect, useRef } from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';
import { router, Tabs } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { GlassContainer, GlassView } from 'expo-glass-effect';
import Moving, { SharedValue, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { buzz, Cro, GLASS, Press, shade, T2, usePad } from '@/kit';
import { Icon, IconName } from '@/icons';
import { useL } from '@/store';
import { useTheme } from '@/theme';

const TABS: { name: string; icon: IconName; en: string; ar: string }[] = [
  { name: 'home', icon: 'home', en: 'Home', ar: 'الرئيسية' }, { name: 'feed', icon: 'feed', en: 'Feed', ar: 'المجتمع' }, { name: 'find', icon: 'find', en: 'Find', ar: 'اكتشف' }, { name: 'profile', icon: 'me', en: 'Profile', ar: 'حسابي' },
];
/* On iPhones with Liquid Glass every button is a drop of the system's own glass, and drops that come close run together. Elsewhere they are plain. */
const Drop = Moving.createAnimatedComponent(GLASS ? GlassView : View) as typeof Moving.View;
const SLIDE = { duration: 440, dampingRatio: 0.8 };
type SV = SharedValue<number>;

/** One round button. It makes room as the white pill comes, and the pill covers it. */
function Tab({ t, i, d, gap, pos, wide, on }: { t: (typeof TABS)[number]; i: number; d: number; gap: number; pos: SV; wide: SV; on: boolean }) {
  const { c, dark } = useTheme(); const { tr, rtl } = useL(); const way = rtl ? -1 : 1;
  const place = useAnimatedStyle(() => ({ transform: [{ translateX: way * (i * (d + gap) + (wide.get() - d) * Math.min(1, Math.max(0, i - pos.get()))) }, { scale: 0.7 + 0.3 * Math.min(1, Math.abs(i - pos.get()) * 1.6) }] }));
  return (
    <Drop {...(GLASS ? { glassEffectStyle: 'clear', isInteractive: true, colorScheme: dark ? 'dark' : 'light' } : null)} style={[{ position: 'absolute', start: 0, top: 14, width: d, height: d, borderRadius: d / 2 }, GLASS ? null : [{ backgroundColor: c.btn }, shade(dark)], place]}>
      {/* expo-router no longer passes `navigation` to a custom tab bar, so switch tabs with the router. */}
      <Pressable accessibilityRole="tab" accessibilityLabel={tr(t.en, t.ar)} accessibilityState={{ selected: on }} onPress={() => { if (on) return; buzz(); router.navigate(`/${t.name}` as any); }} style={{ width: d, height: d, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={t.icon} size={d * 0.45} color={c.ink} w={2.6} />
      </Pressable>
    </Drop>
  );
}
/** A name stays where it is on the bar and never fades. The pill moves over it, and the window it is seen through moves with the pill's edge:
 * the pill uncovers it on the way in and covers it on the way out. */
function Name({ t, i, step, side, pos, small, onWide }: { t: (typeof TABS)[number]; i: number; step: number; side: number; pos: SV; small: boolean; onWide: (w: number) => void }) {
  const { c } = useTheme(); const { tr, rtl } = useL(); const way = rtl ? -1 : 1;
  const room = 6, wide = useSharedValue(200); /* the window, a little wider than the word */
  const off = (p: number) => { 'worklet'; return wide.get() * Math.min(1, Math.max(-1, p - i)); };
  const window = useAnimatedStyle(() => ({ transform: [{ translateX: way * ((i - pos.get()) * step + off(pos.get())) }] }));
  const word = useAnimatedStyle(() => ({ transform: [{ translateX: -way * off(pos.get()) }] }));
  return (
    <Moving.View style={[{ position: 'absolute', start: side - room, width: 180, top: 0, bottom: 0, alignItems: 'flex-start' }, window]}>
      <View onLayout={(e) => { const w = e.nativeEvent.layout.width; wide.set(w); onWide(w - room * 2); }} style={{ height: '100%', paddingHorizontal: room, justifyContent: 'center', overflow: 'hidden' }}>
        <Moving.View style={word}><T2 size={small ? 15 : 16} align="center" color={c.bg} lines={1} cap={1.15}>{tr(t.en, t.ar)}</T2></Moving.View>
      </View>
    </Moving.View>
  );
}
/** Round buttons and one white pill that says where you are. The pill slides to the button you tap, leaves a button behind and takes in the next. The + is a character. */
function TabBar({ state }: any) {
  const { c, dark } = useTheme(); const { tr, rtl } = useL(); const ins = useSafeAreaInsets(); const { width } = useWindowDimensions(); const small = width < 385, tiny = width < 345, d = tiny ? 44 : small ? 46 : 52, gap = tiny ? 3 : small ? 5 : 7, side = tiny ? 12 : small ? 15 : 20;
  const active = Math.max(0, TABS.findIndex((t) => t.name === state.routes[state.index]?.name)), way = rtl ? -1 : 1;
  const pos = useSharedValue(active), wide = useSharedValue(d * 2), size = useRef<number[]>([]);
  useEffect(() => { pos.set(withSpring(active, SLIDE)); if (size.current[active]) wide.set(withSpring(size.current[active], SLIDE)); }, [active]);
  /* the names tell their own width, in either language */
  const onWide = (i: number, w: number) => { const now = Math.ceil(w) + side * 2, first = !size.current[i]; if (size.current[i] === now) return; size.current[i] = now; if (i === active) wide.set(first ? now : withSpring(now, SLIDE)); };
  const pill = useAnimatedStyle(() => ({ width: Math.max(d, wide.get()), transform: [{ translateX: way * pos.get() * (d + gap) }] }));
  const Drops = GLASS ? GlassContainer : View;
  return (
    <View pointerEvents="box-none" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingTop: 34, paddingHorizontal: usePad() - 4, paddingBottom: ins.bottom + 16 }}>
      {/* glass needs the page behind it, so there the fade is light */}
      <LinearGradient pointerEvents="none" colors={GLASS ? [c.bg + '00', c.bg + 'C4', c.bg + 'F5'] : [c.bg + '00', c.bg, c.bg]} locations={[0, 0.5, 1]} style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }} />
      <View pointerEvents="box-none" style={{ flexDirection: 'row', alignItems: 'center' }}>
        <View pointerEvents="box-none" style={{ flex: 1, height: d }}>
          {/* made again when the look changes: iOS drops glass that changes while its page is hidden */}
          <Drops key={dark ? 'dark' : 'light'} pointerEvents="box-none" {...(GLASS ? { spacing: Math.max(0, gap - 4) } : null)} style={{ position: 'absolute', left: 0, right: 0, top: -14, bottom: -14 }}>
            {TABS.map((t, i) => <Tab key={t.name} t={t} i={i} d={d} gap={gap} pos={pos} wide={wide} on={i === active} />)}
            <Drop pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" {...(GLASS ? { tintColor: c.ink, colorScheme: dark ? 'dark' : 'light' } : null)} style={[{ position: 'absolute', start: 0, top: 14, height: d, borderRadius: d / 2, overflow: 'hidden' }, GLASS ? null : { backgroundColor: c.ink }, pill]}>
              <View style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, borderRadius: d / 2, overflow: 'hidden' }}>{TABS.map((t, i) => <Name key={t.name} t={t} i={i} step={d + gap} side={side} pos={pos} small={small} onWide={(w) => onWide(i, w)} />)}</View>
            </Drop>
          </Drops>
        </View>
        <Press label={tr('What do you want to do?', 'وش تبي تسوي؟')} onPress={() => router.push('/action' as any)} style={{ marginEnd: -4 }}><Cro k="add" size={tiny ? 54 : small ? 62 : 70} still /></Press>
      </View>
    </View>
  );
}
export default function TabsLayout() {
  return <Tabs screenOptions={{ headerShown: false, animation: 'fade' }} tabBar={(p) => <TabBar {...p} />}>{TABS.map((t) => <Tabs.Screen key={t.name} name={t.name} />)}</Tabs>;
}
