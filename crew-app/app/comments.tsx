import { useState } from 'react';
import { KeyboardAvoidingView, Platform, TextInput, View } from 'react-native';
import { useApp, useL } from '@/store';
import { COMMENTS, person, B } from '@/data';
import { useTheme } from '@/theme';
import { Avatar, back, Btn, Col, Row, Sheet, T, useType } from '@/ui';

export default function Comments() {
  const { tr } = useL();
  const { c } = useTheme();
  const type = useType();
  const name = useApp((s) => s.name);
  const [list, setList] = useState<{ who: string; text: B; ago: B; mine?: boolean }[]>(COMMENTS);
  const [text, setText] = useState('');
  const send = () => {
    if (!text.trim()) return;
    setList([...list, { who: 'me', text: [text.trim(), text.trim()], ago: ['now', 'الحين'], mine: true }]);
    setText('');
  };
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Sheet>
        <Row style={{ justifyContent: 'space-between' }}>
          <T size={18} w={600}>{tr(`${list.length + 9} comments`, `${list.length + 9} تعليق`)}</T>
          <Btn icon="x" label={tr('Close', 'إغلاق')} size={40} solid={false} onPress={back} />
        </Row>
        <View>
          {list.map((m, i) => (
            <Row key={i} gap={10} style={{ alignItems: 'flex-start', paddingVertical: 8 }}>
              <Avatar size={36} tone={m.mine ? undefined : person(m.who).tone} />
              <Col gap={2} style={{ flex: 1 }}>
                <T size={14} w={600}>{m.mine ? name || tr('You', 'أنت') : tr(...person(m.who).name)} <T size={14} sub>· {tr(...m.ago)}</T></T>
                <T size={15}>{tr(...m.text)}</T>
              </Col>
            </Row>
          ))}
        </View>
        <Row>
          <TextInput value={text} onChangeText={setText} onSubmitEditing={send} returnKeyType="send" placeholder={tr('Add a comment', 'اكتب تعليق')} placeholderTextColor={c.sub}
            style={[type(15), { flex: 1, color: c.ink, backgroundColor: c.card, borderRadius: 999, paddingHorizontal: 18, paddingVertical: 12 }]} />
          <Btn icon="send" label={tr('Send', 'إرسال')} onPress={send} />
        </Row>
      </Sheet>
    </KeyboardAvoidingView>
  );
}
