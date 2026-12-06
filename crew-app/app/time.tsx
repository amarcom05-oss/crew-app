import { router } from 'expo-router';
import { View } from 'react-native';
import { useApp, useL } from '@/store';
import { DAYS, TIMES } from '@/data';
import { useTheme } from '@/theme';
import { back, Col, CTA, Label, Pill, Press, Row, Sheet, T, Toggle } from '@/ui';

export default function Time() {
  const { tr } = useL();
  const { c } = useTheme();
  const { draft, setDraft, ramadan, set } = useApp();
  return (
    <Sheet>
      <T size={20} w={600}>{tr('Pick a time', 'اختر الوقت')}</T>
      <Row wrap>{DAYS.map((d, i) => <Pill key={i} label={tr(...d)} on={draft.day === i} onPress={() => setDraft({ day: i })} />)}</Row>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {TIMES.map((x, i) => {
          const on = draft.time === i;
          return (
            <Press key={i} label={tr(...x)} onPress={() => setDraft({ time: i })} style={{ width: '31.5%', paddingVertical: 13, borderRadius: 18, backgroundColor: on ? c.btn : c.card, alignItems: 'center' }}>
              <T size={15} w={600} color={on ? '#FFFFFF' : c.ink} align="center">{tr(...x)}</T>
            </Press>
          );
        })}
      </View>
      <Row style={{ justifyContent: 'space-between', paddingHorizontal: 2 }}>
        <Col gap={0} style={{ flex: 1 }}><T size={15} w={600}>{tr('After iftar', 'بعد الفطور')}</T><Label>{ramadan ? tr('Ramadan mode is on', 'وضع رمضان شغّال') : tr('Ramadan mode is off', 'وضع رمضان طافي')}</Label></Col>
        <Toggle value={ramadan} onChange={(v) => set({ ramadan: v })} label={tr('After iftar', 'بعد الفطور')} />
      </Row>
      <CTA label={tr('Set time', 'اعتمد الوقت')} dot={false} onPress={() => (router.canGoBack() ? back() : router.replace('/create'))} />
    </Sheet>
  );
}
