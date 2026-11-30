import { Image, Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { C } from '@/theme/tokens';
import { SPORTS } from '@/theme/sports';
import { Screen } from '@/components/Screen';
import { Icon, IconName } from '@/components/Icon';
import { Ball, IconButton, T } from '@/components/ui';
import { useApp } from '@/store/useApp';
import { useT } from '@/i18n';

export default function Profile() {
  const { t, isRTL } = useT();
  const { me, profile, points, streak, sessions, split, selfie } = useApp();
  const joined = sessions.filter((s) => s.memberIds.includes('me')).length;
  const owe = split.paidBy.includes('me') ? 0 : split.total / split.shares;

  const rows: [IconName, string, string, string][] = [
    ['tub', t('Split a tub'), owe ? t('{n} SAR at pickup', { n: owe }) : t('Claimed'), '/split'],
    ['chat', t('Crew chat'), t('{n} members', { n: 4 }), '/chat/crew'],
    ['bell', t('Notifications'), '', '/notifications'],
    ['crews', t('Connect with someone'), t('Share your code'), '/connect'],
    ['shield', t('Safety and privacy'), t('Same-gender · selfie checked'), '/settings'],
  ];

  return (
    <Screen tabs style={{ paddingHorizontal: 16 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 4 }}>
        <T v="h1">{t('Profile')}</T>
        <IconButton name="settings" label={t('Settings')} onPress={() => router.push('/settings')} />
      </View>

      <View style={{ marginTop: 18, flexDirection: 'row', alignItems: 'center', gap: 16, paddingHorizontal: 4 }}>
        <View style={{ width: 84, height: 84, borderRadius: 28, backgroundColor: C.blue, alignItems: 'center', justifyContent: 'center' }}>
          {selfie ? <Image source={{ uri: selfie }} style={{ width: 84, height: 84, borderRadius: 28 }} accessibilityLabel={t('Your selfie')} /> : <T v="h2" color={C.white} style={{ textAlign: 'center' }}>{isRTL && t(me.name) !== me.name ? t(me.name).charAt(0) : me.initials}</T>}
          <View accessibilityLabel={t('Selfie checked')} style={{ position: 'absolute', [isRTL ? 'left' : 'right']: -6, bottom: -6, width: 28, height: 28, borderRadius: 28, backgroundColor: C.lime, borderWidth: 3, borderColor: C.bg, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="check" size={12} width={3.2} />
          </View>
        </View>
        <View style={{ flex: 1 }}>
          <T v="h2">{t(me.name)}</T>
          <T v="small" color={C.mute}>{t(profile.gym)} · {t(profile.level)}</T>
        </View>
      </View>

      <View style={{ flexDirection: 'row', gap: 8, marginTop: 20 }}>
        {[[points.toLocaleString('en-US'), t('Crew points'), C.ink, C.white], [String(streak), t('Day streak'), C.lime, C.ink], [String(joined), t('Joined'), C.white, C.ink]].map(([v, l, bg, fg]) => (
          <View key={l} style={{ flex: 1, height: 104, borderRadius: 28, backgroundColor: bg, padding: 14, justifyContent: 'space-between' }}>
            <T v="tiny" color={fg} style={{ opacity: 0.7 }}>{l}</T>
            <T v="h2" color={fg}>{v}</T>
          </View>
        ))}
      </View>

      <T v="h3" style={{ marginTop: 24, marginBottom: 10, paddingHorizontal: 4 }}>{t('My sports')}</T>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {profile.sports.map((s) => (
          <View key={s} style={{ height: 52, borderRadius: 999, backgroundColor: C.white, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 8, [isRTL ? 'paddingLeft' : 'paddingRight']: 16 }}>
            <Ball sport={s} size={36} /><T v="label">{t(SPORTS[s].label)}</T>
          </View>
        ))}
        <Pressable accessibilityRole="button" accessibilityLabel={t('Edit sports')} onPress={() => router.push({ pathname: '/setup', params: { edit: '1' } })}
          style={{ height: 52, width: 52, borderRadius: 999, borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#C9CBD1', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="plus" size={18} />
        </Pressable>
      </View>

      <View style={{ marginTop: 22, backgroundColor: C.white, borderRadius: 30, overflow: 'hidden' }}>
        {rows.map(([ic, label, sub, href], i) => (
          <Pressable key={href + i} accessibilityRole="button" onPress={() => router.push(href as any)}
            style={{ height: 64, flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, borderTopWidth: i ? 1 : 0, borderColor: C.bg }}>
            <View style={{ width: 38, height: 38, borderRadius: 13, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center' }}><Icon name={ic} size={18} /></View>
            <T v="label" style={{ flex: 1, fontSize: 15 }}>{label}</T>
            {sub ? <T v="small" color={C.mute}>{sub}</T> : null}
            <Icon name="arrow" size={16} color={C.mute} />
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}
