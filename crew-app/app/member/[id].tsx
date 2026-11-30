import { View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { C } from '@/theme/tokens';
import { SPORTS } from '@/theme/sports';
import { Screen } from '@/components/Screen';
import { Icon } from '@/components/Icon';
import { Avatar, Ball, IconButton, PillButton, T } from '@/components/ui';
import { personById, useApp } from '@/store/useApp';
import { useT } from '@/i18n';
import { confirm } from '@/lib/confirm';

// A member's public card, with the safety actions every social app needs.
export default function Member() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useT();
  const { people, blocked, block, unblock, crew, addToCrew } = useApp();
  const p = personById(people, id);
  const isBlocked = blocked.includes(p.id);
  const inCrew = crew.includes(p.id);

  const onBlock = async () => {
    const ok = await confirm(t('Block {name}?', { name: t(p.name) }), t('They will not see you or your sessions, and you will not see theirs.'), t('Block'), t('Cancel'), true);
    if (!ok) return;
    block(p.id);
    router.back();
  };

  return (
    <Screen style={{ paddingHorizontal: 16 }}>
      <IconButton name="back" label={t('Back')} onPress={() => router.back()} />
      <View style={{ alignItems: 'center', marginTop: 10, gap: 8 }}>
        <Avatar initials={p.initials} name={p.name} bg={p.color} fg={p.fg} size={110} />
        <T v="h1" style={{ textAlign: 'center', marginTop: 8 }}>{t(p.name)}</T>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.white, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 }}>
          <Icon name="check" size={14} color={C.blue} width={2.8} /><T v="tiny" color={C.blue}>{t('Selfie checked')}</T>
        </View>
      </View>

      <View style={{ marginTop: 22, backgroundColor: C.white, borderRadius: 30, padding: 18, gap: 14 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Ball sport={p.sport} size={44} />
          <View style={{ flex: 1 }}><T v="label" style={{ fontSize: 16 }}>{t(SPORTS[p.sport].label)}</T><T v="small" color={C.mute}>{t(p.level)}</T></View>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Icon name="pin" size={16} color={C.mute} /><T v="small" color={C.mute} style={{ flex: 1 }}>{t(p.gym)}</T>
        </View>
      </View>

      <View style={{ gap: 10, marginTop: 18 }}>
        {inCrew
          ? <PillButton label={t('In your crew')} tone="lime" icon="check" />
          : <PillButton label={t('Add to my crew')} tone="blue" icon="plus" disabled={isBlocked} onPress={() => addToCrew(p.id)} />}
        <PillButton label={t('Report {name}', { name: t(p.name) })} tone="ghost" icon="flag" onPress={() => router.push({ pathname: '/report', params: { id: p.id } })} />
        {isBlocked
          ? <PillButton label={t('Unblock')} tone="ghost" icon={null} onPress={() => unblock(p.id)} />
          : <PillButton label={t('Block {name}', { name: t(p.name) })} tone="ghost" icon="close" onPress={onBlock} />}
      </View>
    </Screen>
  );
}
