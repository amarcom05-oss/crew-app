import { Image, View } from 'react-native';
import { router } from 'expo-router';
import { useApp, useL } from '@/store';
import { sport } from '@/data';
import { CTA, GDot, H1, Lead, Row, Screen, Seg, T } from '@/ui';
import { useTheme } from '@/theme';

const TILES = [
  { id: 'padel' as const, l: 8, t: 40, w: 150, h: 200, r: '-8deg' },
  { id: 'tennis' as const, l: 110, t: 0, w: 150, h: 210, r: '4deg' },
  { id: 'football' as const, l: 210, t: 64, w: 140, h: 190, r: '10deg' },
];

export default function Welcome() {
  const { tr, rtl } = useL();
  const { c } = useTheme();
  const set = useApp((s) => s.set);
  return (
    <Screen footer={<CTA label={tr('Get started', 'ابدأ')} onPress={() => router.push('/phone')} secondary={tr('I already have an account', 'عندي حساب من قبل')} onSecondary={() => router.push('/phone')} />}>
      <Row style={{ justifyContent: 'space-between' }}>
        <Row gap={10}>
          <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: c.btn, alignItems: 'center', justifyContent: 'center' }}><GDot s={12} /></View>
          <T size={20} w={600}>{tr('Crew', 'كرو')}</T>
        </Row>
        <View style={{ width: 176 }}>
          <Seg items={['English', 'العربية']} value={rtl ? 1 : 0} onChange={(i) => set({ lang: i ? 'ar' : 'en' })} />
        </View>
      </Row>
      {/* photo tiles stay in the same place in both languages */}
      <View style={{ height: 290, marginTop: 28, direction: 'ltr' }}>
        {TILES.map((x) => (
          <View key={x.id} style={{ position: 'absolute', left: x.l, top: x.t, width: x.w, height: x.h, borderRadius: 30, overflow: 'hidden', transform: [{ rotate: x.r }], shadowColor: '#000', shadowOpacity: 0.18, shadowRadius: 20, shadowOffset: { width: 0, height: 14 }, elevation: 6, backgroundColor: c.card }}>
            <Image source={sport(x.id).img} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
          </View>
        ))}
      </View>
      <View style={{ marginTop: 20 }}>
        <H1 size={36}>{tr('Train together.\nNever alone.', 'تمرّن مع شلّتك.\nلا تتمرّن لحالك.')}</H1>
        <Lead>{tr('Find a gym buddy or a full crew for padel, football, runs and more — same gender, near you.', 'دوّر على أحد يتمرّن معك أو شلّة كاملة للبادل والكورة والمشي وغيرها — من نفس جنسك وقريبين منك.')}</Lead>
      </View>
    </Screen>
  );
}
