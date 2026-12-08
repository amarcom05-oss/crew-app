import { View } from 'react-native';
import { router } from 'expo-router';
import { useApp, useL } from '@/store';
import { OPEN, person, WEEK } from '@/data';
import { BLUE, GREEN, R, useTheme } from '@/theme';
import { Icon } from '@/icons';
import { Avatar, Btn, Card, Col, Court, GDot, H1, Label, Num, Pill, Press, Row, Screen, Slots, T } from '@/ui';

export default function Home() {
  const { tr, rtl } = useL();
  const { c } = useTheme();
  const { name, streak, joined, splitClaimed, crew } = useApp();
  const h = new Date().getHours();
  const hello = h < 12 ? tr('Good morning', 'صباح الخير') : tr('Good evening', 'مساء الخير');
  let date = '';
  try {
    date = new Date().toLocaleDateString(rtl ? 'ar-SA-u-ca-gregory-nu-arab' : 'en-GB', { weekday: 'short', day: '2-digit', month: 'short' });
  } catch {}
  const next = OPEN.find((s) => joined.includes(s.id)) ?? OPEN[0];
  const isMine = joined.includes(next.id);
  const done = [1, 1, 0, 1, 1, 0, 0];

  return (
    <Screen tab>
      <Row style={{ justifyContent: 'space-between' }}>
        <T size={12} sub style={{ letterSpacing: rtl ? 0 : 1 }}>{date.toUpperCase()}</T>
        <Row>
          <Btn icon="bell" label={tr('Notifications', 'التنبيهات')} onPress={() => router.push('/alerts')} />
          <Press label={tr('Profile', 'حسابي')} onPress={() => router.navigate('/profile')}><Avatar size={48} /></Press>
        </Row>
      </Row>
      <View style={{ marginTop: 8 }}><H1>{`${hello}${tr(',', '،')}\n${name || tr('friend', 'يا بطل')}`}</H1></View>

      <View style={{ marginTop: 16, gap: 8 }}>
        <Card radius={R.lg} onPress={() => router.push({ pathname: '/session', params: { id: next.id } })} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16 }}>
          <Court w={92} h={58} />
          <Col gap={6} style={{ flex: 1 }}>
            <Label>{isMine ? tr('Next up · Padel', 'جلستك الجاية · بادل') : tr('Suggested · Padel', 'مقترحة لك · بادل')}</Label>
            <T size={21} w={600}>{tr('Tonight, 7:30 pm', 'الليلة، ٧:٣٠ م')}</T>
            <Row><Slots f={next.filled + (isMine ? 1 : 0)} n={next.size} color={BLUE} /><T size={12} sub>{tr(`${next.filled + (isMine ? 1 : 0)} of ${next.size} in`, `${next.filled + (isMine ? 1 : 0)} من ${next.size}`)}</T></Row>
          </Col>
          <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: c.btn, alignItems: 'center', justifyContent: 'center' }}><Icon name="arrow" color="#FFFFFF" stroke={2} /></View>
        </Card>

        <Card radius={R.lg} onPress={() => router.push('/streak')} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, paddingHorizontal: 18 }}>
          <Col gap={2}>
            <Num v={String(streak)} u={tr('days', 'يوم')} size={42} />
            <Label>{tr('Streak · 4 of 5 this week', 'متتالية · ٤ من ٥ هالأسبوع')}</Label>
          </Col>
          <Row>
            {WEEK.map((d, i) => (
              <Col key={i} gap={6} style={{ alignItems: 'center' }}>
                <T size={11} sub align="center">{tr(...d)}</T>
                {done[i] ? <GDot s={12} /> : <View style={{ width: 12, height: 12, borderRadius: 6, borderWidth: 1.5, borderStyle: 'dashed', borderColor: c.sub }} />}
              </Col>
            ))}
          </Row>
        </Card>

        <Row style={{ alignItems: 'stretch' }}>
          <Card onPress={() => router.push('/split')} style={{ flex: 1, gap: 8 }}>
            <Label>{tr('Split a tub', 'قسّم علبة')}</Label>
            <Row style={{ justifyContent: 'space-between' }}><Num v={splitClaimed ? '4/4' : '3/4'} u={tr('claimed', 'محجوزة')} /><GDot /></Row>
          </Card>
          <Card onPress={() => router.push('/crew')} style={{ flex: 1, gap: 8 }}>
            <Label>{tr('Your crew', 'شلّتك')}</Label>
            <Row gap={0}>
              {crew.slice(0, 3).map((id, i) => <View key={id} style={{ marginStart: i ? -8 : 0 }}><Avatar size={28} tone={person(id).tone} ring={c.card} /></View>)}
              <T size={15} w={600} style={{ marginStart: 8 }}>+{Math.max(0, crew.length - 3)}</T>
            </Row>
          </Card>
        </Row>

        <Pill label={tr('Hamad is at the gym now', 'حمد في النادي الحين')} icon={<GDot c={GREEN} s={8} />} onPress={() => router.push({ pathname: '/chat', params: { who: 'p3' } })} />
      </View>
    </Screen>
  );
}
