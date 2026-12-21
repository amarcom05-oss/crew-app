import { Alert, Image, View } from 'react-native';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { useApp, useL, Gender } from '@/store';
import { LIME, R, useTheme } from '@/theme';
import { Avatar, Card, Col, CTA, H1, Label, Lead, Press, Row, Screen, Steps, T, TopBar } from '@/ui';

export default function Safety() {
  const { tr } = useL();
  const { c } = useTheme();
  const { gender, selfie, set } = useApp();

  const snap = async () => {
    try {
      const perm = await ImagePicker.requestCameraPermissionsAsync();
      if (!perm.granted) {
        Alert.alert(tr('Camera needed', 'نحتاج الكاميرا'), tr('Allow the camera in Settings to take your safety selfie.', 'فعّل الكاميرا من الإعدادات عشان تلتقط سيلفي الأمان.'));
        return;
      }
      const res = await ImagePicker.launchCameraAsync({ cameraType: ImagePicker.CameraType.front, quality: 0.6, allowsEditing: true, aspect: [1, 1] });
      if (!res.canceled && res.assets?.[0]) set({ selfie: res.assets[0].uri });
    } catch {
      Alert.alert(tr('Camera not available', 'الكاميرا مو متاحة'), tr('Try again on your phone.', 'جرّب مرة ثانية من جوالك.'));
    }
  };

  const g = (val: Gender, title: string, sub: string) => {
    const on = gender === val;
    return (
      <Press key={val} onPress={() => set({ gender: val })} label={title} style={{ flex: 1, borderRadius: R.md, padding: 16, backgroundColor: on ? c.btn : c.card, gap: 4 }}>
        <T size={18} w={600} color={on ? '#FFFFFF' : c.ink}>{title}</T>
        <T size={12} color={on ? 'rgba(255,255,255,0.7)' : c.sub}>{sub}</T>
      </Press>
    );
  };

  const ready = !!gender && !!selfie;
  return (
    <Screen footer={<CTA label={selfie ? tr('Continue', 'التالي') : tr('Take selfie', 'التقط سيلفي')} disabled={!!selfie && !gender} onPress={() => (ready ? router.push('/setup') : snap())} />}>
      <TopBar />
      <View style={{ marginTop: 14 }}><Steps n={2} /></View>
      <View style={{ marginTop: 22 }}>
        <H1>{tr('Safety first', 'الأمان أولًا')}</H1>
        <Lead>{tr("Everyone on cro is ID-verified, so you always know who you're playing with.", 'كل اللي في كرو موثّقين بالهوية، فتعرف دايم مع مين تلعب.')}</Lead>
      </View>
      <Row style={{ marginTop: 18 }}>
        {g('male', tr('Men', 'رجال'), tr('Match with men', 'تتواصل مع الرجال'))}
        {g('female', tr('Women', 'نساء'), tr('Match with women', 'تتواصل مع النساء'))}
      </Row>
      <Card radius={R.lg} onPress={snap} style={{ marginTop: 14, padding: 20, flexDirection: 'row', alignItems: 'center', gap: 18 }}>
        <View style={{ width: 110, height: 110, borderRadius: 55, borderWidth: 2, borderStyle: 'dashed', borderColor: LIME, alignItems: 'center', justifyContent: 'center' }}>
          {selfie ? <Image source={{ uri: selfie }} style={{ width: 92, height: 92, borderRadius: 46 }} /> : <Avatar size={86} />}
        </View>
        <Col gap={6} style={{ flex: 1 }}>
          <T size={18} w={600}>{selfie ? tr('Selfie done ✓', 'تم السيلفي ✓') : tr('Quick selfie', 'سيلفي سريع')}</T>
          <Label>{tr("Only to confirm you're real. It's never shown on your profile.", 'بس عشان نتأكد إنك شخص حقيقي، وما تطلع في ملفك أبد.')}</Label>
        </Col>
      </Card>
    </Screen>
  );
}
