import { View } from 'react-native';
import { router } from 'expo-router';
import { useApp, useL } from '@/store';
import { DAYS, openById, sport, SportId, TIMES, VENUES } from '@/data';
import { useTheme } from '@/theme';
import { Icon, SportIcon } from '@/icons';
import { Card, Col, Divider, Label, Press, Row, Screen, T, TopBar } from '@/ui';

const PAST: { sport: SportId; t: [string, string]; s: [string, string] }[] = [
  { sport: 'padel', t: ['Thu · Padel', 'الخميس · بادل'], s: ['with Faisal, Nawaf, Yazeed', 'مع فيصل ونواف ويزيد'] },
  { sport: 'running', t: ['Wed · Run 8.2 km', 'الأربعاء · جري ٨٫٢ كم'], s: ['Wadi Hanifa', 'وادي حنيفة'] },
  { sport: 'football', t: ['Fri · Football', 'الجمعة · كورة'], s: ['5-a-side · Al Nakheel', 'خماسي · النخيل'] },
];

export default function MySessions() {
  const { tr } = useL();
  const { c } = useTheme();
  const { joined, hosted } = useApp();
  const up = [
    ...hosted.map((h) => ({ id: h.id, sport: h.sport, title: `${tr(...DAYS[h.day])} · ${tr(...TIMES[h.time])}`, sub: `${tr('Hosting', 'أنت المنظّم')} · ${tr(...VENUES[h.venue].name)}` })),
    ...joined.map((id) => { const s = openById(id); return { id, sport: s.sport, title: tr(...s.time), sub: `${tr(...sport(s.sport).name)} · ${tr(...s.where).split(' · ')[0]}` }; }),
  ];
  return (
    <Screen>
      <TopBar title={tr('My sessions', 'جلساتي')} />
      <View style={{ marginTop: 16 }}><Label>{tr('Upcoming', 'القادمة')}</Label></View>
      <View style={{ marginTop: 8, gap: 8 }}>
        {up.map((u) => (
          <Card key={u.id} radius={26} onPress={() => router.push({ pathname: '/session', params: { id: u.id } })} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={{ width: 48, height: 48, borderRadius: 16, backgroundColor: sport(u.sport).color, alignItems: 'center', justifyContent: 'center' }}><SportIcon id={u.sport} size={24} color="#FFFFFF" /></View>
            <Col gap={2} style={{ flex: 1 }}><T size={17} w={600}>{u.title}</T><Label>{u.sub}</Label></Col>
            <Icon name="next" color={c.sub} />
          </Card>
        ))}
        {!up.length ? (
          <Card radius={26} onPress={() => router.push('/sports')} style={{ alignItems: 'center', gap: 4, paddingVertical: 22 }}>
            <T size={16} w={600} align="center">{tr('Nothing booked yet', 'ما حجزت شي للحين')}</T>
            <Label>{tr('Tap to find a game tonight', 'اضغط ودوّر لعبة الليلة')}</Label>
          </Card>
        ) : null}
      </View>
      <View style={{ marginTop: 22 }}>
        <Label>{tr('Past', 'السابقة')}</Label>
        {PAST.map((p, i) => (
          <View key={i}>
            <Row gap={12} style={{ paddingVertical: 12 }}>
              <View style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: c.card, alignItems: 'center', justifyContent: 'center' }}><SportIcon id={p.sport} size={20} color={c.ink} /></View>
              <Col gap={0} style={{ flex: 1 }}><T size={15} w={600}>{tr(...p.t)}</T><Label>{tr(...p.s)}</Label></Col>
              <Press label={tr('Rate', 'قيّم')} onPress={() => router.push({ pathname: '/done', params: { id: 's1' } })} style={{ paddingVertical: 8, paddingHorizontal: 14, borderRadius: 999, backgroundColor: c.btn }}>
                <T size={13} w={600} color="#FFFFFF" align="center">{tr('Rate', 'قيّم')}</T>
              </Press>
            </Row>
            <Divider />
          </View>
        ))}
      </View>
    </Screen>
  );
}
