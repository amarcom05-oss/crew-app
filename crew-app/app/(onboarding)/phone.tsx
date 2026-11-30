import { useEffect, useRef, useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { C, F } from '@/theme/tokens';
import { Screen } from '@/components/Screen';
import { IconButton, PillButton, T } from '@/components/ui';
import { Steps } from '@/components/Steps';
import { api } from '@/data/api';
import { useApp } from '@/store/useApp';
import { useT } from '@/i18n';

export default function Phone() {
  const { mode } = useLocalSearchParams<{ mode?: string }>();
  const login = mode === 'login';
  const { t } = useT();
  const setPhone = useApp((s) => s.setPhone);
  const finish = useApp((s) => s.finishOnboarding);
  const [phone, setP] = useState('');
  const [stage, setStage] = useState<'phone' | 'code'>('phone');
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const codeRef = useRef<any>(null);

  const digits = phone.replace(/\D/g, '');
  const valid = digits.length === 9 && digits.startsWith('5');

  const send = async () => {
    setBusy(true); setError('');
    try {
      await api.sendOtp('+966' + digits);
      setPhone('+966' + digits);
      setStage('code'); setCode('');
      setTimeout(() => codeRef.current?.focus(), 200);
    } catch {
      setError(t('Could not send the code. Check your connection and try again.'));
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    if (code.length !== 4) return;
    api.verifyOtp('+966' + digits, code).then((r) => {
      if (!r.ok) { setError(t('That code is not right. Try again.')); setCode(''); return; }
      if (login && r.existing) { finish(); router.replace('/home'); }
      else router.push('/verify');
    });
  }, [code]);

  return (
    <Screen bg={C.white} style={{ paddingHorizontal: 22 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <IconButton name="back" label={t('Back')} bg={C.bg} onPress={() => (stage === 'code' ? setStage('phone') : router.back())} />
        {login ? <View /> : <Steps step={1} />}
        <View style={{ width: 44 }} />
      </View>

      <View style={{ marginTop: 28 }}>
        <T v="h1">{stage === 'phone' ? (login ? t('Welcome') : t("What's your")) : t('Check your')}</T>
        <T v="h1" color="#A5A8AE">{stage === 'phone' ? (login ? t('back.') : t('number?')) : t('messages.')}</T>
        <T v="body" color={C.mute} style={{ marginTop: 10 }}>
          {stage === 'phone' ? t("We'll text you a 4-digit code. No spam.") : t('We sent a code to {num}', { num: `+966 ${digits.slice(0, 2)} ••• ${digits.slice(5)}` })}
        </T>
      </View>

      {stage === 'phone' ? (
        <View style={{ marginTop: 28, height: 84, borderRadius: 28, backgroundColor: C.bg, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, gap: 12, direction: 'ltr' }}>
          <View style={{ backgroundColor: C.white, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 10 }}><T v="label" style={{ textAlign: 'left' }}>SA +966</T></View>
          <TextInput
            accessibilityLabel={t('Phone number')} value={phone} onChangeText={setP} keyboardType="number-pad" maxLength={11} autoFocus
            placeholder="5X XXX XXXX" placeholderTextColor="#B4B7BE" textContentType="telephoneNumber" autoComplete="tel"
            style={{ flex: 1, fontFamily: F.semibold, fontSize: 26, letterSpacing: 1, color: C.ink, textAlign: 'left', writingDirection: 'ltr' }} />
        </View>
      ) : (
        <Pressable onPress={() => codeRef.current?.focus()} style={{ marginTop: 28, flexDirection: 'row', gap: 10, direction: 'ltr' }}>
          {[0, 1, 2, 3].map((i) => (
            <View key={i} style={{ flex: 1, height: 84, borderRadius: 24, backgroundColor: code[i] ? C.ink : C.bg, alignItems: 'center', justifyContent: 'center', borderWidth: code.length === i ? 2 : 0, borderColor: C.blue }}>
              <T v="h1" color={C.white} style={{ textAlign: 'center' }}>{code[i] ?? ''}</T>
            </View>
          ))}
          <TextInput ref={codeRef} value={code} onChangeText={(v) => { setError(''); setCode(v.replace(/\D/g, '').slice(0, 4)); }} keyboardType="number-pad" textContentType="oneTimeCode" autoComplete="sms-otp"
            accessibilityLabel={t('Verification code')} style={{ position: 'absolute', opacity: 0, width: 1, height: 1 }} />
        </Pressable>
      )}

      {error ? <T v="small" color={C.danger} style={{ marginTop: 12 }}>{error}</T> : null}

      <View style={{ marginTop: 28 }}>
        {stage === 'phone'
          ? <PillButton label={busy ? t('Sending…') : t('Send code')} disabled={!valid || busy} onPress={send} />
          : <PillButton label={t('Resend code')} tone="ghost" icon={null} disabled={busy} onPress={send} />}
      </View>
      <T v="small" color={C.mute} style={{ marginTop: 16, textAlign: 'center' }}>{t('Saudi numbers only for now. Your number is never shown to members.')}</T>
      <T v="tiny" color={C.mute} style={{ marginTop: 18, textAlign: 'center', lineHeight: 18 }}>
        {t('By continuing, you agree to our')}{' '}
        <T v="tiny" color={C.ink} style={{ textDecorationLine: 'underline' }} onPress={() => router.push({ pathname: '/legal', params: { doc: 'terms' } })}>{t('Terms of Use')}</T>
        {' '}{t('and')}{' '}
        <T v="tiny" color={C.ink} style={{ textDecorationLine: 'underline' }} onPress={() => router.push({ pathname: '/legal', params: { doc: 'privacy' } })}>{t('Privacy Policy')}</T>
      </T>
    </Screen>
  );
}
