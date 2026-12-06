import { useState } from 'react';
import { Image, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp, useL } from '@/store';
import { openFor, sport, SportId } from '@/data';
import { glow, LIME, useTheme } from '@/theme';
import { SportIcon } from '@/icons';
import { back, Btn, Card, Col, CTA, Label, Pill, Row, Screen, Slots, T } from '@/ui';

export default function SportList() {
  const { tr, rtl } = useL();
  const { c } = useTheme();
  const ins = useSafeAreaInsets();
  const { sport: sid } = useLocalSearchParams<{ sport?: SportId }>();
  const s = sport(sid ?? 'padel');
  const { setDraft, joined, level } = useApp();
  const [day, setDay] = useState(0);
  const [mine, setMine] = useState(false);
  const list = openFor(s.id).filter((x) => !mine || x.level[0] === 'Any level' || x.level[0] === ['New', 'Regular', 'Strong'][level] || x.level[0] === 'B2');
  return (
    <Screen bg={c.bg} footer={<CTA label={tr('Start your own session', 'سوّ جلستك')} dot={false} onPress={() => { setDraft({ sport: s.id }); router.push('/create'); }} />}>
      <View style={{ height: 250, marginHorizontal: -16, marginTop: -(ins.top + 8) }}>
        <Image source={s.img} style={{ position: 'absolute', width: '100%', height: '100%' }} resizeMode="cover" />
        <LinearGradient colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.05)', c.bg]} locations={[0, 0.5, 1]} style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }} />
        <Row style={{ justifyContent: 'space-between', paddingTop: ins.top + 8, paddingHorizontal: 16 }}>
          <Btn icon="back" label={tr('Back', 'رجوع')} onPress={back} />
        </Row>
        <View style={{ alignItems: 'center', gap: 6, marginTop: 30 }}>
          <SportIcon id={s.id} size={40} color="#FFFFFF" thin />
          <T size={24} color="#FFFFFF" align="center" style={{ letterSpacing: rtl ? 0 : 1.5 }}>{rtl ? tr(...s.name) : s.name[0].toUpperCase()}</T>
        </View>
      </View>
      <Row wrap style={{ marginTop: 4 }}>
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
              <View style={[{ paddingVertical: 8, paddingHorizontal: 14, borderRadius: 999, backgroundColor: isIn ? c.card2 : left === 1 ? LIME : c.btn }, left === 1 && !isIn ? glow(LIME, 8) : null]}>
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
