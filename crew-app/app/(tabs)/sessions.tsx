import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { C } from '@/theme/tokens';
import { SPORTS } from '@/theme/sports';
import { Screen } from '@/components/Screen';
import { Icon } from '@/components/Icon';
import { AvatarStack, Bar, Segmented, SportTile, T } from '@/components/ui';
import { personById, useApp } from '@/store/useApp';
import { useT } from '@/i18n';

export default function Sessions() {
  const { t } = useT();
  const { sessions, people, blocked } = useApp();
  const [tab, setTab] = useState<'For you' | 'Joined' | 'Hosting'>('For you');
  const list = sessions.filter((s) => !blocked.includes(s.hostId)).filter((s) =>
    tab === 'Joined' ? s.memberIds.includes('me') && s.hostId !== 'me' : tab === 'Hosting' ? s.hostId === 'me' : !s.memberIds.includes('me'));

  return (
    <Screen tabs style={{ paddingHorizontal: 16 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 4 }}>
        <T v="h1">{t('Sessions')}</T>
        <Pressable accessibilityRole="button" accessibilityLabel={t('New session')} onPress={() => router.push('/create')}
          style={{ height: 44, borderRadius: 999, backgroundColor: C.ink, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 16 }}>
          <Icon name="plus" color={C.lime} size={18} width={2.6} /><T v="label" color={C.white}>{t('New')}</T>
        </Pressable>
      </View>
      <View style={{ marginTop: 16 }}><Segmented options={['For you', 'Joined', 'Hosting'] as const} value={tab} onChange={setTab} /></View>

      <View style={{ gap: 12, marginTop: 16 }}>
        {list.length === 0 ? (
          <View style={{ backgroundColor: C.white, borderRadius: 28, padding: 24, alignItems: 'center', gap: 8 }}>
            <T v="h3" style={{ textAlign: 'center' }}>{t('Nothing here yet')}</T>
            <T v="small" color={C.mute} style={{ textAlign: 'center' }}>{tab === 'Hosting' ? t('Start a session and your crew gets a Yalla.') : t('Join a session from Crews or For you.')}</T>
          </View>
        ) : list.map((s) => {
          const members = s.memberIds.map((id) => personById(people, id));
          return (
            <Pressable key={s.id} accessibilityRole="button" accessibilityLabel={`${t(s.title)}, ${t(s.day)} ${t(s.time)}`} onPress={() => router.push(`/session/${s.id}`)}
              style={({ pressed }) => ({ backgroundColor: C.white, borderRadius: 30, padding: 10, flexDirection: 'row', gap: 14, transform: [{ scale: pressed ? 0.98 : 1 }] })}>
              <SportTile sport={s.sport} radius={22} style={{ width: 92, height: 112, padding: 10, justifyContent: 'flex-end' }}>
                <T v="tiny" color={s.sport === 'tennis' ? C.ink : C.white}>{t(SPORTS[s.sport].label)}</T>
              </SportTile>
              <View style={{ flex: 1, paddingVertical: 6, paddingHorizontal: 4, justifyContent: 'space-between' }}>
                <View>
                  <T v="h3">{t(s.title)}</T>
                  <T v="small" color={C.mute}>{t(s.day)} · {t(s.time)} · {t(s.level)}</T>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <AvatarStack people={members.map((m) => ({ initials: m.initials, color: m.color, fg: m.fg, name: m.name }))} size={28} />
                  <T v="tiny" color={C.mute}>{t('{n} left', { n: s.spots - s.memberIds.length })}</T>
                </View>
                <Bar value={s.memberIds.length / s.spots} height={6} />
              </View>
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}
