import { View } from 'react-native';
import { router } from 'expo-router';
import { useApp, useL } from '@/store';
import { glow, LIME, R, useTheme } from '@/theme';
import { Icon, SportIcon } from '@/icons';
import { Card, Col, CTA, GDot, Label, Num, Pill, Row, Screen, T, Tile, TopBar } from '@/ui';

const BARS = [3, 4, 2, 5, 4, 5, 4, 3];
const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';

export default function Streak() {
  const { tr } = useL();
  const { c } = useTheme();
  const streak = useApp((s) => s.streak);
  return (
    <Screen footer={<CTA label={tr('Find a session tonight', 'دوّر جلسة الليلة')} onPress={() => router.push('/sports')} />}>
      <TopBar title={tr('Your streak', 'متتاليتك')} />
      <Row gap={16} style={{ marginTop: 18 }}>
        <View style={[{ width: 84, height: 84, borderRadius: 42, backgroundColor: LIME, alignItems: 'center', justifyContent: 'center' }, glow(LIME, 22)]}>
          <Icon name="fire" size={38} color="#141414" />
        </View>
        <Col gap={2} style={{ flex: 1 }}>
          <Num v={String(streak)} u={tr('days', 'يوم')} size={46} />
          <Label>{tr('Best: 21 days · Ramadan 1447', 'أفضل: ٢١ يوم · رمضان ١٤٤٧')}</Label>
        </Col>
      </Row>
      <Card radius={R.lg} style={{ marginTop: 18, gap: 12, padding: 16 }}>
        <Row style={{ justifyContent: 'space-between' }}><T size={16} w={600}>{tr('Sessions per week', 'الجلسات بالأسبوع')}</T><Label>{tr('Goal 5', 'الهدف ٥')}</Label></Row>
        <Row gap={8} style={{ alignItems: 'flex-end', height: 140 }}>
          {BARS.map((v, i) => {
            const last = i === BARS.length - 1;
            return (
              <Col key={i} gap={6} style={{ flex: 1, alignItems: 'center' }}>
                <View style={[{ width: '100%', height: v * 22, borderRadius: 10, backgroundColor: last ? LIME : c.ink, opacity: last ? 1 : 0.18 + v * 0.1 }, last ? glow(LIME, 10) : null]} />
                <T size={11} sub align="center">{tr(`W${i + 1}`, `أ${AR_DIGITS[i + 1]}`)}</T>
              </Col>
            );
          })}
        </Row>
      </Card>
      <Row wrap style={{ marginTop: 8 }}>
        <Tile label={tr('This month', 'هالشهر')}><Num v="17" u={tr('sessions', 'جلسة')} /></Tile>
        <Tile label={tr('With buddies', 'مع أصحاب')}><Num v="82%" /></Tile>
        <Tile label={tr('Top sport', 'أكثر رياضة')}><Row gap={6}><SportIcon id="padel" size={20} color={c.ink} /><T size={18} w={600}>{tr('Padel', 'بادل')}</T></Row></Tile>
      </Row>
      <View style={{ marginTop: 8 }}><Pill label={tr(`Train tonight to hit ${streak + 1} days`, `تمرّن الليلة وتوصل ${streak + 1} يوم`)} icon={<GDot s={8} />} /></View>
    </Screen>
  );
}
