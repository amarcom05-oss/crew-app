import { Pressable, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C } from '@/theme/tokens';
import { SPORTS } from '@/theme/sports';
import { Screen } from '@/components/Screen';
import { Icon } from '@/components/Icon';
import { SlideToYalla } from '@/components/SlideToYalla';
import { AvatarStack, Bar, Float, Ball, IconButton, PillButton, SportTile, T, Ticket } from '@/components/ui';
import { personById, useApp } from '@/store/useApp';
import { useT } from '@/i18n';

export default function SessionDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const inset = useSafeAreaInsets();
  const { t, isRTL } = useT();
  const { sessions, people, join, leave, waitlist, joinWaitlist } = useApp();
  const s = sessions.find((x) => x.id === id);
  if (!s) return <Screen><T v="h2" style={{ padding: 22 }}>{t('Session not found')}</T></Screen>;

  const sp = SPORTS[s.sport];
  const host = personById(people, s.hostId);
  const members = s.memberIds.map((m) => personById(people, m));
  const joined = s.memberIds.includes('me');
  const left = s.spots - s.memberIds.length;
  const light = s.sport !== 'tennis';

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <Screen padTop={false} style={{ paddingBottom: 150 }}>
        <SportTile sport={s.sport} radius={0} style={{ height: 300 + inset.top, paddingTop: inset.top + 8, paddingHorizontal: 18, borderBottomLeftRadius: 40, borderBottomRightRadius: 40 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <IconButton name="back" label={t('Back')} bg="rgba(255,255,255,0.22)" color={light ? C.white : C.ink} onPress={() => router.back()} />
            <IconButton name="chat" label={t('Crew chat')} bg="rgba(255,255,255,0.22)" color={light ? C.white : C.ink} onPress={() => router.push('/chat/crew')} />
          </View>
          <Float style={{ position: 'absolute', [isRTL ? 'left' : 'right']: 26, top: inset.top + 80 }}><Ball sport={s.sport} size={86} /></Float>
          <View style={{ marginTop: 'auto', marginBottom: 60 }}>
            <T v="label" color={light ? C.white : C.ink} style={{ opacity: 0.85 }}>{t(sp.label)} · {t(s.level)}</T>
            <T v="h1" color={light ? C.white : C.ink} style={{ fontSize: 48, lineHeight: 50 }}>{t(s.title)}</T>
          </View>
        </SportTile>

        <Ticket cutAt={150} style={{ marginHorizontal: 16, marginTop: -44 }}>
          <View style={{ padding: 22 }}>
            <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 10 }}>
              <T v="display" style={{ fontSize: 64, lineHeight: 66, letterSpacing: -3 }}>{s.time.replace(/ (am|pm)/, '')}</T>
              <T v="label" color={C.mute} style={{ marginBottom: 10 }}>{t(s.time.slice(-2))} · {t(s.day)}</T>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 6 }}>
              <Icon name="pin" size={16} color={C.mute} /><T v="small" color={C.mute} style={{ flex: 1 }}>{t(s.place)}</T>
            </View>
          </View>
          <View style={{ padding: 22, paddingTop: 26, gap: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <AvatarStack people={members.map((m) => ({ initials: m.initials, color: m.color, fg: m.fg, name: m.name }))} size={40} />
              <T v="label" color={left ? C.ink : C.blue}>{t('{n} going', { n: s.memberIds.length })} · {left ? t('{n} spots left', { n: left }) : t('full')}</T>
            </View>
            <Bar value={s.memberIds.length / s.spots} />
            <Pressable accessibilityRole="button" disabled={s.hostId === 'me'} onPress={() => router.push(`/member/${s.hostId}`)} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <T v="small" color={C.mute} style={{ flex: 1 }}>{t('Hosted by {name} · same-gender · real people only', { name: s.hostId === 'me' ? t('you') : t(host.name) })}</T>
              {s.hostId !== 'me' ? <Icon name="arrow" size={14} color={C.mute} /> : null}
            </Pressable>
          </View>
        </Ticket>

        <View style={{ marginHorizontal: 16, marginTop: 14, backgroundColor: C.white, borderRadius: 30, padding: 20 }}>
          <T v="h3" style={{ marginBottom: 10 }}>{t('The plan')}</T>
          {s.plan.map((p, i) => (
            <View key={p.name} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, borderTopWidth: i ? 1 : 0, borderColor: C.bg }}>
              <View style={{ width: 30, height: 30, borderRadius: 30, backgroundColor: i === 0 ? C.lime : C.bg, alignItems: 'center', justifyContent: 'center' }}><T v="tiny" style={{ textAlign: 'center' }}>{i + 1}</T></View>
              <T v="label" style={{ flex: 1, fontSize: 15 }}>{t(p.name)}</T>
              <T v="small" color={C.mute}>{t(p.detail)}</T>
            </View>
          ))}
        </View>
      </Screen>

      <View style={{ position: 'absolute', left: 16, right: 16, bottom: inset.bottom + 16, gap: 10 }}>
        {!joined && left > 0 ? (
          <SlideToYalla onComplete={() => join(s.id)} />
        ) : joined ? (
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <PillButton label={t('Start session')} tone="blue" style={{ flex: 1 }} onPress={() => router.push(`/live/${s.id}`)} />
            {s.hostId !== 'me' ? (
              <Pressable accessibilityRole="button" accessibilityLabel={t('Leave session')} onPress={() => leave(s.id)}
                style={{ width: 64, height: 64, borderRadius: 64, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="close" size={20} />
              </Pressable>
            ) : null}
          </View>
        ) : (
          waitlist.includes(s.id)
            ? <PillButton label={t("You're on the waitlist")} tone="white" icon="check" />
            : <PillButton label={t('Full · join the waitlist')} tone="white" icon="bell" onPress={() => joinWaitlist(s.id)} />
        )}
      </View>
    </View>
  );
}
