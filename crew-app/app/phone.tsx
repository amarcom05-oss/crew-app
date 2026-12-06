import { useState } from 'react';
import { TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useApp, useL } from '@/store';
import { useTheme } from '@/theme';
import { CTA, H1, Lead, Press, Screen, Steps, T, TopBar, useType } from '@/ui';

export default function Phone() {
  const { tr } = useL();
  const { c } = useTheme();
  const type = useType();
  const set = useApp((s) => s.set);
  const [num, setNum] = useState(useApp.getState().phone);
  const digits = num.replace(/\D/g, '');
  const ok = /^5\d{8}$/.test(digits);
  return (
    <Screen footer={<CTA label={tr('Send code', 'أرسل الكود')} disabled={!ok} onPress={() => { set({ phone: digits }); router.push('/otp'); }} />}>
      <TopBar />
      <View style={{ marginTop: 14 }}><Steps n={1} /></View>
      <View style={{ marginTop: 24 }}>
        <H1>{tr("What's your number?", 'وش رقم جوالك؟')}</H1>
        <Lead>{tr("We'll text you a 4-digit code. Your number is never shown to anyone.", 'بنرسل لك كود من ٤ أرقام، ورقمك ما يطلع لأحد.')}</Lead>
      </View>
      {/* phone numbers always read left to right */}
      <View style={{ marginTop: 22, flexDirection: 'row', gap: 8, direction: 'ltr' }}>
        <View style={{ paddingVertical: 16, paddingHorizontal: 16, borderRadius: 18, backgroundColor: c.card, justifyContent: 'center' }}>
          <T size={18} w={600} align="left">🇸🇦 +966</T>
        </View>
        <View style={{ flex: 1, borderRadius: 18, backgroundColor: c.card, borderWidth: 2, borderColor: c.ink, paddingHorizontal: 16, justifyContent: 'center' }}>
          <TextInput
            accessibilityLabel={tr('Mobile number', 'رقم الجوال')}
            value={num}
            onChangeText={(v) => setNum(v.replace(/[^\d ]/g, '').slice(0, 11))}
            placeholder="5X XXX XXXX"
            placeholderTextColor={c.sub}
            keyboardType="number-pad"
            autoFocus
            style={[type(18, 600), { color: c.ink, paddingVertical: 14, textAlign: 'left', writingDirection: 'ltr' }]}
          />
        </View>
      </View>
      <Press onPress={() => router.push('/legal')} style={{ marginTop: 16 }}>
        <T size={13} sub>{tr('By continuing you agree to our Terms and Privacy Policy.', 'بالمتابعة توافق على الشروط وسياسة الخصوصية.')} <T size={13} w={600}>{tr('Read them', 'اقرأها')}</T></T>
      </Press>
    </Screen>
  );
}
