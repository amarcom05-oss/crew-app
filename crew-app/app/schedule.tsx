import { View } from 'react-native';
import { router } from 'expo-router';
import { useApp, useL, Slot } from '@/store';
import { GYMS, WEEK } from '@/data';
import { useTheme } from '@/theme';
import { Icon } from '@/icons';
import { Card, Col, CTA, H1, Label, Press, Row, Screen, Steps, T, Toggle, TopBar } from '@/ui';

const SLOTS: { id: Slot; n: [string, string]; h: [string, string] }[] = [
  { id: 'morning', n: ['Morning', 'الصباح'], h: ['5–9 am', '٥–٩ ص'] },
  { id: 'afternoon', n: ['Afternoon', 'الظهر'], h: ['12–4 pm', '١٢–٤ م'] },
  { id: 'evening', n: ['Evening', 'المساء'], h: ['7–10 pm', '٧–١٠ م'] },
  { id: 'late', n: ['Late night', 'آخر الليل'], h: ['10 pm–1 am', '١٠ م–١ ص'] },
];

export default function Schedule() {
  const { tr } = useL();
  const { c } = useTheme();
  const st = useApp();
  const finish = () => { st.set({ onboarded: true }); router.replace('/home'); };
  return (
    <Screen footer={<CTA label={tr('Finish', 'يلا نبدأ')} disabled={!st.days.length} onPress={finish} />}>
      <TopBar />
      <View style={{ marginTop: 14 }}><Steps n={4} /></View>
      <View style={{ marginTop: 22 }}><H1>{tr('When do you train?', 'متى تتمرّن؟')}</H1></View>
      <Row gap={6} style={{ marginTop: 16 }}>
        {WEEK.map((d, i) => {
          const on = st.days.includes(i);
          return (
            <Press key={i} label={tr(...d)} onPress={() => st.toggle('days', i)} style={{ flex: 1, aspectRatio: 1, borderRadius: 999, backgroundColor: on ? c.btn : c.card, alignItems: 'center', justifyContent: 'center' }}>
              <T size={15} w={600} color={on ? '#FFFFFF' : c.ink} align="center">{tr(...d)}</T>
            </Press>
          );
        })}
      </Row>
      <Row wrap style={{ marginTop: 14 }}>
        {SLOTS.map((s) => {
          const on = st.slot === s.id;
          return (
            <Press key={s.id} label={tr(...s.n)} onPress={() => st.set({ slot: s.id })} style={{ flexGrow: 1, flexBasis: 140, borderRadius: 22, paddingVertical: 13, paddingHorizontal: 16, backgroundColor: on ? c.btn : c.card, gap: 2 }}>
              <T size={16} w={600} color={on ? '#FFFFFF' : c.ink}>{tr(...s.n)}</T>
              <T size={12} color={on ? 'rgba(255,255,255,0.7)' : c.sub}>{tr(...s.h)}</T>
            </Press>
          );
        })}
      </Row>
      <Card radius={22} onPress={() => st.set({ gym: (st.gym + 1) % GYMS.length })} style={{ marginTop: 14, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Icon name="pin" color={c.ink} />
        <Col gap={2} style={{ flex: 1 }}>
          <T size={16} w={600}>{tr(...GYMS[st.gym])}</T>
          <Label>{tr('Your main gym · tap to change', 'ناديك الأساسي · اضغط للتغيير')}</Label>
        </Col>
        <Icon name="next" color={c.sub} />
      </Card>
      <Card radius={22} style={{ marginTop: 8, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Col gap={2} style={{ flex: 1 }}>
          <T size={16} w={600}>{tr('Ramadan mode', 'وضع رمضان')}</T>
          <Label>{tr('Shift sessions to after iftar', 'نخلّي الجلسات بعد الفطور')}</Label>
        </Col>
        <Toggle value={st.ramadan} onChange={(v) => st.set({ ramadan: v })} label={tr('Ramadan mode', 'وضع رمضان')} />
      </Card>
    </Screen>
  );
}
