import { useState } from 'react';
import { View } from 'react-native';
import { useL } from '@/store';
import { back, Col, CTA, Screen, Seg, T, TopBar } from '@/ui';

type B = [string, string];
const TERMS: [B, B][] = [
  [['Same-gender only', 'نفس الجنس بس'], ['Crew only shows you people of your own gender. Trying to get around this ends your account.', 'كرو يوريك بس ناس من نفس جنسك. أي محاولة للتحايل على هذا توقف حسابك.']],
  [['Respect the crew', 'احترم الشلّة'], ['No-shows, harassment or selling in chats can get you removed.', 'الغياب بدون عذر أو الإزعاج أو البيع في المحادثات ممكن يوقف حسابك.']],
  [['Payments', 'الدفع'], ['Courts and splits are paid between members at the venue. Crew never holds your money.', 'الملاعب والتقسيمات تندفع بين الأعضاء في المكان، وكرو ما يمسك فلوسك.']],
];
const PRIVACY: [B, B][] = [
  [['Your number stays private', 'رقمك يبقى خاص'], ['We use your number to sign you in. Nobody else ever sees it.', 'نستخدم رقمك عشان تسجّل دخول بس، وما يشوفه أحد غيرنا.']],
  [['Selfie check', 'التحقق بالسيلفي'], ["Your selfie is only used to confirm you're real, then deleted after 30 days.", 'السيلفي نستخدمه بس عشان نتأكد إنك حقيقي، ونحذفه بعد ٣٠ يوم.']],
  [['Delete anytime', 'احذف وقت ما تبي'], ['Settings → Delete account removes your profile, chats and sessions for good.', 'الإعدادات ← حذف الحساب يحذف ملفك ومحادثاتك وجلساتك نهائيًا.']],
];

export default function Legal() {
  const { tr } = useL();
  const [tab, setTab] = useState(0);
  return (
    <Screen footer={<CTA label={tr('Got it', 'تمام')} dot={false} onPress={back} />}>
      <TopBar title={tr('Terms & privacy', 'الشروط والخصوصية')} />
      <View style={{ marginTop: 16 }}><Seg items={[tr('Terms', 'الشروط'), tr('Privacy', 'الخصوصية')]} value={tab} onChange={setTab} /></View>
      <Col gap={18} style={{ marginTop: 20 }}>
        {(tab ? PRIVACY : TERMS).map(([h, p], i) => (
          <Col key={i} gap={6}>
            <T size={17} w={600}>{tr(...h)}</T>
            <T size={15} sub>{tr(...p)}</T>
          </Col>
        ))}
      </Col>
    </Screen>
  );
}
