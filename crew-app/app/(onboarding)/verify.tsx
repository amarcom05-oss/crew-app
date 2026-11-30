import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Image, Linking, View } from 'react-native';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import Svg, { Circle } from 'react-native-svg';
import { C } from '@/theme/tokens';
import { Screen } from '@/components/Screen';
import { Steps } from '@/components/Steps';
import { Icon } from '@/components/Icon';
import { IconButton, PillButton, Segmented, T } from '@/components/ui';
import { api } from '@/data/api';
import { useApp, type Gender } from '@/store/useApp';
import { useT } from '@/i18n';

const RING = 2 * Math.PI * 112;
const GENDER_OPTIONS = ['A man', 'A woman'] as const;

// Safety selfie: one photo so our team knows a real person is behind every account.
// No ID card needed. The photo is only seen by the safety team.
export default function Verify() {
  const { t } = useT();
  const { gender, setGender, setSelfie } = useApp();
  const [photo, setPhoto] = useState<string | null>(null);
  const [stage, setStage] = useState<'take' | 'review' | 'sending' | 'done'>('take');
  const [error, setError] = useState('');
  const [denied, setDenied] = useState(false);
  const p = useRef(new Animated.Value(0)).current;
  // The ring reads a plain number (animated SVG props warn in the browser).
  const [prog, setProg] = useState(0);
  useEffect(() => { const id = p.addListener(({ value }) => setProg(value)); return () => p.removeListener(id); }, []);

  const take = async () => {
    setError(''); setDenied(false);
    try {
      const perm = await ImagePicker.requestCameraPermissionsAsync();
      if (!perm.granted) { setDenied(true); return; }
      const r = await ImagePicker.launchCameraAsync({ cameraType: ImagePicker.CameraType.front, quality: 0.6, allowsEditing: false });
      if (r.canceled || !r.assets?.[0]) return;
      setPhoto(r.assets[0].uri); setStage('review');
    } catch {
      setError(t('The camera is not available on this device.'));
    }
  };

  const send = async () => {
    if (!photo || !gender) return;
    setStage('sending');
    Animated.timing(p, { toValue: 1, duration: 1600, easing: Easing.out(Easing.quad), useNativeDriver: false }).start();
    try {
      await api.submitSelfie(photo, gender);
      setSelfie(photo);
      setTimeout(() => setStage('done'), 1600);
    } catch {
      p.setValue(0); setStage('review');
      setError(t('Upload failed. Check your connection and try again.'));
    }
  };

  const genderValue = gender === 'female' ? 'A woman' : gender === 'male' ? 'A man' : undefined;

  return (
    <Screen bg={C.white} style={{ paddingHorizontal: 22 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <IconButton name="back" label={t('Back')} bg={C.bg} onPress={() => router.back()} />
        <Steps step={2} />
        <View style={{ width: 44 }} />
      </View>
      <View style={{ marginTop: 28 }}>
        <T v="h1">{t('A quick')}</T>
        <T v="h1" color="#A5A8AE">{t('safety selfie.')}</T>
        <T v="body" color={C.mute} style={{ marginTop: 10 }}>{t('We check there is a real person behind every account. Only our safety team sees it, never other members.')}</T>
      </View>

      <T v="small" color={C.mute} style={{ marginTop: 22, marginBottom: 8 }}>{t('I am')}</T>
      <Segmented options={GENDER_OPTIONS} value={(genderValue ?? '') as any} onChange={(v) => setGender((v === 'A woman' ? 'female' : 'male') as Gender)} bg={C.bg} />
      <T v="tiny" color={C.mute} style={{ marginTop: 8 }}>{t('Used for same-gender matching. Our team checks it against your selfie.')}</T>

      <View style={{ alignItems: 'center', marginTop: 22 }}>
        <View style={{ width: 240, height: 240, alignItems: 'center', justifyContent: 'center' }}>
          <View style={{ width: 200, height: 200, borderRadius: 200, backgroundColor: stage === 'done' ? '#EAFBC0' : C.soft, overflow: 'hidden', alignItems: 'center', justifyContent: 'flex-end' }}>
            {photo ? (
              <Image source={{ uri: photo }} accessibilityLabel={t('Your selfie')} style={{ position: 'absolute', width: 200, height: 200 }} />
            ) : (
              <>
                <View style={{ width: 70, height: 70, borderRadius: 70, backgroundColor: '#8EA0FF', marginBottom: 8 }} />
                <View style={{ width: 150, height: 80, borderTopLeftRadius: 80, borderTopRightRadius: 80, backgroundColor: '#8EA0FF' }} />
              </>
            )}
          </View>
          <Svg width={240} height={240} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
            <Circle cx={120} cy={120} r={112} stroke={C.line} strokeWidth={6} fill="none" />
            <Circle cx={120} cy={120} r={112} stroke={C.lime} strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray={`${RING}`}
              strokeDashoffset={RING * (1 - prog)} />
          </Svg>
          {stage === 'done' ? (
            <View style={{ position: 'absolute', bottom: 14, right: 26, width: 44, height: 44, borderRadius: 44, backgroundColor: C.lime, borderWidth: 4, borderColor: C.white, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="check" size={18} width={3} />
            </View>
          ) : null}
        </View>
        <T v="label" style={{ fontSize: 16, marginTop: 12, textAlign: 'center' }}>
          {stage === 'done' ? t('Thanks. You are all set.') : stage === 'sending' ? t('Checking…') : stage === 'review' ? t('Is your face clear?') : t('Good light, face the camera')}
        </T>
        <T v="tiny" color={C.mute} style={{ marginTop: 6, textAlign: 'center' }}>{t('Encrypted · only seen by our safety team')}</T>
      </View>

      {denied ? (
        <View style={{ marginTop: 16, backgroundColor: C.bg, borderRadius: 22, padding: 14, gap: 8 }}>
          <T v="small">{t('Camera access is off. Turn it on in Settings to take your selfie.')}</T>
          <T v="label" color={C.blue} onPress={() => Linking.openSettings().catch(() => {})}>{t('Open Settings')}</T>
        </View>
      ) : null}
      {error ? <T v="small" color={C.danger} style={{ marginTop: 12 }}>{error}</T> : null}

      <View style={{ marginTop: 20, gap: 10 }}>
        {stage === 'take' && <PillButton label={t('Take my selfie')} icon="camera" disabled={!gender} onPress={take} />}
        {stage === 'review' && (
          <>
            <PillButton label={t('Use this photo')} tone="blue" onPress={send} />
            <PillButton label={t('Retake')} tone="ghost" icon={null} onPress={take} />
          </>
        )}
        {stage === 'sending' && <PillButton label={t('Checking…')} disabled icon={null} />}
        {stage === 'done' && <PillButton label={t('Continue')} tone="blue" onPress={() => router.push('/setup')} />}
      </View>
      {!gender && stage === 'take' ? <T v="tiny" color={C.mute} style={{ marginTop: 10, textAlign: 'center' }}>{t('Choose above to continue')}</T> : null}
    </Screen>
  );
}
