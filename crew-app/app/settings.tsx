import { Linking, View } from 'react-native';
import { router } from 'expo-router';
import { useApp, useL, Appearance } from '@/store';
import { RED, useTheme } from '@/theme';
import { Icon } from '@/icons';
import { Col, Group, Label, Line, Press, Row, Screen, Seg, T, Toggle, TopBar } from '@/ui';

const MODES: Appearance[] = ['light', 'dark', 'auto'];

export default function Settings() {
  const { tr, rtl } = useL();
  const { c } = useTheme();
  const st = useApp();
  const findLabel = { nearby: tr('Everyone nearby', 'كل اللي قريبين'), gym: tr('Same gym', 'نفس النادي'), crew: tr('Crew only', 'الشلّة بس') }[st.findMe];
  const logout = () => { st.reset(); router.replace('/welcome'); };
  return (
    <Screen>
      <TopBar title={tr('Settings', 'الإعدادات')} />
      <Col gap={14} style={{ marginTop: 16 }}>
        <Col gap={8}><Label>{tr('Language', 'اللغة')}</Label><Seg items={['English', 'العربية']} value={rtl ? 1 : 0} onChange={(i) => st.set({ lang: i ? 'ar' : 'en' })} /></Col>
        <Col gap={8}><Label>{tr('Appearance', 'المظهر')}</Label><Seg items={[tr('Light', 'فاتح'), tr('Dark', 'داكن'), tr('Auto', 'تلقائي')]} value={MODES.indexOf(st.appearance)} onChange={(i) => st.set({ appearance: MODES[i] })} /></Col>
        <Col gap={8}>
          <Label>{tr('Training', 'التمرين')}</Label>
          <Group>
            <Line title={tr('Ramadan mode', 'وضع رمضان')} sub={tr('Sessions after iftar', 'الجلسات بعد الفطور')} right={<Toggle value={st.ramadan} onChange={(v) => st.set({ ramadan: v })} label={tr('Ramadan mode', 'وضع رمضان')} />} />
            <Line title={tr('Session reminders', 'تذكير بالجلسات')} right={<Toggle value={st.reminders} onChange={(v) => st.set({ reminders: v })} label={tr('Session reminders', 'تذكير بالجلسات')} />} />
            <Line title={tr('Crew activity', 'نشاط الشلّة')} right={<Toggle value={st.crewActivity} onChange={(v) => st.set({ crewActivity: v })} label={tr('Crew activity', 'نشاط الشلّة')} />} last />
          </Group>
        </Col>
        <Col gap={8}>
          <Label>{tr('Privacy & safety', 'الخصوصية والأمان')}</Label>
          <Group>
            <Line title={tr('Who can find me', 'مين يقدر يشوفني')} onPress={() => router.push('/privacy')} right={<Row gap={6}><T size={14} sub>{findLabel}</T><Icon name="next" color={c.sub} /></Row>} />
            <Line title={tr('Blocked members', 'المحظورين')} sub={tr(`${st.blocked.length} blocked`, `${st.blocked.length} محظور`)} onPress={() => router.push('/blocked')} />
            <Line title={tr('Report a problem', 'بلّغ عن مشكلة')} onPress={() => router.push('/problem')} />
            <Line title={tr('Terms & privacy', 'الشروط والخصوصية')} onPress={() => router.push('/legal')} />
            <Line title={tr('Contact support', 'تواصل مع الدعم')} onPress={() => Linking.openURL('mailto:support@crew.app').catch(() => {})} last />
          </Group>
        </Col>
        <View style={{ paddingHorizontal: 4 }}>
          <Press onPress={logout} style={{ paddingVertical: 12 }}><T size={16} w={600} color={RED}>{tr('Log out', 'تسجيل الخروج')}</T></Press>
          <Press onPress={() => router.push('/delete')} style={{ paddingVertical: 8 }}><T size={14} sub>{tr('Delete account', 'حذف الحساب')}</T></Press>
        </View>
      </Col>
    </Screen>
  );
}
