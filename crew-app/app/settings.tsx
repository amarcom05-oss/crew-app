import { useState, type ReactNode } from 'react';
import { Linking, Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { C } from '@/theme/tokens';
import { Screen } from '@/components/Screen';
import { Icon, IconName } from '@/components/Icon';
import { IconButton, Segmented, T, Toggle } from '@/components/ui';
import { useApp } from '@/store/useApp';
import { useT } from '@/i18n';
import { confirm } from '@/lib/confirm';
import { APP_VERSION, SUPPORT_EMAIL } from '@/config';

function Row({ icon, title, sub, onPress, right, danger, first }: { icon: IconName; title: string; sub?: string; onPress?: () => void; right?: ReactNode; danger?: boolean; first?: boolean }) {
  return (
    <Pressable accessibilityRole={onPress ? 'button' : undefined} disabled={!onPress} onPress={onPress}
      style={{ minHeight: 68, flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, paddingVertical: 12, borderTopWidth: first ? 0 : 1, borderColor: C.bg }}>
      <View style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} size={19} color={danger ? C.danger : C.ink} /></View>
      <View style={{ flex: 1 }}>
        <T v="label" color={danger ? C.danger : C.ink} style={{ fontSize: 15 }}>{title}</T>
        {sub ? <T v="small" color={C.mute}>{sub}</T> : null}
      </View>
      {right ?? (onPress ? <Icon name="arrow" size={16} color={C.mute} /> : null)}
    </Pressable>
  );
}

const Card = ({ children }: { children: ReactNode }) => <View style={{ backgroundColor: C.white, borderRadius: 30, overflow: 'hidden' }}>{children}</View>;

export default function Settings() {
  const { t } = useT();
  const { settings, toggle, logOut, deleteAccount, lang, setLang, blocked, selfie } = useApp();
  const [busy, setBusy] = useState(false);

  const onDelete = async () => {
    const ok = await confirm(t('Delete your account?'), t('This removes your profile, selfie, sessions and chats. It cannot be undone.'), t('Delete'), t('Cancel'), true);
    if (!ok) return;
    setBusy(true);
    await deleteAccount();
    setBusy(false);
    router.replace('/welcome');
  };
  const onLogOut = async () => {
    const ok = await confirm(t('Log out?'), t('You can log back in with your number.'), t('Log out'), t('Cancel'));
    if (!ok) return;
    logOut();
    router.replace('/welcome');
  };

  return (
    <Screen style={{ paddingHorizontal: 16 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <IconButton name="back" label={t('Back')} onPress={() => router.back()} />
        <T v="h1">{t('Settings')}</T>
      </View>

      <View style={{ marginTop: 18, backgroundColor: C.white, borderRadius: 30, padding: 16, gap: 10 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Icon name="globe" size={19} /><T v="label" style={{ fontSize: 15 }}>{t('Language')}</T>
        </View>
        <View style={{ direction: 'ltr' }}>
          <Segmented options={['en', 'ar'] as const} labels={{ en: 'English', ar: 'العربية' }} value={lang} onChange={setLang} bg={C.bg} />
        </View>
      </View>

      <View style={{ marginTop: 12 }}>
        <Card>
          <Row first icon="moon" title={t('Ramadan mode')} sub={t('Sessions move after iftar')} right={<Toggle label={t('Ramadan mode')} on={settings.ramadan} onPress={() => toggle('ramadan')} />} />
          <Row icon="crews" title={t('Show me tonight')} sub={t('Members at your level can find you')} right={<Toggle label={t('Show me tonight')} on={settings.showMe} onPress={() => toggle('showMe')} />} />
          <Row icon="bell" title={t('Yalla alerts')} sub={t('When your crew checks in')} right={<Toggle label={t('Yalla alerts')} on={settings.alerts} onPress={() => toggle('alerts')} />} />
          <Row icon="shield" title={t('Same-gender matching')} sub={t('Always on · for everyone')} right={<Toggle label={t('Same-gender matching')} on locked />} />
        </Card>
      </View>

      <T v="h3" style={{ marginTop: 24, marginBottom: 10, paddingHorizontal: 4 }}>{t('Safety')}</T>
      <Card>
        <Row first icon="camera" title={t('Safety selfie')} sub={selfie ? t('Done · only seen by our safety team') : t('Not done yet')} onPress={selfie ? undefined : () => router.push('/verify')}
          right={selfie ? <View style={{ width: 28, height: 28, borderRadius: 28, backgroundColor: C.lime, alignItems: 'center', justifyContent: 'center' }}><Icon name="check" size={14} width={3} /></View> : undefined} />
        <Row icon="flag" title={t('Report someone')} sub={t('Our team reviews every report')} onPress={() => router.push('/report')} />
        <Row icon="close" title={t('Blocked members')} sub={blocked.length ? t('{n} blocked', { n: blocked.length }) : t('They can never see you')} onPress={() => router.push('/blocked')} />
      </Card>

      <T v="h3" style={{ marginTop: 24, marginBottom: 10, paddingHorizontal: 4 }}>{t('About')}</T>
      <Card>
        <Row first icon="doc" title={t('Privacy Policy')} onPress={() => router.push({ pathname: '/legal', params: { doc: 'privacy' } })} />
        <Row icon="doc" title={t('Terms of Use')} onPress={() => router.push({ pathname: '/legal', params: { doc: 'terms' } })} />
        <Row icon="mail" title={t('Contact support')} sub={SUPPORT_EMAIL} onPress={() => Linking.openURL(`mailto:${SUPPORT_EMAIL}`).catch(() => {})} />
      </Card>

      <Pressable accessibilityRole="button" onPress={onLogOut}
        style={{ marginTop: 20, height: 60, borderRadius: 999, borderWidth: 1.5, borderColor: C.line2, backgroundColor: C.white, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
        <Icon name="logout" size={18} color={C.ink} /><T v="label" style={{ fontSize: 16 }}>{t('Log out')}</T>
      </Pressable>
      <Pressable accessibilityRole="button" disabled={busy} onPress={onDelete}
        style={{ marginTop: 10, height: 56, borderRadius: 999, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: busy ? 0.5 : 1 }}>
        <Icon name="trash" size={18} color={C.danger} /><T v="label" color={C.danger} style={{ fontSize: 15 }}>{busy ? t('Deleting…') : t('Delete account')}</T>
      </Pressable>
      <T v="tiny" color={C.mute} style={{ textAlign: 'center', marginTop: 8 }}>Crew {APP_VERSION}</T>
    </Screen>
  );
}
