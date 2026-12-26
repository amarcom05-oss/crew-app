import { useWindowDimensions, View } from 'react-native';
import { router, Tabs } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Cro, Press, Round, T2 } from '@/kit';
import { IconName } from '@/icons';
import { useL } from '@/store';
import { useTheme } from '@/theme';

const TABS: { name: string; icon: IconName; en: string; ar: string }[] = [
  { name: 'home', icon: 'home', en: 'Home', ar: 'الرئيسية' }, { name: 'feed', icon: 'feed', en: 'Feed', ar: 'المجتمع' }, { name: 'find', icon: 'find', en: 'Find', ar: 'اكتشف' }, { name: 'profile', icon: 'me', en: 'Profile', ar: 'حسابي' },
];
/** Plain round buttons, the open one shows its name. The + is a character. */
function TabBar({ state }: any) {
  const { c } = useTheme(); const { tr } = useL(); const ins = useSafeAreaInsets(); const { width } = useWindowDimensions(); const small = width < 385, d = small ? 46 : 52; const active = state.routes[state.index]?.name;
  return (
    <View pointerEvents="box-none" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingTop: 34, paddingHorizontal: 20, paddingBottom: ins.bottom + 16 }}>
      <LinearGradient pointerEvents="none" colors={[c.bg + '00', c.bg, c.bg]} locations={[0, 0.5, 1]} style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }} />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: small ? 5 : 7 }}>
        {TABS.map((t) => (active === t.name
          ? <View key={t.name} accessibilityRole="tab" accessibilityState={{ selected: true }} style={{ height: d, borderRadius: d / 2, paddingHorizontal: small ? 15 : 20, justifyContent: 'center', backgroundColor: c.ink }}><T2 size={small ? 15 : 16} align="center" color={c.bg} lines={1}>{tr(t.en, t.ar)}</T2></View>
          // expo-router no longer passes `navigation` to a custom tab bar, so switch tabs with the router.
          : <Round key={t.name} icon={t.icon} size={d} label={tr(t.en, t.ar)} onPress={() => router.navigate(`/${t.name}` as any)} />))}
        <View style={{ flex: 1 }} />
        <Press label={tr('What do you want to do?', 'وش تبي تسوي؟')} onPress={() => router.push('/action' as any)} style={{ marginEnd: -4 }}><Cro k="add" size={small ? 62 : 70} still /></Press>
      </View>
    </View>
  );
}
export default function TabsLayout() {
  return <Tabs screenOptions={{ headerShown: false, animation: 'fade' }} tabBar={(p) => <TabBar {...p} />}>{TABS.map((t) => <Tabs.Screen key={t.name} name={t.name} />)}</Tabs>;
}
