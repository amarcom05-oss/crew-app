import { useState } from 'react';
import { Alert, TextInput, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useApp, useL } from '@/store';
import { useTheme } from '@/theme';
import { back, Card, CTA, H1, Label, Lead, Pill, Row, Screen, T, Toggle, TopBar, useType } from '@/ui';

const REASONS: [string, string][] = [['Fake account', 'حساب وهمي'], ['Not the same gender', 'مو من نفس الجنس'], ['Rude or harassing', 'مزعج أو يتحرّش'], ["Didn't show up", 'ما حضر'], ['Selling or spam', 'بيع أو سبام'], ['App bug', 'مشكلة في التطبيق']];

export default function Problem() {
  const { tr } = useL();
  const { c } = useTheme();
  const type = useType();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { blocked, set } = useApp();
  const [reason, setReason] = useState<number | null>(null);
  const [details, setDetails] = useState('');
  const [block, setBlock] = useState(!!id);
  const send = () => {
    if (block && id && !blocked.includes(id)) set({ blocked: [...blocked, id] });
    // TODO(backend): POST /reports { userId: id, reason, details }
    Alert.alert(tr('Report sent', 'وصلنا البلاغ'), tr('Thanks. Our team reviews it within 24 hours.', 'شكرًا لك، فريقنا يراجعه خلال ٢٤ ساعة.'), [{ text: tr('OK', 'تمام'), onPress: back }]);
  };
  return (
    <Screen footer={<CTA label={tr('Send report', 'أرسل البلاغ')} dot={false} disabled={reason === null} onPress={send} />}>
      <TopBar title={tr('Report', 'بلاغ')} />
      <View style={{ marginTop: 16 }}>
        <H1 size={30}>{tr('What happened?', 'وش صار؟')}</H1>
        <Lead>{tr('Reports are private. We review every one within 24 hours.', 'البلاغات سرّية، ونراجع كل بلاغ خلال ٢٤ ساعة.')}</Lead>
      </View>
      <Row wrap style={{ marginTop: 16 }}>{REASONS.map((r, i) => <Pill key={i} label={tr(...r)} on={reason === i} onPress={() => setReason(i)} />)}</Row>
      <Card style={{ marginTop: 14, gap: 6 }}>
        <Label>{tr('Tell us more (optional)', 'زودنا بالتفاصيل (اختياري)')}</Label>
        <TextInput value={details} onChangeText={setDetails} multiline placeholder={tr('Add details…', 'أضف تفاصيل…')} placeholderTextColor={c.sub} style={[type(15), { color: c.ink, minHeight: 90, textAlignVertical: 'top' }]} />
      </Card>
      {id ? (
        <Row style={{ marginTop: 10, justifyContent: 'space-between', paddingHorizontal: 2 }}>
          <T size={15} style={{ flex: 1 }}>{tr('Also block this person', 'احظره بعد')}</T>
          <Toggle value={block} onChange={setBlock} />
        </Row>
      ) : null}
    </Screen>
  );
}
