import { View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useApp, useL } from '@/store';
import { person } from '@/data';
import { GREEN, useTheme } from '@/theme';
import { More, SportIcon } from '@/icons';
import { Avatar, Btn, Card, CTA, GDot, Ghost, Num, Pill, Row, Screen, T, Tile, TopBar } from '@/ui';

export default function Buddy() {
  const { tr } = useL();
  const { c } = useTheme();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const p = person(id ?? 'p1');
  const { crew, toggle } = useApp();
  const inCrew = crew.includes(p.id);
  return (
    <Screen footer={
      <Row>
        <Ghost label={tr('Message', 'رسالة')} style={{ paddingVertical: 17, backgroundColor: c.card, borderWidth: 0 }} onPress={() => router.push({ pathname: '/chat', params: { who: p.id } })} />
        <View style={{ flex: 1.4 }}><CTA label={tr('Invite to train', 'ادعه يتمرّن')} onPress={() => router.push('/create')} /></View>
      </Row>}>
      <TopBar right={<Btn icon={<More color={c.ink} />} label={tr('More', 'المزيد')} solid={false} onPress={() => router.push({ pathname: '/report', params: { id: p.id } })} />} />
      <View style={{ marginTop: 10, alignItems: 'center', gap: 8 }}>
        <Avatar size={110} tone={p.tone} />
        <T size={28} w={600} align="center">{`${tr(...p.name)}${tr(', ', '، ')}${p.age}`}</T>
        <T size={14} sub align="center">{`${tr(...p.gym)} · ${tr(...p.km)}`}</T>
        <Pill label={tr('Selfie verified', 'موثّق بالسيلفي')} icon={<GDot c={GREEN} s={7} />} style={{ alignSelf: 'center', paddingVertical: 5 }} />
      </View>
      <Row wrap style={{ marginTop: 16 }}>
        <Tile label={tr('Shows up', 'يلتزم')}><Num v={`${p.showsUp}%`} /></Tile>
        <Tile label={tr('Sessions', 'الجلسات')}><Num v={String(p.sessions)} /></Tile>
        <Tile label={tr('Usually', 'عادةً')}><Num v={tr(...p.usually)} size={20} /></Tile>
      </Row>
      <Row wrap style={{ marginTop: 10 }}>
        <Pill label={tr(...p.sports)} icon={<SportIcon id="padel" size={18} color={c.ink} />} />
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
