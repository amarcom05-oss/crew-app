import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, KeyboardAvoidingView, Platform, ScrollView, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { useL } from '@/store';
import { CHAT, GYMS, person, Msg } from '@/data';
import { GREEN, LIME, useTheme } from '@/theme';
import { More } from '@/icons';
import { Avatar, back, Btn, Col, GDot, Label, Press, Row, Solid, Ghost, T, useType } from '@/ui';

const WAVE = [6, 10, 14, 8, 18, 22, 12, 16, 24, 20, 10, 14, 8, 12, 20, 24, 16, 10, 6, 12, 18, 14];

function Voice({ mine, len = '0:14' }: { mine?: boolean; len?: string }) {
  const { c } = useTheme();
  const { tr, rtl } = useL();
  const [on, setOn] = useState(false);
  const p = useRef(new Animated.Value(0)).current;
  const [lit, setLit] = useState(0);
  useEffect(() => {
    const id = p.addListener(({ value }) => setLit(Math.round(value * WAVE.length)));
    return () => p.removeListener(id);
  }, []);
  const play = () => {
    setOn(true); p.setValue(0);
    Animated.timing(p, { toValue: 1, duration: 3500, easing: Easing.linear, useNativeDriver: false }).start(() => setOn(false));
  };
  return (
    <Row gap={10} style={{ paddingVertical: 10, paddingStart: 10, paddingEnd: 14 }}>
      <Press label={tr('Play voice note', 'تشغيل الرسالة الصوتية')} onPress={play} style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: mine ? '#FFFFFF' : c.btn, alignItems: 'center', justifyContent: 'center' }}>
        <Svg width={12} height={12} viewBox="0 0 24 24" style={rtl ? { transform: [{ scaleX: -1 }] } : undefined}><Path d={on ? 'M7 5h3v14H7zM14 5h3v14h-3z' : 'M7 4v16l13-8z'} fill={mine ? '#141414' : '#FFFFFF'} /></Svg>
      </Press>
      <Row gap={2} style={{ height: 24 }}>
        {WAVE.map((v, i) => <View key={i} style={{ width: 2, height: v, borderRadius: 1, backgroundColor: i < (on ? lit : 11) ? LIME : mine ? 'rgba(255,255,255,0.5)' : c.sub }} />)}
      </Row>
      <T size={11} color={mine ? 'rgba(255,255,255,0.7)' : c.sub}>{len}</T>
    </Row>
  );
}

export default function Chat() {
  const { tr } = useL();
  const { c } = useTheme();
  const type = useType();
  const ins = useSafeAreaInsets();
  const { who, group } = useLocalSearchParams<{ who?: string; group?: string }>();
  const p = person(who ?? 'p1');
  const [msgs, setMsgs] = useState<(Msg & { at?: number })[]>(CHAT);
  const [text, setText] = useState('');
  const [rec, setRec] = useState(false);
  const scroll = useRef<ScrollView>(null);
  const add = (m: Partial<Msg>) => {
    setMsgs((x) => [...x, { id: String(Date.now()), me: true, text: ['', ''], ...m }]);
    setTimeout(() => scroll.current?.scrollToEnd({ animated: true }), 50);
  };
  const send = () => { if (text.trim()) { add({ text: [text.trim(), text.trim()] }); setText(''); } };

  const bubble = (m: Msg) => {
    if (m.invite) {
      return (
        <View key={m.id} style={{ alignSelf: 'flex-start', width: 300, maxWidth: '88%', borderRadius: 26, backgroundColor: c.card, padding: 16, gap: 12 }}>
          <Row><GDot /><Label>{tr('SESSION INVITE', 'دعوة جلسة')}</Label></Row>
          <Col gap={2}>
            <T size={22} w={600}>{tr('Legs · Tue 8:00 pm', 'رجل · الثلاثاء ٨:٠٠ م')}</T>
            <Label>{tr('Fitness Time, Al Malqa · 75 min', 'فتنس تايم، الملقا · ٧٥ دقيقة')}</Label>
          </Col>
          <Row><Solid label={tr('Accept', 'موافق')} onPress={() => router.push({ pathname: '/booked', params: { id: 's5' } })} /><Ghost label={tr('Other time', 'وقت ثاني')} onPress={() => router.push('/time')} /></Row>
        </View>
      );
    }
    const mine = m.me;
    const shape = mine ? { borderBottomEndRadius: 6 } : { borderBottomStartRadius: 6 };
    return (
      <View key={m.id} style={[{ alignSelf: mine ? 'flex-end' : 'flex-start', maxWidth: '78%', borderRadius: 22, backgroundColor: mine ? c.btn : c.card }, shape]}>
        {m.voice ? <Voice mine={mine} len={mine ? '0:03' : '0:14'} /> : <T size={15} color={mine ? '#FFFFFF' : c.ink} style={{ paddingVertical: 10, paddingHorizontal: 14 }}>{m.text[0] && tr(...m.text)}</T>}
      </View>
    );
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: c.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={{ paddingTop: ins.top + 8, paddingHorizontal: 16 }}>
        <Row gap={10}>
          <Btn icon="back" label={tr('Back', 'رجوع')} onPress={back} />
          <Press onPress={() => router.push({ pathname: '/buddy', params: { id: p.id } })} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Avatar size={44} tone={p.tone} />
            <Col gap={0} style={{ flex: 1 }}>
              <T size={19} w={600} lines={1}>{group ? tr('Padel crew', 'شلّة البادل') : tr(...p.name)}</T>
              <Row gap={6}><GDot c={GREEN} s={7} /><Label>{group ? tr('4 members', '٤ أعضاء') : tr(`Same gym · ${GYMS[0][0].split(',')[0]}`, 'نفس النادي · فتنس تايم')}</Label></Row>
            </Col>
          </Press>
          <Btn icon={<More color={c.ink} />} label={tr('More', 'المزيد')} solid={false} onPress={() => router.push({ pathname: '/report', params: { id: p.id } })} />
        </Row>
      </View>
      <ScrollView ref={scroll} style={{ flex: 1 }} contentContainerStyle={{ padding: 16, gap: 10 }} onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: false })}>
        <Label>{''}</Label>
        <T size={12} sub align="center">{tr('Today 8:02 pm', 'اليوم ٨:٠٢ م')}</T>
        {msgs.map(bubble)}
      </ScrollView>
      <Row style={{ paddingHorizontal: 16, paddingTop: 8, paddingBottom: ins.bottom + 12 }}>
        <Btn icon="cal" size={52} label={tr('Propose a session', 'اقترح جلسة')} onPress={() => router.push('/create')} />
        <TextInput value={text} onChangeText={setText} onSubmitEditing={send} returnKeyType="send" placeholder={rec ? tr('Recording… tap mic to send', 'يسجّل… اضغط المايك للإرسال') : tr('Message', 'اكتب رسالة')} placeholderTextColor={rec ? '#FF453A' : c.sub}
          style={[type(15), { flex: 1, color: c.ink, backgroundColor: c.card, borderRadius: 999, paddingHorizontal: 18, paddingVertical: 13 }]} />
        {text.trim()
          ? <Btn icon="send" size={52} label={tr('Send', 'إرسال')} onPress={send} />
          : <Btn icon="mic" size={52} danger={rec} label={tr('Voice note', 'رسالة صوتية')} onPress={() => { if (rec) add({ voice: true }); setRec(!rec); }} />}
      </Row>
    </KeyboardAvoidingView>
  );
}
