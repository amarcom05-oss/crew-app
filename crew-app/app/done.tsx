import { useState } from 'react';
import { View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useApp, useL } from '@/store';
import { openById, person, sport } from '@/data';
import { glow, LIME, R, useTheme } from '@/theme';
import { Icon } from '@/icons';
import { Avatar, Btn, Card, CTA, H1, Num, Pill, Row, Screen, T, Tile, Toggle } from '@/ui';

const TAGS: [string, string][] = [['On time', 'ملتزم بالوقت'], ['Good spotter', 'سبوتر ممتاز'], ['Motivating', 'يحمّس'], ['Knows the moves', 'فاهم التمارين'], ['Fun', 'رايق']];

export default function Done() {
  const { tr } = useL();
  const { c } = useTheme();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const s = openById(id ?? 's1');
  const host = person(s.host);
  const { crew, toggle, streak, set } = useApp();
  const [tags, setTags] = useState<number[]>([0]);
  const [add, setAdd] = useState(!crew.includes(host.id));
  const finish = () => {
    if (add && !crew.includes(host.id)) toggle('crew', host.id);
    set({ streak: streak + 1 });
    router.navigate('/home');
  };
  return (
    <Screen footer={<CTA label={tr('Done', 'تم')} onPress={finish} />}>
      <Row style={{ justifyContent: 'flex-end' }}><Btn icon="x" label={tr('Close', 'إغلاق')} solid={false} onPress={() => router.navigate('/home')} /></Row>
      <View style={{ marginTop: 10, alignItems: 'center', gap: 10 }}>
        <View style={[{ width: 96, height: 96, borderRadius: 48, backgroundColor: LIME, alignItems: 'center', justifyContent: 'center' }, glow(LIME, 30)]}><Icon name="check" size={44} stroke={2.4} color="#141414" /></View>
        <H1 align="center">{tr('Nice session!', 'جلسة ممتازة!')}</H1>
        <T size={15} sub align="center">{tr(`${sport(s.sport).name[0]} with ${host.name[0]} and the crew`, `${sport(s.sport).name[1]} مع ${host.name[1]} والشلّة`)}</T>
      </View>
      <Row wrap style={{ marginTop: 18, justifyContent: 'center' }}>
        <Tile label={tr('Time', 'المدة')}><Num v="90" u={tr('min', 'دقيقة')} /></Tile>
        <Tile label={tr('Streak', 'متتالية')}><Num v={String(streak + 1)} u={tr('days', 'يوم')} /></Tile>
        <Tile label={tr('Points', 'النقاط')}><Num v="+40" /></Tile>
      </Row>
      <Card radius={26} style={{ marginTop: 18, gap: 12, padding: 16 }}>
        <Row gap={10}><Avatar size={40} tone={host.tone} /><T size={16} w={600}>{tr(`How was ${host.name[0]}?`, `كيف كان ${host.name[1]}؟`)}</T></Row>
        <Row wrap>{TAGS.map((x, i) => <Pill key={i} label={tr(...x)} on={tags.includes(i)} style={tags.includes(i) ? undefined : { backgroundColor: c.card2 }} onPress={() => setTags(tags.includes(i) ? tags.filter((t) => t !== i) : [...tags, i])} />)}</Row>
        <Row style={{ justifyContent: 'space-between' }}>
          <T size={15} style={{ flex: 1 }}>{tr(`Add ${host.name[0]} to your crew`, `أضف ${host.name[1]} لشلّتك`)}</T>
          <Toggle value={add} onChange={setAdd} label={tr('Add to crew', 'أضف للشلّة')} />
        </Row>
      </Card>
      <View style={{ borderRadius: R.md }} />
    </Screen>
  );
}
