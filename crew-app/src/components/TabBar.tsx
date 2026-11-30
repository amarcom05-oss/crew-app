import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router, usePathname } from 'expo-router';
import { C, shadow } from '@/theme/tokens';
import { Icon, IconName } from './Icon';
import { T } from './ui';
import { useT } from '@/i18n';

const TABS: { name: string; label: string; icon: IconName }[] = [
  { name: 'home', label: 'Home', icon: 'home' },
  { name: 'crews', label: 'Crews', icon: 'crews' },
  { name: 'sessions', label: 'Sessions', icon: 'sessions' },
  { name: 'profile', label: 'Profile', icon: 'profile' },
];

// Uses the router directly so it works the same on phone and web.
export function TabBar(_props: unknown) {
  const inset = useSafeAreaInsets();
  const { t } = useT();
  const path = usePathname();
  const current = TABS.find((t) => path === '/' + t.name || path.startsWith('/' + t.name + '/'))?.name ?? 'home';
  const navigation = { navigate: (name: string) => router.navigate(('/' + name) as any) };
  return (
    <View style={{ position: 'absolute', left: 16, right: 16, bottom: Math.max(inset.bottom, 12) + 6 }}>
      <View style={[{ height: 72, borderRadius: 30, backgroundColor: C.white, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' }, shadow.soft]}>
        {TABS.slice(0, 2).map((tab) => <Tab key={tab.name} t={{ ...tab, label: t(tab.label) }} on={current === tab.name} go={() => navigation.navigate(tab.name)} />)}
        <Pressable accessibilityRole="button" accessibilityLabel={t('New session')} onPress={() => router.push('/create')}
          style={({ pressed }) => [{ width: 58, height: 58, borderRadius: 22, backgroundColor: C.blue, alignItems: 'center', justifyContent: 'center', marginTop: -28, transform: [{ scale: pressed ? 0.94 : 1 }] }, shadow.strong]}>
          <Icon name="plus" color={C.white} size={24} width={2.6} />
        </Pressable>
        {TABS.slice(2).map((tab) => <Tab key={tab.name} t={{ ...tab, label: t(tab.label) }} on={current === tab.name} go={() => navigation.navigate(tab.name)} />)}
      </View>
    </View>
  );
}

function Tab({ t, on, go }: { t: { label: string; icon: IconName }; on: boolean; go: () => void }) {
  const c = on ? C.blue : C.mute;
  return (
    <Pressable accessibilityRole="tab" accessibilityState={{ selected: on }} accessibilityLabel={t.label} onPress={go} style={{ alignItems: 'center', gap: 4, width: 60 }}>
      <Icon name={t.icon} color={c} size={22} />
      <T v="tiny" color={c} style={{ fontFamily: on ? 'InterTight_700Bold' : 'InterTight_500Medium', textAlign: 'center' }}>{t.label}</T>
    </Pressable>
  );
}
