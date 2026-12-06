import { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { useApp, useL } from '@/store';
import { GREEN, glow, LIME, R, useTheme } from '@/theme';
import { Icon } from '@/icons';
import { Card, Col, CTA, GDot, Label, Num, Pill, Press, Row, Screen, Stepper, T, Tile, TopBar } from '@/ui';

const PRODUCTS: [string, string][] = [['Whey Isolate · 2 kg', 'واي آيزوليت · ٢ كجم'], ['Creatine · 500 g', 'كرياتين · ٥٠٠ جم'], ['Pre-workout · 30 servings', 'بري ورك أوت · ٣٠ حصة']];
const PRICES = [280, 120, 160];
const FLAVOURS: [string, string][] = [['Vanilla', 'فانيلا'], ['Chocolate', 'شوكولاتة'], ['Unflavoured', 'بدون نكهة']];
const toAr = (n: number) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);

export default function NewSplit() {
  const { tr } = useL();
  const { c } = useTheme();
  const set = useApp((s) => s.set);
  const [p, setP] = useState(0);
  const [shares, setShares] = useState(4);
  const [flavour, setFlavour] = useState(0);
  const each = Math.round(PRICES[p] / shares);
  const post = () => { set({ mySplit: { shares, flavour }, splitClaimed: false }); router.replace('/split'); };
  return (
    <Screen footer={<CTA label={tr('Post split', 'انشر التقسيمة')} onPress={post} />}>
      <TopBar title={tr('Start a split', 'ابدأ تقسيمة')} />
      <Press onPress={() => setP((p + 1) % PRODUCTS.length)} style={{ marginTop: 16, borderRadius: R.lg, backgroundColor: '#141414', padding: 18, flexDirection: 'row', alignItems: 'center', gap: 16 }}>
        <View style={{ width: 66, height: 88 }}>
          <View style={{ position: 'absolute', left: 0, right: 0, top: 12, bottom: 0, borderRadius: 14, backgroundColor: '#EDEDF0' }} />
          <View style={[{ position: 'absolute', left: -3, right: -3, top: 0, height: 22, borderRadius: 40, backgroundColor: LIME }, glow(LIME, 12)]} />
        </View>
        <Col gap={4} style={{ flex: 1 }}>
          <T size={13} color="#98989D">{tr('What are you splitting?', 'وش بتقسم؟')}</T>
          <T size={20} w={600} color="#FFFFFF">{tr(...PRODUCTS[p])}</T>
          <T size={13} color={LIME}>{tr('Tap to change', 'اضغط للتغيير')}</T>
        </Col>
      </Press>
      <View style={{ marginTop: 8, gap: 8 }}>
        <Row>
          <Tile label={tr('Total price', 'السعر كامل')}><Num v={tr(`${PRICES[p]} SAR`, `${toAr(PRICES[p])} ريال`)} size={22} /></Tile>
          <Tile label={tr('Each pays', 'كل واحد يدفع')}><Num v={tr(`${each} SAR`, `${toAr(each)} ريال`)} size={22} /></Tile>
        </Row>
        <Card style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Col gap={0}><T size={16} w={600}>{tr('Shares', 'عدد الحصص')}</T><Label>{tr('Including yours', 'مع حصتك')}</Label></Col>
          <Stepper value={shares} onChange={setShares} min={2} max={8} />
        </Card>
        {p === 0 ? (
          <Card style={{ gap: 8 }}>
            <Label>{tr('Flavour', 'النكهة')}</Label>
            <Row wrap>{FLAVOURS.map((f, i) => <Pill key={i} label={tr(...f)} on={flavour === i} onPress={() => setFlavour(i)} />)}</Row>
          </Card>
        ) : null}
        <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Icon name="pin" color={c.ink} />
          <Col gap={0} style={{ flex: 1 }}><T size={16} w={600}>{tr('Pickup: gym reception', 'الاستلام: استقبال النادي')}</T><Label>{tr('Thursday after 6 pm', 'الخميس بعد ٦ م')}</Label></Col>
        </Card>
        <Pill label={tr('Only people at your gym can join', 'بس ناس ناديك يقدرون ينضمون')} icon={<GDot c={GREEN} s={8} />} />
      </View>
    </Screen>
  );
}
