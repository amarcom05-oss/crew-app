import { useEffect, useRef } from 'react';
import { Animated, Linking, Platform, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useApp, useL } from '@/store';
import { openById, sport, VENUES } from '@/data';
import { glow, LIME, R, useTheme } from '@/theme';
import { Icon, SportIcon } from '@/icons';
import { Btn, Card, Col, Court, CTA, H1, Label, Pill, Row, Screen, Slots, T } from '@/ui';

export default function Booked() {
  const { tr } = useL();
  const { c } = useTheme();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const s = openById(id ?? 's1');
  const sp = sport(s.sport);
  const pop = useRef(new Animated.Value(0.4)).current;
  useEffect(() => {
    Animated.spring(pop, { toValue: 1, friction: 4, useNativeDriver: true }).start();
    const st = useApp.getState();
    if (!st.joined.includes(s.id)) st.set({ joined: [...st.joined, s.id] });
  }, []);
  const maps = () => {
    const q = encodeURIComponent(`${VENUES[0].name[0]}, Riyadh`);
    Linking.openURL(Platform.OS === 'ios' ? `http://maps.apple.com/?q=${q}` : `geo:0,0?q=${q}`).catch(() => {});
  };
  return (
    <Screen footer={<CTA label={tr('Open crew chat', 'افتح محادثة الشلّة')} onPress={() => router.replace({ pathname: '/chat', params: { who: s.host, group: '1' } })} />}>
      <Row style={{ justifyContent: 'flex-end' }}><Btn icon="x" label={tr('Close', 'إغلاق')} solid={false} onPress={() => router.navigate('/home')} /></Row>
      <View style={{ marginTop: 14, alignItems: 'center', gap: 10 }}>
        <Animated.View style={[{ width: 96, height: 96, borderRadius: 48, backgroundColor: LIME, alignItems: 'center', justifyContent: 'center', transform: [{ scale: pop }] }, glow(LIME, 30)]}>
          <Icon name="check" size={44} stroke={2.4} color="#141414" />
        </Animated.View>
        <H1 align="center">{tr("You're in!", 'تم الحجز!')}</H1>
        <T size={15} sub align="center">{tr('The host and the crew know you’re coming.', 'المنظّم والشلّة عرفوا إنك جاي.')}</T>
      </View>
      <Card radius={R.lg} style={{ marginTop: 20, flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16 }}>
        {s.sport === 'padel' ? <Court w={92} h={58} /> : <View style={{ width: 58, height: 58, borderRadius: 18, backgroundColor: sp.color, alignItems: 'center', justifyContent: 'center' }}><SportIcon id={s.sport} size={30} color="#FFFFFF" /></View>}
        <Col gap={4} style={{ flex: 1 }}>
          <Label>{tr(...sp.name)}</Label>
          <T size={20} w={600}>{tr(...s.time)}</T>
          <Slots f={Math.min(s.filled + 1, s.size)} n={s.size} color={sp.color} />
        </Col>
      </Card>
      <Row style={{ marginTop: 8 }}>
        <Card onPress={maps} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 }}><Icon name="pin" color={c.ink} /><T size={15} w={600}>{tr('Directions', 'الاتجاهات')}</T></Card>
        <Card onPress={() => router.push('/mysessions')} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 }}><Icon name="cal" color={c.ink} /><T size={15} w={600}>{tr('My sessions', 'جلساتي')}</T></Card>
      </Row>
      <View style={{ marginTop: 8 }}><Pill label={tr("Can't make it? Cancel 3 hours before", 'ما تقدر تجي؟ اعتذر قبلها بـ٣ ساعات')} icon={<Icon name="info" size={16} color={c.ink} />} /></View>
    </Screen>
  );
}
