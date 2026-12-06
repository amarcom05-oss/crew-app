import type { ReactNode } from 'react';
import { Share, View } from 'react-native';
import { router } from 'expo-router';
import Svg, { Circle } from 'react-native-svg';
import { useApp, useL } from '@/store';
import { person } from '@/data';
import { glow, LIME, R, useTheme } from '@/theme';
import { Icon } from '@/icons';
import { Avatar, Btn, Card, Col, CTA, H1, Label, Num, Pill, Row, Screen, T, TopBar } from '@/ui';

function Donut({ filled, n, ink }: { filled: number; n: number; ink: string }) {
  const r = 54, C = 2 * Math.PI * r, seg = C / n, gap = 14;
  return (
    <Svg width={120} height={120} viewBox="0 0 140 140">
      {Array.from({ length: n }).map((_, i) => (
        <Circle key={i} cx={70} cy={70} r={r} fill="none" stroke={i < filled - 1 ? ink : i === filled - 1 ? LIME : 'rgba(142,142,147,0.3)'} strokeWidth={16} strokeLinecap="round"
          strokeDasharray={`${seg - gap} ${C - seg + gap}`} strokeDashoffset={-(i * seg) + C / 4 - gap / 2} />
      ))}
    </Svg>
  );
}

export default function Split() {
  const { tr } = useL();
  const { c } = useTheme();
  const { splitClaimed, set, name } = useApp();
  const filled = splitClaimed ? 4 : 3;
  const member = (av: ReactNode, n: string, s: string) => (
    <Row gap={10}>{av}<Col gap={0}><T size={14} w={600}>{n}</T><Label>{s}</Label></Col></Row>
  );
  return (
    <Screen footer={splitClaimed
      ? <CTA label={tr('Message the group', 'راسل القروب')} onPress={() => router.push({ pathname: '/chat', params: { who: 'p1' } })} />
      : <CTA label={tr('Claim the last share', 'احجز آخر حصة')} onPress={() => set({ splitClaimed: true })} />}>
      <TopBar right={<Btn icon="share" label={tr('Share', 'مشاركة')} solid={false} onPress={() => Share.share({ message: tr('Join our whey split on Crew — 70 SAR a share.', 'انضم لتقسيمة الواي في كرو — ٧٠ ريال للحصة.') })} />} />
      <View style={{ marginTop: 12 }}>
        <H1>{tr('Split a tub', 'قسّم علبة')}</H1>
        <T size={14} sub>{tr('Whey Isolate · 2 kg · Vanilla', 'واي آيزوليت · ٢ كجم · فانيلا')}</T>
      </View>
      <View style={{ marginTop: 14, gap: 8 }}>
        <View style={{ borderRadius: R.lg, overflow: 'hidden', backgroundColor: '#141414', padding: 18, minHeight: 170, justifyContent: 'flex-end', gap: 4 }}>
          <View style={{ position: 'absolute', end: -40, top: -50, width: 220, height: 220, borderRadius: 110, backgroundColor: LIME, opacity: 0.18 }} />
          <View style={{ position: 'absolute', end: 30, top: 24, width: 86, height: 118 }}>
            <View style={{ position: 'absolute', left: 0, right: 0, top: 14, bottom: 0, borderTopLeftRadius: 14, borderTopRightRadius: 14, borderBottomLeftRadius: 22, borderBottomRightRadius: 22, backgroundColor: '#EDEDF0' }} />
            <View style={[{ position: 'absolute', left: -4, right: -4, top: 0, height: 26, borderRadius: 50, backgroundColor: LIME }, glow(LIME, 14)]} />
          </View>
          <T size={38} w={600} color="#FFFFFF">{tr('70 SAR', '٧٠ ريال')}</T>
          <T size={13} color="#98989D">{tr('per share · 16 scoops each', 'للحصة · ١٦ سكوب لكل واحد')}</T>
        </View>
        <Card radius={R.lg} style={{ flexDirection: 'row', alignItems: 'center', gap: 16, padding: 16 }}>
          <View style={{ width: 120, height: 120, alignItems: 'center', justifyContent: 'center' }}>
            <View style={{ position: 'absolute' }}><Donut filled={filled} n={4} ink={c.ink} /></View>
            <Num v={`${filled}/4`} />
          </View>
          <Col gap={10} style={{ flex: 1 }}>
            {member(<Avatar size={30} tone={person('p3').tone} />, tr('Hamad', 'حمد'), tr('Organiser', 'المنظّم'))}
            {member(<Avatar size={30} tone={person('p1').tone} />, tr('Faisal', 'فيصل'), tr('Paid', 'دفع'))}
            {member(<Avatar size={30} tone={person('p2').tone} />, tr('Nawaf', 'نواف'), tr('2h ago', 'قبل ساعتين'))}
            {splitClaimed
              ? member(<Avatar size={30} />, name || tr('You', 'أنت'), tr('Just now', 'الحين'))
              : member(<View style={[{ width: 30, height: 30, borderRadius: 15, backgroundColor: LIME, alignItems: 'center', justifyContent: 'center' }, glow(LIME, 8)]}><Icon name="plus" size={13} stroke={2.6} color="#141414" /></View>, tr('Open share', 'حصة متاحة'), tr('Waiting', 'ننتظر أحد'))}
          </Col>
        </Card>
        <Row wrap>
          <Pill label={tr('Pickup Thu · gym reception', 'الاستلام الخميس · استقبال النادي')} />
          <Pill label={tr('Cash at pickup', 'كاش عند الاستلام')} />
        </Row>
      </View>
    </Screen>
  );
}
