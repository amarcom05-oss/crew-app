import { useState } from 'react';
import { Pressable, ScrollView, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { C, F } from '@/theme/tokens';
import { Screen } from '@/components/Screen';
import { Icon } from '@/components/Icon';
import { Avatar, IconButton, PillButton, T, Toggle } from '@/components/ui';
import { personById, useApp } from '@/store/useApp';
import { AR_FONT, useT } from '@/i18n';

const REASONS = ['Harassment or bullying', 'Inappropriate messages', 'Fake profile', 'Unsafe behaviour at the gym', 'Something else'];

// Report a member. Opened from a profile, from chat, or from Settings.
export default function Report() {
  const params = useLocalSearchParams<{ id?: string }>();
  const { t, isRTL } = useT();
  const { people, report, block, blocked } = useApp();
  const [who, setWho] = useState<string | undefined>(params.id);
  const [reason, setReason] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [alsoBlock, setAlsoBlock] = useState(true);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const person = who ? personById(people, who) : null;

  const submit = async () => {
    if (!who || !reason) return;
    setBusy(true);
    await report(who, reason, note.trim());
    if (alsoBlock) block(who);
    setBusy(false); setSent(true);
  };

  if (sent) {
    return (
      <Screen bg={C.white} style={{ paddingHorizontal: 22, flexGrow: 1, justifyContent: 'center' }}>
        <View style={{ width: 84, height: 84, borderRadius: 84, backgroundColor: C.lime, alignItems: 'center', justifyContent: 'center' }}><Icon name="check" size={36} width={3} /></View>
        <T v="h1" style={{ marginTop: 22 }}>{t('Thanks for telling us.')}</T>
        <T v="body" color={C.mute} style={{ marginTop: 10 }}>{t('Our safety team reviews every report within 24 hours. The member is not told who reported them.')}</T>
        <PillButton label={t('Done')} tone="blue" style={{ marginTop: 28 }} onPress={() => router.back()} />
      </Screen>
    );
  }

  return (
    <Screen bg={C.white} style={{ paddingHorizontal: 18 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <T v="h1">{t('Report')}</T>
        <IconButton name="close" label={t('Close')} bg={C.bg} onPress={() => router.back()} />
      </View>

      <T v="small" color={C.mute} style={{ marginTop: 18, marginBottom: 8 }}>{t('Who?')}</T>
      {person && params.id ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.bg, borderRadius: 22, padding: 12 }}>
          <Avatar initials={person.initials} name={person.name} bg={person.color} fg={person.fg} size={44} />
          <T v="label" style={{ fontSize: 16 }}>{t(person.name)}</T>
        </View>
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ direction: 'ltr' }} contentContainerStyle={{ gap: 10 }}>
          {people.filter((p) => !blocked.includes(p.id)).map((p) => (
            <Pressable key={p.id} accessibilityRole="radio" accessibilityState={{ selected: who === p.id }} onPress={() => setWho(p.id)}
              style={{ alignItems: 'center', gap: 6, padding: 8, borderRadius: 22, borderWidth: 2, borderColor: who === p.id ? C.ink : 'transparent' }}>
              <Avatar initials={p.initials} name={p.name} bg={p.color} fg={p.fg} size={52} />
              <T v="tiny" style={{ textAlign: 'center' }}>{t(p.name)}</T>
            </Pressable>
          ))}
        </ScrollView>
      )}

      <T v="small" color={C.mute} style={{ marginTop: 20, marginBottom: 8 }}>{t('What happened?')}</T>
      <View style={{ gap: 8 }}>
        {REASONS.map((r) => (
          <Pressable key={r} accessibilityRole="radio" accessibilityState={{ selected: reason === r }} onPress={() => setReason(r)}
            style={{ minHeight: 56, borderRadius: 20, borderWidth: 1.5, borderColor: reason === r ? C.ink : C.line, backgroundColor: reason === r ? C.ink : C.white, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, gap: 10 }}>
            <T v="label" color={reason === r ? C.white : C.ink} style={{ flex: 1, fontSize: 15 }}>{t(r)}</T>
            {reason === r ? <Icon name="check" size={18} color={C.lime} width={2.6} /> : null}
          </Pressable>
        ))}
      </View>

      <TextInput value={note} onChangeText={setNote} placeholder={t('Tell us more (optional)')} placeholderTextColor="#9A9DA3" multiline maxLength={500}
        accessibilityLabel={t('Tell us more (optional)')}
        style={{ marginTop: 14, minHeight: 96, borderRadius: 20, backgroundColor: C.bg, padding: 16, fontFamily: isRTL ? AR_FONT[F.medium] : F.medium, fontSize: 15, color: C.ink, textAlignVertical: 'top', textAlign: isRTL ? 'right' : 'left' }} />

      <View style={{ marginTop: 14, flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.bg, borderRadius: 20, padding: 14 }}>
        <View style={{ flex: 1 }}><T v="label">{t('Also block them')}</T><T v="tiny" color={C.mute}>{t('They will not see you or your sessions')}</T></View>
        <Toggle label={t('Also block them')} on={alsoBlock} onPress={() => setAlsoBlock(!alsoBlock)} />
      </View>

      <PillButton label={busy ? t('Sending…') : t('Send report')} tone="blue" style={{ marginTop: 18 }} disabled={!who || !reason || busy} onPress={submit} />
    </Screen>
  );
}
