import { Pressable, ScrollView, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Svg, { Circle, Line, Path } from 'react-native-svg';
import { C } from '@/theme/tokens';
import { SPORTS } from '@/theme/sports';
import { Screen } from '@/components/Screen';
import { Icon } from '@/components/Icon';
import { AvatarStack, T } from '@/components/ui';
import { DotDigits, Glass, SportGlyph } from '@/components/motion';
import { Arena } from '@/components/arenas';
import { personById, useApp } from '@/store/useApp';
import { useT } from '@/i18n';
import { to24 } from '@/lib/time';

const TL_W = 300;

// Who is in: joined members, you, then open spots, on a dotted line. Arcs link people already paired up.
function CrewLine({ names, filled, you }: { names: string[]; filled: number; you: boolean }) {
  const n = names.length;
  const xs = names.map((_, i) => 20 + (i * (TL_W - 40)) / Math.max(1, n - 1));
  return (
    <View style={{ direction: 'ltr' }}>
      <Svg width={TL_W} height={70}>
        <Line x1={0} y1={56} x2={TL_W} y2={56} stroke="#C9CBD1" strokeWidth={1.5} strokeDasharray="3 5" />
        {xs.slice(0, Math.max(0, filled - 1)).map((x, i) => (
          <Path key={i} d={`M${x} 56 C ${x} 6, ${xs[i + 1]} 6, ${xs[i + 1]} 56`} stroke="#9A9DA3" strokeWidth={1.5} fill="none" />
        ))}
        {xs.map((x, i) => {
          const isYou = you && i === filled - 1;
          const taken = i < filled;
          return <Circle key={'n' + i} cx={x} cy={56} r={7} fill={isYou ? C.lime : taken ? C.ink : '#FFFFFF'} stroke={taken && !isYou ? C.ink : '#9A9DA3'} strokeWidth={1.5} />;
        })}
      </Svg>
      <View style={{ width: TL_W, height: 20, marginTop: 4 }}>
        {names.map((nm, i) => (
          <T key={i} v="small" color={i < filled ? C.ink : C.mute} style={{ position: 'absolute', left: xs[i] - 40, width: 80, textAlign: 'center' }} numberOfLines={1}>{nm}</T>
        ))}
      </View>
    </View>
  );
}

export default function SessionDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const inset = useSafeAreaInsets();
  const { t } = useT();
  const { sessions, people, join, leave, waitlist, joinWaitlist } = useApp();
  const s = sessions.find((x) => x.id === id);
  if (!s) return <Screen><T v="h2" style={{ padding: 22 }}>{t('Session not found')}</T></Screen>;

  const sp = SPORTS[s.sport];
  const host = personById(people, s.hostId);
  const others = s.memberIds.filter((m) => m !== 'me').map((m) => personById(people, m));
  const joined = s.memberIds.includes('me');
  const left = s.spots - s.memberIds.length;
  const members = s.memberIds.map((m) => personById(people, m));

  // Up to 4 nodes on the line: people in, you, open.
  const shown = Math.min(4, s.spots);
  const lineNames: string[] = [];
  others.slice(0, joined ? shown - 1 : shown - 1).forEach((p) => lineNames.push(t(p.name)));
  lineNames.push(t('You'));
  while (lineNames.length < shown) lineNames.push(t('Open'));
  const filled = Math.min(others.length, shown - 1) + (joined ? 1 : 0);

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <StatusBar style="light" />
      <Glass sport={s.sport} radius={0} style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }} />
      <ScrollView contentContainerStyle={{ paddingTop: inset.top + 10, paddingBottom: inset.bottom + 30, paddingHorizontal: 16 }} showsVerticalScrollIndicator={false}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 8 }}>
          <Pressable accessibilityRole="button" accessibilityLabel={t('Back')} onPress={() => router.back()}
            style={{ width: 56, height: 56, borderRadius: 56, backgroundColor: 'rgba(255,255,255,0.35)', borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.7)', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="back" size={20} color={sp.ink} />
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel={t('More')} onPress={() => (s.hostId !== 'me' ? router.push(`/member/${s.hostId}`) : router.push('/chat/crew'))}
            style={{ width: 56, height: 56, borderRadius: 56, backgroundColor: 'rgba(255,255,255,0.35)', borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.7)', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="more" size={22} color={sp.ink} width={3} />
          </Pressable>
        </View>

        <View style={{ marginTop: 26, backgroundColor: '#F7F7F5', borderRadius: 44, padding: 24, gap: 18,
          shadowColor: '#0A1E60', shadowOpacity: 0.18, shadowRadius: 30, shadowOffset: { width: 0, height: 18 }, elevation: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <View style={{ width: 56, height: 56, borderRadius: 56, borderWidth: 1.5, borderColor: C.ink, alignItems: 'center', justifyContent: 'center' }}><SportGlyph sport={s.sport} size={24} /></View>
            <View style={{ flex: 1 }}>
              <T v="h1" style={{ fontSize: 34, lineHeight: 40, fontFamily: 'InterTight_500Medium', letterSpacing: -1 }} numberOfLines={1}>{t(s.title)}</T>
              <T v="small" color={C.mute} numberOfLines={1}>{t('with {name}', { name: s.hostId === 'me' ? t('you') : t(host.name) })} · {t(s.place)}</T>
            </View>
          </View>

          <View style={{ alignItems: 'center', gap: 8, paddingVertical: 4 }}>
            <DotDigits value={to24(s.time)} dot={7.4} gap={2.8} label={t(s.time)} />
            <T v="label" style={{ textAlign: 'center', fontFamily: 'InterTight_500Medium', fontSize: 16 }}>{t(s.day)} · {t(s.level)}</T>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <T v="body" color={C.mute}>{left ? t('Crew filling up') : t('Crew is full')}</T>
            <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 6 }}>
              <DotDigits value={String(s.memberIds.length)} dot={3.6} gap={1.6} label={String(s.memberIds.length)} />
              <T v="body" color={C.mute}>{t('of {n}', { n: s.spots })}</T>
            </View>
          </View>
          <View style={{ alignItems: 'center' }}><CrewLine names={lineNames} filled={filled} you={joined} /></View>

          <View style={{ marginTop: 6 }}><Arena s={s} members={members} /></View>

          <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#ECECEA', borderRadius: 999, padding: 8, marginTop: 4 }}>
            <AvatarStack people={members.slice(0, joined ? 2 : 3).map((m) => ({ initials: m.initials, color: m.color, fg: m.fg, name: m.name }))} size={joined ? 42 : 50} ring="#FFFFFF" />
            <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: joined ? 8 : 12 }}>
              {joined ? null : <Icon name="chevrons" size={16} color="#9A9DA3" />}
              <T v="label" color="#6B6B75" style={{ fontSize: 16, fontFamily: 'InterTight_500Medium', flex: 1 }} numberOfLines={1}>
                {joined ? t("You're in") : left > 0 ? t('Join the crew') : waitlist.includes(s.id) ? t("You're on the waitlist") : t('Full · join the waitlist')}
              </T>
            </View>
            {joined ? (
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {s.hostId !== 'me' ? (
                  <Pressable accessibilityRole="button" accessibilityLabel={t('Leave session')} onPress={() => leave(s.id)} style={{ width: 40, height: 64, borderRadius: 64, alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name="close" size={18} color="#6B6B75" />
                  </Pressable>
                ) : null}
                <Pressable accessibilityRole="button" accessibilityLabel={t('Start session')} onPress={() => router.push(`/live/${s.id}`)}
                  style={({ pressed }) => ({ height: 64, paddingHorizontal: 22, borderRadius: 64, backgroundColor: C.ink, alignItems: 'center', justifyContent: 'center', transform: [{ scale: pressed ? 0.95 : 1 }] })}>
                  <T v="label" color={C.white} style={{ fontSize: 16 }}>{t('Start')}</T>
                </Pressable>
              </View>
            ) : (
              <Pressable accessibilityRole="button" accessibilityLabel={left > 0 ? t('Join the crew') : t('Full · join the waitlist')}
                onPress={() => (left > 0 ? join(s.id) : joinWaitlist(s.id))}
                style={({ pressed }) => ({ width: 64, height: 64, borderRadius: 64, backgroundColor: C.lime, alignItems: 'center', justifyContent: 'center', transform: [{ scale: pressed ? 0.92 : 1 }] })}>
                <Icon name={left > 0 ? 'plus' : 'bell'} size={24} width={2.4} />
              </Pressable>
            )}
          </View>
        </View>

        <Pressable accessibilityRole="button" onPress={() => router.push('/chat/crew')} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 18, height: 50 }}>
          <Icon name="chat" size={18} color={sp.ink} /><T v="label" color={sp.ink} style={{ fontSize: 15 }}>{t('Crew chat')}</T>
        </Pressable>
      </ScrollView>
    </View>
  );
}
