import { View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useApp, useL } from '@/store';
import { person, sport } from '@/data';
import { useTheme } from '@/theme';
import { More, SportIcon } from '@/icons';
import { Card, CTA, Ghost, Num, Pill, Row, Screen, T, Tile, TopBar } from '@/ui';
import PersonCard from '@/screens/PersonCard';

export default function Buddy() {
  const { tr } = useL();
  const { c } = useTheme();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const p = person(id ?? 'p1');
  const { crew, toggle } = useApp();
  const inCrew = crew.includes(p.id);
  const message = () => router.push({ pathname: '/chat', params: { who: p.id } });
  const invite = () => router.push('/create');
  return (
    <Screen footer={
      <Row>
        <Ghost label={tr('Message', 'رسالة')} style={{ paddingVertical: 17, backgroundColor: c.card, borderWidth: 0 }} onPress={message} />
        <View style={{ flex: 1.4 }}><CTA label={tr('Invite to train', 'ادعه يتمرّن')} onPress={invite} /></View>
      </Row>}>
      <TopBar />
      <View style={{ marginTop: 12 }}>
        <PersonCard
          person={p}
          actions={[
            { icon: 'chat', label: tr('Message', 'رسالة'), onPress: message },
            { icon: 'plus', label: tr('Invite', 'ادعه'), onPress: invite },
            { icon: <More color="#FFFFFF" />, label: tr('More', 'المزيد'), onPress: () => router.push({ pathname: '/report', params: { id: p.id } }) },
          ]}
        />
      </View>
      <Row wrap style={{ marginTop: 12 }}>
        <Tile label={tr('Shows up', 'يلتزم')}><Num v={`${p.showsUp}%`} /></Tile>
        <Tile label={tr('Sessions', 'الجلسات')}><Num v={String(p.sessions)} /></Tile>
        <Tile label={tr('Usually', 'عادةً')}><Num v={tr(...p.usually)} size={20} /></Tile>
      </Row>
      <Row wrap style={{ marginTop: 10 }}>
        {p.play.map((s) => <Pill key={s} label={tr(...sport(s).name)} icon={<SportIcon id={s} size={18} color={c.ink} />} />)}
        <Pill label={inCrew ? tr('In your crew ✓', 'من شلّتك ✓') : tr('Add to crew', 'أضفه لشلّتك')} on={!inCrew} onPress={() => toggle('crew', p.id)} />
      </Row>
      <Card style={{ marginTop: 12, gap: 8 }}>
        <T size={15} w={600}>{tr('Crew says', 'الشلّة تقول')}</T>
        <Row wrap gap={6}>
          <Pill label={tr('On time · 21', 'ملتزم بالوقت · ٢١')} style={{ backgroundColor: c.card2 }} />
          <Pill label={tr('Good spotter · 14', 'سبوتر ممتاز · ١٤')} style={{ backgroundColor: c.card2 }} />
          <Pill label={tr('Motivating · 9', 'يحمّس · ٩')} style={{ backgroundColor: c.card2 }} />
        </Row>
      </Card>
    </Screen>
  );
}
