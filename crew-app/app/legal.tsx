import { View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { C } from '@/theme/tokens';
import { Screen } from '@/components/Screen';
import { IconButton, T } from '@/components/ui';
import { LEGAL } from '@/content/legal';
import { useT } from '@/i18n';

export default function Legal() {
  const { doc } = useLocalSearchParams<{ doc?: string }>();
  const { t, lang } = useT();
  const d = LEGAL[doc === 'terms' ? 'terms' : 'privacy'][lang];
  return (
    <Screen bg={C.white} style={{ paddingHorizontal: 20 }}>
      <IconButton name="back" label={t('Back')} bg={C.bg} onPress={() => router.back()} />
      <T v="h1" style={{ marginTop: 18 }}>{d.title}</T>
      <T v="small" color={C.mute} style={{ marginTop: 4 }}>{d.updated}</T>
      <View style={{ gap: 18, marginTop: 20 }}>
        {d.sections.map((s) => (
          <View key={s.h} style={{ gap: 4 }}>
            <T v="h3">{s.h}</T>
            <T v="body" color="#3A3B42">{s.p}</T>
          </View>
        ))}
      </View>
    </Screen>
  );
}
