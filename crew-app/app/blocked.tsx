import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { C } from '@/theme/tokens';
import { Screen } from '@/components/Screen';
import { Avatar, IconButton, T } from '@/components/ui';
import { personById, useApp } from '@/store/useApp';
import { useT } from '@/i18n';

export default function Blocked() {
  const { t } = useT();
  const { blocked, people, unblock } = useApp();
  return (
    <Screen style={{ paddingHorizontal: 16 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <IconButton name="back" label={t('Back')} onPress={() => router.back()} />
        <T v="h2">{t('Blocked members')}</T>
      </View>
      <T v="body" color={C.mute} style={{ marginTop: 14, paddingHorizontal: 4 }}>{t('Blocked members cannot see you, your sessions or your messages.')}</T>
      <View style={{ marginTop: 16, backgroundColor: C.white, borderRadius: 30, overflow: 'hidden' }}>
        {blocked.length === 0 ? (
          <T v="body" color={C.mute} style={{ padding: 24, textAlign: 'center' }}>{t('No one is blocked.')}</T>
        ) : blocked.map((id, i) => {
          const p = personById(people, id);
          return (
            <View key={id} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderTopWidth: i ? 1 : 0, borderColor: C.bg }}>
              <Avatar initials={p.initials} name={p.name} bg={p.color} fg={p.fg} size={44} />
              <T v="label" style={{ flex: 1, fontSize: 16 }}>{t(p.name)}</T>
              <Pressable accessibilityRole="button" onPress={() => unblock(id)} style={{ height: 40, paddingHorizontal: 16, borderRadius: 999, borderWidth: 1.5, borderColor: C.line2, justifyContent: 'center' }}>
                <T v="label">{t('Unblock')}</T>
              </Pressable>
            </View>
          );
        })}
      </View>
    </Screen>
  );
}
