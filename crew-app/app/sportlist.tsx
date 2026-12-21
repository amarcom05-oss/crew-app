import { useState } from 'react';
import { View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useApp, useL } from '@/store';
import { openFor, sport, SportId } from '@/data';
import { PAL, useTheme } from '@/theme';
import { SportBanner } from '@/banners';
import { back, Btn, Card, Col, CTA, Label, Pill, Row, Screen, Slots, T } from '@/ui';

export default function SportList() {
  const { tr, rtl } = useL();
  const { c } = useTheme();
  const [w, setW] = useState(0);
  const { sport: sid } = useLocalSearchParams<{ sport?: SportId }>();
  const s = sport(sid ?? 'padel');
  const { setDraft, joined, level } = useApp();
  const [day, setDay] = useState(0);
  const [mine, setMine] = useState(false);
  const list = openFor(s.id).filter((x) => !mine || x.level[0] === 'Any level' || x.level[0] === ['New', 'Regular', 'Strong'][level] || x.level[0] === 'B2');
  return (
    <Screen bg={c.bg} footer={<CTA label={tr('Start your own session', 'سوّ جلستك')} onPress={() => { setDraft({ sport: s.id }); router.push('/create'); }} />}>
      <Row style={{ justifyContent: 'space-between', minHeight: 48 }}>
        <Btn icon="back" label={tr('Back', 'رجوع')} onPress={back} />
      </Row>
      {/* one banner template for every sport: its court, its colours, the ball rallying */}
      <View style={{ marginTop: 14 }} onLayout={(e) => setW(e.nativeEvent.layout.width)}>
        {w ? <SportBanner sport={s.id} title={tr(...s.name)} sub={tr(`${list.length} sessions near you tonight`, `${String(list.length).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d])} جلسات قريبة منك الليلة`)} width={w} rtl={rtl} /> : <View style={{ height: 236 }} />}
      </View>
      <Row wrap style={{ marginTop: 16 }}>
        {[tr('Tonight', 'الليلة'), tr('Tomorrow', 'بكرة'), tr('Weekend', 'الويكند')].map((x, i) => <Pill key={i} label={x} on={day === i} onPress={() => setDay(i)} />)}
        <Pill label={tr('My level', 'مستواي')} on={mine} onPress={() => setMine(!mine)} />
      </Row>
      <View style={{ marginTop: 12, gap: 8 }}>
        {list.map((x) => {
          const left = x.size - x.filled;
          const isIn = joined.includes(x.id);
          return (
            <Card key={x.id} radius={26} onPress={() => router.push({ pathname: '/session', params: { id: x.id } })} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Col gap={4} style={{ flex: 1 }}>
                <T size={19} w={600}>{tr(...x.time)}</T>
                <Label>{tr(...x.where)}</Label>
                <Row style={{ marginTop: 2 }}><Slots f={x.filled + (isIn ? 1 : 0)} n={x.size} color={s.color} s={10} /><Label>{tr(...x.level)}</Label></Row>
              </Col>
              <View style={[{ paddingVertical: 8, paddingHorizontal: 14, borderRadius: 999, backgroundColor: isIn ? c.card2 : left === 1 ? PAL.mint : c.btn }]}>
                <T size={13} w={600} color={isIn ? c.ink : left === 1 ? '#141414' : '#FFFFFF'} align="center">{isIn ? tr("You're in", 'محجوز') : left === 1 ? tr('1 left', 'باقي ١') : tr('Join', 'انضم')}</T>
              </View>
            </Card>
          );
        })}
        {!list.length ? <T sub align="center" style={{ marginTop: 20 }}>{tr('Nothing at your level yet — start one!', 'ما فيه شي بمستواك للحين — سوّ وحدة!')}</T> : null}
      </View>
    </Screen>
  );
}
