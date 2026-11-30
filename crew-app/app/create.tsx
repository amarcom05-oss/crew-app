import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import { C } from '@/theme/tokens';
import { SPORT_LIST, SportId } from '@/theme/sports';
import { Screen } from '@/components/Screen';
import { Icon } from '@/components/Icon';
import { Ball, IconButton, PillButton, Segmented, T } from '@/components/ui';
import { useApp } from '@/store/useApp';
import { useT } from '@/i18n';
import type { Level } from '@/data/types';

const TIMES = ['5', '6', '7', '8', '9', '10', '11', '12'];
const FULL = ['5:00 pm', '6:00 pm', '7:00 pm', '8:00 pm', '9:00 pm', '10:00 pm', '11:00 pm', '12:00 am'];
const CROWD = [55, 82, 94, 74, 40, 30, 22, 15]; // how busy the gym is
const FREE = [0, 1, 1, 2, 3, 3, 1, 0]; // crew members free

// Best slot = most crew free while the gym is quiet.
const BEST = CROWD.reduce((b, c, i) => (FREE[i] * (1 - c / 100) > FREE[b] * (1 - CROWD[b] / 100) ? i : b), 0);

export default function Create() {
  const { t } = useT();
  const { createSession, profile } = useApp();
  const [sport, setSport] = useState<SportId>(profile.sports[0] ?? 'gym');
  const [slot, setSlot] = useState(BEST);
  const [spots, setSpots] = useState(4);
  const [level, setLevel] = useState<Level>(profile.level);
  const [who, setWho] = useState<'My crew' | 'Whole gym'>('My crew');
  const [posted, setPosted] = useState<string | null>(null);

  const post = () => setPosted(createSession({ sport, time: FULL[slot], spots, level, crewOnly: who === 'My crew' }));

  if (posted) {
    return (
      <Screen bg={C.blue} light style={{ paddingHorizontal: 22, flexGrow: 1, justifyContent: 'center' }}>
        <View style={{ width: 84, height: 84, borderRadius: 84, backgroundColor: C.lime, alignItems: 'center', justifyContent: 'center' }}><Icon name="check" size={36} width={3} /></View>
        <T v="h1" color={C.white} style={{ marginTop: 22, fontSize: 48, lineHeight: 50 }}>{t('Yalla sent.')}</T>
        <T v="body" color={C.white} style={{ marginTop: 10, opacity: 0.9 }}>{t('{n} crew members are free at {time}. We just pinged them.', { n: FREE[slot], time: t(FULL[slot]) })}</T>
        <View style={{ gap: 10, marginTop: 30 }}>
          <PillButton label={t('Open my session')} tone="lime" onPress={() => router.replace(`/session/${posted}`)} />
          <PillButton label={t('Done')} tone="white" icon={null} onPress={() => router.back()} />
        </View>
      </Screen>
    );
  }

  return (
    <Screen bg={C.bg} style={{ paddingHorizontal: 16 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 4 }}>
        <T v="h1">{t('New session')}</T>
        <IconButton name="close" label={t('Close')} onPress={() => router.back()} />
      </View>

      <T v="small" color={C.mute} style={{ marginTop: 18, marginBottom: 8, paddingHorizontal: 4 }}>{t('Sport')}</T>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ direction: 'ltr' }} contentContainerStyle={{ gap: 8 }}>
        {SPORT_LIST.map((s) => {
          const on = s.id === sport;
          return (
            <Pressable key={s.id} accessibilityRole="radio" accessibilityState={{ selected: on }} onPress={() => setSport(s.id)}
              style={{ height: 56, borderRadius: 999, backgroundColor: on ? C.ink : C.white, flexDirection: 'row', alignItems: 'center', gap: 8, paddingLeft: 8, paddingRight: 16 }}>
              <Ball sport={s.id} size={40} /><T v="label" color={on ? C.white : C.ink}>{t(s.label)}</T>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={{ marginTop: 16, backgroundColor: C.white, borderRadius: 30, padding: 18 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <T v="h3">{t('When')}</T><T v="h2" color={C.blue}>{t(FULL[slot])}</T>
        </View>
        <T v="small" color={C.mute} style={{ marginTop: 2 }}>{t('Bars show how busy the gym gets. Numbers are crew who are free.')}</T>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 150, marginTop: 14 }}>
          {TIMES.map((h, i) => (
            <Pressable key={h} accessibilityRole="radio" accessibilityLabel={t('{time}, {p}% busy, {n} crew free', { time: t(FULL[i]), p: CROWD[i], n: FREE[i] })} accessibilityState={{ selected: i === slot }}
              onPress={() => setSlot(i)} style={{ alignItems: 'center', gap: 6, width: 34 }}>
              {i === BEST ? <View style={{ backgroundColor: C.lime, borderRadius: 999, paddingHorizontal: 5, paddingVertical: 1 }}><T v="tiny" style={{ fontSize: 9, textAlign: 'center' }}>{t('best')}</T></View> : null}
              <T v="tiny" color={C.blue} style={{ textAlign: 'center' }}>{FREE[i] || ''}</T>
              <View style={{ width: 26, height: CROWD[i], borderRadius: 10, backgroundColor: i === slot ? C.ink : C.line }} />
              <T v="tiny" color={i === slot ? C.ink : C.mute} style={{ textAlign: 'center' }}>{h}{i === 7 ? t('a') : t('p')}</T>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={{ marginTop: 12, backgroundColor: C.white, borderRadius: 30, padding: 18, flexDirection: 'row', alignItems: 'center' }}>
        <View style={{ flex: 1 }}><T v="h3">{t('Spots')}</T><T v="small" color={C.mute}>{t('Including you')}</T></View>
        <Pressable accessibilityRole="button" accessibilityLabel={t('Fewer spots')} onPress={() => setSpots(Math.max(2, spots - 1))} style={{ width: 46, height: 46, borderRadius: 46, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center' }}><Icon name="minus" size={18} /></Pressable>
        <T v="h2" style={{ width: 52, textAlign: 'center' }}>{spots}</T>
        <Pressable accessibilityRole="button" accessibilityLabel={t('More spots')} onPress={() => setSpots(Math.min(12, spots + 1))} style={{ width: 46, height: 46, borderRadius: 46, backgroundColor: C.ink, alignItems: 'center', justifyContent: 'center' }}><Icon name="plus" size={18} color={C.white} /></Pressable>
      </View>

      <T v="small" color={C.mute} style={{ marginTop: 16, marginBottom: 8, paddingHorizontal: 4 }}>{t('Level')}</T>
      <Segmented options={['Beginner', 'Regular', 'Pro'] as const} value={level} onChange={setLevel} />
      <T v="small" color={C.mute} style={{ marginTop: 16, marginBottom: 8, paddingHorizontal: 4 }}>{t('Who can see it')}</T>
      <Segmented options={['My crew', 'Whole gym'] as const} value={who} onChange={setWho} />
      <T v="tiny" color={C.mute} style={{ marginTop: 10, paddingHorizontal: 4 }}>{t('Only selfie-checked members of the same gender can join.')}</T>

      <PillButton label={t('Post and say Yalla')} tone="blue" style={{ marginTop: 20 }} onPress={post} />
    </Screen>
  );
}
