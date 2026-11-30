import { useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, F } from '@/theme/tokens';
import { Icon } from '@/components/Icon';
import { AvatarStack, IconButton, T } from '@/components/ui';
import { personById, useApp } from '@/store/useApp';
import { AR_FONT, useT } from '@/i18n';

const QUICK = ['On my way', 'Spot me?', '10 min late', 'Yalla'];

export default function Chat() {
  const inset = useSafeAreaInsets();
  const { t, isRTL } = useT();
  const { chat, people, send, split, blocked } = useApp();
  const [text, setText] = useState('');
  const scroll = useRef<any>(null);
  const crew = ['faisal', 'khalid', 'omar'].filter((id) => !blocked.includes(id)).map((id) => personById(people, id));
  const msgs = chat.filter((m) => !blocked.includes(m.from));
  const share = split.total / split.shares;

  const submit = (t: string) => {
    const v = t.trim(); if (!v) return;
    send(v); setText('');
    setTimeout(() => scroll.current?.scrollToEnd({ animated: true }), 50);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: C.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={{ backgroundColor: C.white, paddingTop: inset.top + 8, paddingBottom: 12, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <IconButton name="back" label={t('Back')} bg={C.bg} onPress={() => router.back()} />
        <View style={{ flex: 1 }}><T v="h3">{t('Leg day crew')}</T><T v="tiny" color={C.blue}>{t('{n} at the gym now', { n: 2 })}</T></View>
        <AvatarStack people={crew.map((p) => ({ initials: p.initials, color: p.color, fg: p.fg, name: p.name }))} size={32} />
        <IconButton name="flag" label={t('Report')} bg={C.bg} size={40} onPress={() => router.push({ pathname: '/report', params: { from: 'chat' } })} />
      </View>

      <ScrollView ref={scroll} contentContainerStyle={{ padding: 16, gap: 8 }} onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: false })}>
        <T v="tiny" color={C.mute} style={{ alignSelf: 'center', marginBottom: 4 }}>{t('Today')}</T>
        {msgs.map((m) => {
          const mine = m.from === 'me';
          const who = personById(people, m.from);
          if (m.kind === 'split') {
            return (
              <Pressable key={m.id} accessibilityRole="button" onPress={() => router.push('/split')} style={{ alignSelf: 'flex-start', width: 270, borderRadius: 26, backgroundColor: C.lime, padding: 16 }}>
                <T v="tiny" style={{ opacity: 0.7 }}>{t('{name} started a split', { name: t(who.name) })}</T>
                <T v="h3" style={{ marginTop: 4 }}>{t(split.product)} · {t('2 kg')}</T>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
                  <T v="h2">{share} <T v="small">{t('SAR each')}</T></T>
                  <View style={{ backgroundColor: C.ink, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 }}><T v="tiny" color={C.white}>{t('Join split')}</T></View>
                </View>
              </Pressable>
            );
          }
          return (
            <View key={m.id} style={{ alignSelf: mine ? 'flex-end' : 'flex-start', maxWidth: '78%', backgroundColor: mine ? C.blue : C.white, paddingHorizontal: 14, paddingVertical: 10,
              borderRadius: 22, ...(mine !== isRTL ? { borderBottomRightRadius: 6 } : { borderBottomLeftRadius: 6 }) }}>
              {!mine ? <T v="tiny" color={C.blue}>{t(who.name)}</T> : null}
              <T v="body" color={mine ? C.white : C.ink}>{t(m.text)}</T>
            </View>
          );
        })}
      </ScrollView>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0, direction: 'ltr' }} contentContainerStyle={{ paddingHorizontal: 16, gap: 8, paddingBottom: 10 }}>
        {QUICK.map((q) => (
          <Pressable key={q} accessibilityRole="button" onPress={() => submit(t(q))} style={{ height: 40, paddingHorizontal: 14, borderRadius: 999, borderWidth: 1.5, borderColor: C.line2, backgroundColor: C.white, justifyContent: 'center' }}>
            <T v="label">{t(q)}</T>
          </Pressable>
        ))}
      </ScrollView>
      <View style={{ marginHorizontal: 16, marginBottom: inset.bottom + 12, height: 60, borderRadius: 999, backgroundColor: C.white, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 6, [isRTL ? 'paddingRight' : 'paddingLeft']: 20, gap: 8 }}>
        <TextInput value={text} onChangeText={setText} onSubmitEditing={() => submit(text)} placeholder={t('Message crew')} placeholderTextColor="#9A9DA3" returnKeyType="send"
          accessibilityLabel={t('Message')} style={{ flex: 1, fontFamily: isRTL ? AR_FONT[F.medium] : F.medium, fontSize: 15, color: C.ink, textAlign: isRTL ? 'right' : 'left' }} />
        <Pressable accessibilityRole="button" accessibilityLabel={t('Send')} onPress={() => submit(text)} style={{ width: 48, height: 48, borderRadius: 48, backgroundColor: C.lime, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="send" size={20} width={2.4} />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}
