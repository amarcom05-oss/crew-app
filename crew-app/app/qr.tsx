import { useRef, useState } from 'react';
import { Share, View } from 'react-native';
import { router } from 'expo-router';
import QRCode from 'react-native-qrcode-svg';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useApp, useL } from '@/store';
import { LIME, useTheme } from '@/theme';
import { Btn, CTA, Seg, T, TopBar, Screen } from '@/ui';

export default function QR() {
  const { tr } = useL();
  const { c } = useTheme();
  const { name, phone } = useApp();
  const [tab, setTab] = useState(0);
  const [perm, ask] = useCameraPermissions();
  const done = useRef(false);
  const code = `CRW-${(phone || '00007K2Q').slice(-4).toUpperCase()}`;

  const onScan = ({ data }: { data: string }) => {
    if (done.current || !data.startsWith('crew://add/')) return;
    done.current = true;
    router.replace({ pathname: '/buddy', params: { id: 'p1', code: data.slice(11) } });
  };

  return (
    <Screen footer={tab === 0
      ? <CTA label={tr("Scan a friend's code", 'امسح كود صاحبك')} dot={false} onPress={() => setTab(1)} />
      : !perm?.granted ? <CTA label={tr('Allow camera', 'اسمح بالكاميرا')} dot={false} onPress={ask} /> : undefined}>
      <TopBar title={tab ? tr('Scan', 'امسح') : tr('My code', 'كودي')} right={<Btn icon="share" label={tr('Share', 'مشاركة')} solid={false} onPress={() => Share.share({ message: tr(`Add me on Crew: ${code}`, `ضيفني في كرو: ${code}`) })} />} />
      <View style={{ marginTop: 16 }}><Seg items={[tr('My code', 'كودي'), tr('Scan', 'امسح')]} value={tab} onChange={setTab} /></View>
      {tab === 0 ? (
        <>
          <View style={{ marginTop: 26, alignSelf: 'center', width: 280, borderRadius: 40, backgroundColor: c.card, padding: 22, alignItems: 'center', gap: 16 }}>
            <View style={{ padding: 14, borderRadius: 26, backgroundColor: '#FFFFFF' }}>
              <QRCode value={`crew://add/${code}`} size={208} color="#141414" backgroundColor="#FFFFFF" ecl="M" />
            </View>
            <View style={{ alignItems: 'center', gap: 2 }}>
              <T size={20} w={600} align="center">{name || tr('You', 'أنت')}</T>
              <T size={14} sub align="center" style={{ letterSpacing: 2, writingDirection: 'ltr' }}>{code}</T>
            </View>
          </View>
          <T size={14} sub align="center" style={{ marginTop: 16, marginHorizontal: 24 }}>{tr('Friends scan this at the gym to add you to their crew instantly.', 'خلّ أصحابك يمسحونه في النادي ويضيفونك لشلّتهم على طول.')}</T>
        </>
      ) : (
        <View style={{ marginTop: 26, alignSelf: 'center', width: 300, height: 300, borderRadius: 40, overflow: 'hidden', backgroundColor: c.card, alignItems: 'center', justifyContent: 'center' }}>
          {perm?.granted ? (
            <CameraView style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }} facing="back" barcodeScannerSettings={{ barcodeTypes: ['qr'] }} onBarcodeScanned={onScan} />
          ) : (
            <T size={15} sub align="center" style={{ marginHorizontal: 24 }}>{tr('Crew needs the camera to scan a friend’s code.', 'كرو يحتاج الكاميرا عشان يمسح كود صاحبك.')}</T>
          )}
          <View pointerEvents="none" style={{ width: 200, height: 200, borderRadius: 30, borderWidth: 3, borderColor: LIME }} />
        </View>
      )}
    </Screen>
  );
}
