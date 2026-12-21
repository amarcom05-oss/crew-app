import { View } from 'react-native';
import { Tabs, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useL } from '@/store';
import { useTheme } from '@/theme';
import { Dots, Icon, IconName } from '@/icons';
import { Press, T } from '@/ui';
import { OrbitLights } from '@/look';
import { PAL } from '@/theme';

const TABS: { name: string; icon: IconName; en: string; ar: string }[] = [
  { name: 'home', icon: 'home', en: 'Home', ar: 'الرئيسية' },
  { name: 'feed', icon: 'feed', en: 'Feed', ar: 'المجتمع' },
  { name: 'find', icon: 'search', en: 'Find', ar: 'اكتشف' },
  { name: 'profile', icon: 'me', en: 'Profile', ar: 'حسابي' },
];

/** Uber-style bar: black pill, white active tab with its name, separate create circle. */
function TabBar({ state }: any) {
  const { c } = useTheme();
  const { tr } = useL();
  const ins = useSafeAreaInsets();
  const active = state.routes[state.index]?.name;
  return (
    <View pointerEvents="box-none" style={{ position: 'absolute', left: 0, right: 0, bottom: ins.bottom + 14, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 12 }}>
      <View style={{ padding: 6, borderRadius: 999, backgroundColor: c.btn, flexDirection: 'row', alignItems: 'center', gap: 4 }}>
        {TABS.map((t) => {
          const on = active === t.name;
          const label = tr(t.en, t.ar);
          return on ? (
            <View key={t.name} accessibilityRole="tab" accessibilityState={{ selected: true }} style={{ paddingVertical: 10, paddingHorizontal: 18, borderRadius: 999, backgroundColor: '#FFFFFF' }}>
              <T size={15} w={600} color="#141414" align="center" lines={1}>{label}</T>
            </View>
          ) : (
            // expo-router 58 no longer passes `navigation` to a custom tab bar, so switch tabs with the router.
            <Press key={t.name} label={label} onPress={() => router.navigate(`/${t.name}` as any)} style={{ width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name={t.icon} color={c.idle} />
            </Press>
          );
        })}
      </View>
      {/* only the create button glows: two soft colours circling inside it */}
      <Press label={tr('Create', 'إنشاء')} onPress={() => router.push('/action')} style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: c.btn, alignItems: 'center', justifyContent: 'center', overflow: 'hidden', shadowColor: PAL.lilac, shadowOpacity: 0.45, shadowRadius: 12, shadowOffset: { width: 0, height: 4 } }}>
        <OrbitLights g1={PAL.aqua} g2={PAL.lilac} size={56} />
        <Dots />
      </Press>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, animation: 'fade' }} tabBar={(p) => <TabBar {...p} />}>
      {TABS.map((t) => <Tabs.Screen key={t.name} name={t.name} />)}
    </Tabs>
  );
}
