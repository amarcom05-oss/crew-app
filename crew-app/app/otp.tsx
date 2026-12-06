import { useEffect, useRef, useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useApp, useL } from '@/store';
import { useTheme } from '@/theme';
import { CTA, H1, Lead, Press, Row, Screen, Steps, T, TopBar } from '@/ui';

export default function Otp() {
  const { tr } = useL();
  const { c } = useTheme();
  const phone = useApp((s) => s.phone);
  const [code, setCode] = useState('');
  const [left, setLeft] = useState(30);
  const input = useRef<TextInput>(null);
  useEffect(() => {
    const id = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);
  const pretty = `+966 ${phone.slice(0, 2)} ${phone.slice(2, 5)} ${phone.slice(5)}`;
  return (
    <Screen footer={<CTA label={tr('Verify', 'تحقّق')} disabled={code.length < 4} onPress={() => router.push('/safety')} />}>
      <TopBar />
      <View style={{ marginTop: 14 }}><Steps n={1} /></View>
      <View style={{ marginTop: 24 }}>
        <H1>{tr('Enter the code', 'دخّل الكود')}</H1>
        <Lead>{tr('Sent to ', 'أرسلناه على ')}{'⁦'}{pretty}{'⁩'}</Lead>
      </View>
      <Pressable onPress={() => input.current?.focus()} style={{ marginTop: 24, flexDirection: 'row', gap: 10, direction: 'ltr' }}>
        {[0, 1, 2, 3].map((i) => (
          <View key={i} style={{ flex: 1, paddingVertical: 18, borderRadius: 18, backgroundColor: c.card, borderWidth: 2, borderColor: i === code.length ? c.ink : 'transparent', alignItems: 'center' }}>
            <T size={28} w={600} align="center">{code[i] ?? ' '}</T>
          </View>
        ))}
      </Pressable>
      <TextInput ref={input} value={code} onChangeText={(v) => setCode(v.replace(/\D/g, '').slice(0, 4))} keyboardType="number-pad" autoFocus textContentType="oneTimeCode" autoComplete="sms-otp" style={{ position: 'absolute', opacity: 0, height: 1, width: 1 }} />
      <Row style={{ marginTop: 18, justifyContent: 'space-between' }}>
        <T size={14} sub>{tr("Didn't get it?", 'ما وصلك؟')}</T>
        <Press disabled={left > 0} onPress={() => setLeft(30)}>
          <T size={14} w={600}>{left > 0 ? tr(`Resend in 0:${String(left).padStart(2, '0')}`, `نرسله مرة ثانية بعد 0:${String(left).padStart(2, '0')}`) : tr('Resend code', 'أرسل الكود مرة ثانية')}</T>
        </Press>
      </Row>
    </Screen>
  );
}
