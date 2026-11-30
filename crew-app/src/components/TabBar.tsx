import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router, usePathname } from 'expo-router';
import { C } from '@/theme/tokens';
import { Icon, IconName } from './Icon';
import { T } from './ui';
import { useT } from '@/i18n';

const TABS: { name: string; label: string; icon: IconName }[] = [
  { name: 'home', label: 'Tonight', icon: 'home' },
  { name: 'crews', label: 'Match', icon: 'grid' },
  { name: 'sessions', label: 'Activity', icon: 'pulse' },
  { name: 'profile', label: 'Profile', icon: 'user' },
];

// Motion kit tab bar: a white pill; the open tab grows into a black pill with its name.
export function TabBar(_props: unknown) {
  const inset = useSafeAreaInsets();
  const { t } = useT();
  const path = usePathname();
  const current = TABS.find((x) => path === '/' + x.name || path.startsWith('/' + x.name + '/'))?.name ?? 'home';
  return (
    <View style={{ position: 'absolute', left: 16, right: 16, bottom: Math.max(inset.bottom, 12) + 4 }}>
      <View style={{ height: 76, borderRadius: 38, backgroundColor: 'rgba(255,255,255,0.92)', borderWidth: 1.5, borderColor: '#FFFFFF', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8,
        shadowColor: '#0A1E60', shadowOpacity: 0.1, shadowRadius: 20, shadowOffset: { width: 0, height: 10 }, elevation: 8 }}>
        {TABS.map((tab) => {
          const on = current === tab.name;
          return (
            <Pressable key={tab.name} accessibilityRole="tab" accessibilityState={{ selected: on }} accessibilityLabel={t(tab.label)}
              onPress={() => router.navigate(('/' + tab.name) as any)}
              style={({ pressed }) => ({ height: 60, borderRadius: 30, backgroundColor: on ? C.ink : 'transparent', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
                paddingHorizontal: on ? 22 : 0, width: on ? undefined : 60, transform: [{ scale: pressed ? 0.95 : 1 }] })}>
              <Icon name={tab.icon} color={on ? C.white : C.ink} size={22} />
              {on ? <T v="label" color={C.white} style={{ fontSize: 16 }}>{t(tab.label)}</T> : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
