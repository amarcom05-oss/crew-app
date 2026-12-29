import { useEffect, useRef, useState } from 'react';
import { Alert, Animated, Easing, KeyboardAvoidingView, Platform, Pressable, ScrollView, Share, View, useWindowDimensions } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { router, useIsFocused, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { B, BUDDY_THREADS, COMMENTS, CREW_THREADS, FEED, FIRST, NAME, PEOPLE, person, REQUESTS, SHORT, SPORT, SportId, STICKERS, STORIES } from '@/data';
import { PREVIEW, Said, useApp, useL } from '@/store';
import { LIGHT, useTheme } from '@/theme';
import { Seen } from '@/cro';
import { back, Block, buzz, Chip, Cro, Dot, Field, Fill, Go, go, Grid, H, Num, Pick, Pop, Press, Pulse, Round, Row, S, Screen, Seg, Sheet, Strip, T, T2, TextBtn, Who } from '@/kit';
import { SportStrip } from './play';

/* ================= Feed ================= */
export function Feed() {
  const { tr, b, n } = useL(); const { c } = useTheme(); const { liked, toggle, posts, name, blocked } = useApp(); const ok = (x: { who: string }) => !blocked.includes(x.who), st = STORIES.filter(ok);
  const St = ({ k, face, t, to, isNew, add }: any) => <Press label={t} onPress={to} style={{ width: 80, alignItems: 'center', opacity: 1 }}><View style={{ opacity: isNew || add ? 1 : 0.45 }}><Cro k={k} face={face} size={78} still /></View><T2 size={14} align="center" lines={1}>{t}</T2>{isNew ? <View style={{ position: 'absolute', top: 2, end: 4, width: 16, height: 16, borderRadius: 8, borderWidth: 3, borderColor: c.bg, backgroundColor: '#FF5E45' }} /> : null}{add ? <View style={{ position: 'absolute', top: 50, end: 4, width: 25, height: 25, borderRadius: 13, borderWidth: 3, borderColor: c.bg, backgroundColor: c.ink, alignItems: 'center', justifyContent: 'center' }}><Plus /></View> : null}</Press>;
  return <Screen tab noBack gap={24} left={<H size={32}>{tr('Feed', 'المجتمع')}</H>} right={<Row><Round icon="chat" label={tr('Messages', 'الرسائل')} onPress={() => go('/inbox')} /><Round icon="plus" label={tr('New post', 'منشور جديد')} onPress={() => go('/newpost')} /></Row>}>
    <Strip gap={2} style={{ marginBottom: -4 }}><St k="padel" face add t={tr('You', 'أنت')} to={() => go('/newpost')} />{st.map((s, i) => <St key={s.who} k={s.k} face={s.k === s.f} isNew t={b(s.n)} to={() => go('/story', { i })} />)}{(['turki', 'faisal'] as const).filter((x) => st.length && !blocked.includes(x)).map((x) => <St key={x} k={person(x).k} face t={b(NAME[x])} to={() => go('/story', { i: 0 })} />)}</Strip>
    {posts.map((p) => <Block key={p.id}><Who k="padel" face live size={64} t={name || b(NAME.you)} sub={tr('Just now', 'الحين')} /><Row between><Fill><T size={19}>{p.text}</T><S style={{ marginTop: 2 }}>{b(SPORT[p.sport])}</S></Fill><Cro k={p.sport} size={110} style={{ marginEnd: -6 }} /></Row></Block>)}
    {FEED.filter(ok).map((f) => { const who = person(f.who), on = liked.includes(f.id); return (
      <Block key={f.id}>
        <Who k={who.k} face size={64} t={b(who.name)} sub={b(f.at)} onPress={() => go('/buddy', { id: who.id })} right={<Press label={tr('Options', 'خيارات')} onPress={() => go('/report', { id: who.id })} style={{ width: 46, height: 46, alignItems: 'center', justifyContent: 'center' }}><IconMore /></Press>} />
        <Row between style={{ minHeight: 130 }}><Fill><T>{b(f.what)}</T><Num size={44} ltr={f.k === 'padel'}>{f.k === 'padel' ? f.big[0].split(' ').map((x) => `\u2066${n(x)}\u2069`).join('  ') : b(f.big)}</Num><S>{b(f.sub)}</S></Fill><Cro k={f.k} size={124} style={{ marginEnd: -10 }} /></Row>
        <Row gap={20}><Press label={tr('Respect', 'إعجاب')} on={on} onPress={() => toggle('liked', f.id)} style={{ flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 46 }}><Dot s={13} c={on ? LIGHT.padel[0] : c.dot} /><T2 size={16}>{`${n(f.likes + (on ? 1 : 0))} ${tr('respect', 'إعجاب')}`}</T2></Press><TextBtn sub label={`${n(f.comments)} ${tr('comments', 'تعليق')}`} onPress={() => go('/comments')} /><TextBtn sub label={tr('Share', 'شارك')} onPress={() => Share.share({ message: `${b(who.name)}: ${b(f.what)} ${b(f.big)}` }).catch(() => {})} /></Row>
      </Block>); })}
  </Screen>;
}
import { Icon } from '@/icons';
const Plus = () => { const { c } = useTheme(); return <Icon name="plus" size={13} w={4} color={c.bg} />; };
const IconMore = () => <Icon name="more" size={22} />;

export function Story() {
  const { width } = useWindowDimensions();
  const { tr, b, rtl } = useL(); const { c } = useTheme(); const ins = useSafeAreaInsets(); const focus = useIsFocused(); const { i: i0 } = useLocalSearchParams<{ i?: string }>(); const blocked = useApp((x) => x.blocked), all = STORIES.filter((x) => !blocked.includes(x.who)), list = all.length ? all : STORIES; const [i, setI] = useState(Math.min(list.length - 1, Number(i0 ?? 0))); const p = useRef(new Animated.Value(0)).current; const [v, setV] = useState('');
  const s = list[i]; const next = () => (i < list.length - 1 ? setI(i + 1) : back());
  useEffect(() => { if (v || !focus) return; p.setValue(0); const a = Animated.timing(p, { toValue: 1, duration: 6000, easing: Easing.linear, useNativeDriver: true }); a.start(({ finished }) => { if (finished) next(); }); return () => a.stop(); }, [i, !!v, focus]);
  return (
    <Seen.Provider value={focus}><KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={-ins.bottom} style={{ flex: 1, backgroundColor: c.bg, paddingTop: ins.top + 12 }}>
      <Row gap={5} style={{ paddingHorizontal: 20 }}>{list.map((_, k) => <View key={k} style={{ flex: 1, height: 4, borderRadius: 2, backgroundColor: c.dot, overflow: 'hidden' }}><Animated.View style={{ height: 4, borderRadius: 2, backgroundColor: c.ink, width: '100%', transformOrigin: rtl ? '100% 50%' : '0% 50%', transform: [{ scaleX: k < i ? 1 : k > i ? 0 : p }] }} /></View>)}</Row>
      <Row between style={{ paddingHorizontal: 20, marginTop: 10 }}><Row gap={8}><Cro k={s.f} face size={56} still /><View><T2 size={16}>{b(s.n)}</T2><S>{b(s.ago)}</S></View></Row><Round icon="close" label={tr('Close', 'إغلاق')} onPress={back} /></Row>
      <View style={{ flex: 1, justifyContent: 'center', paddingHorizontal: 24 }}><Pop k={i} style={{ alignItems: 'center' }}><Cro key={i} k={s.k} size={Math.min(300, width * 0.7)} /></Pop><Pop k={i} from="up" delay={120} style={{ gap: 10, marginTop: 18, alignItems: 'flex-start' }}><Chip light={s.k} size={15} label={b(s.tag)} style={{ minHeight: 38 }} /><H size={38}>{b(s.t)}</H></Pop>
        <Pressable accessibilityLabel={tr('Before', 'قبل')} onPress={() => { buzz(); setI(Math.max(0, i - 1)); }} style={{ position: 'absolute', start: 0, top: 0, bottom: 0, width: '32%' }} /><Pressable accessibilityLabel={tr('Next', 'بعد')} onPress={() => { buzz(); next(); }} style={{ position: 'absolute', end: 0, top: 0, bottom: 0, width: '68%' }} /></View>
      <Row style={{ paddingHorizontal: 20, marginBottom: ins.bottom + 16 }}><Field value={v} onChangeText={setV} placeholder={tr('Reply…', 'رد…')} accessibilityLabel={tr('Reply', 'رد')} returnKeyType="send" onSubmitEditing={() => setV('')} style={{ flex: 1, minWidth: 0, minHeight: 58, borderRadius: 29 }} /><Chip on label={tr('Join', 'انضم')} onPress={() => router.replace({ pathname: '/session', params: { id: s.to } } as any)} style={{ minHeight: 58, borderRadius: 29, paddingHorizontal: 28 }} /></Row>
    </KeyboardAvoidingView></Seen.Provider>
  );
}
export function Comments() {
  const { tr, b, n } = useL(); const [v, setV] = useState(''); const [mine, setMine] = useState<string[]>([]); const blocked = useApp((x) => x.blocked); const send = () => { if (v.trim()) { setMine([...mine, v.trim()]); setV(''); } };
  return <Sheet><Row between><H size={26}>{`${n(12 + mine.length)} ${tr('comments', 'تعليق')}`}</H><Round icon="close" label={tr('Close', 'إغلاق')} onPress={back} /></Row>
    <ScrollView style={{ maxHeight: 340, marginTop: 8 }} keyboardShouldPersistTaps="handled">{COMMENTS.filter((m) => !blocked.includes(m.who)).map((m, i) => { const p = person(m.who); return <Row key={i} style={{ minHeight: 88 }}><Cro k={p.k} face size={72} still style={{ marginStart: -6 }} /><Fill><Row gap={6}><T2 size={16}>{b(p.name)}</T2><S>{b(m.ago)}</S></Row><T>{b(m.text)}</T></Fill></Row>; })}{mine.map((x, i) => <Pop key={`m${i}`}><Row style={{ minHeight: 88 }}><Cro k="padel" face size={72} still style={{ marginStart: -6 }} /><Fill><Row gap={6}><T2 size={16}>{b(NAME.you)}</T2><S>{tr('now', 'الحين')}</S></Row><T>{x}</T></Fill></Row></Pop>)}</ScrollView>
    <Row style={{ marginTop: 10 }}><Field value={v} onChangeText={setV} onSubmitEditing={send} returnKeyType="send" placeholder={tr('Add a comment', 'اكتب تعليق')} accessibilityLabel={tr('Add a comment', 'اكتب تعليق')} style={{ flex: 1, minWidth: 0 }} /><Round icon="send" solid size={52} label={tr('Send', 'إرسال')} onPress={send} /></Row>
  </Sheet>;
}
export function NewPost() {
  const { tr, b } = useL(); const { set, posts, crew, sports } = useApp(); const [v, setV] = useState(''), [sp, setSp] = useState<SportId>(sports[0] ?? 'padel'), [tags, setTags] = useState<string[]>([]), [w, setW] = useState(0); const ppl = PEOPLE.filter((p) => crew.includes(p.id)).slice(0, 5);
  return <Screen x title={tr('New post', 'منشور جديد')} footer={<Go k={sp} off={!v.trim()} label={tr('Post', 'انشر')} onPress={() => { set({ posts: [{ id: String(Date.now()), text: v.trim(), sport: sp, at: Date.now() }, ...posts] }); if (router.canGoBack()) router.back(); router.navigate('/feed' as any); }} />}>
    <Row gap={8}><Cro k="padel" face mood={v ? 'happy' : 'auto'} size={94} style={{ marginStart: -8 }} /><Field big multiline value={v} onChangeText={setV} autoFocus placeholder={tr('What happened?', 'وش صار؟')} accessibilityLabel={tr('What happened?', 'وش صار؟')} style={{ flex: 1, minWidth: 0 }} /></Row>
    <View style={{ gap: 6 }}><S>{tr('Sport', 'الرياضة')}</S><SportStrip v={sp} set={setSp} /></View>
    {ppl.length ? <View style={{ gap: 6 }}><S>{tr('Tag your crew', 'اذكر شلّتك')}</S><Row gap={0} style={{ marginHorizontal: -8 }}>{ppl.map((p) => <Pick key={p.id} k={p.k} face size={70} ts={14} on={tags.includes(p.id)} label={b(p.name)} onPress={() => setTags(tags.includes(p.id) ? tags.filter((x) => x !== p.id) : [...tags, p.id])} style={{ flex: 1 }} />)}</Row></View> : null}
    <View style={{ gap: 8 }}><S>{tr('Who sees it', 'مين يشوفه')}</S><Seg items={[tr('Crew', 'الشلّة'), tr('Same gym', 'نفس النادي'), tr('Everyone', 'الكل')]} value={w} onChange={setW} /></View>
  </Screen>;
}

/* ================= Messages ================= */
export function Inbox() {
  const { tr, b, n } = useL(); const { requests: asked, set, blocked } = useApp(), requests = asked.filter((r) => !blocked.includes(r)); const [tab, setTab] = useState(0); const { c } = useTheme();
  const reply = (id: string, yes: boolean) => { set({ requests: requests.filter((r) => r !== id) }); if (yes) go('/chat', { who: id }); };
  return <Screen title={tr('Messages', 'الرسائل')} right={<Round icon="plus" label={tr('New message', 'رسالة جديدة')} onPress={() => go('/crew')} />} gap={6}>
    <Seg items={[tr('Buddies', 'أصحاب'), tr('Crews', 'شلل'), tr('Requests', 'طلبات') + (requests.length ? ` ${n(requests.length)}` : '')]} value={tab} onChange={setTab} />
    {tab < 2 ? (tab ? CREW_THREADS : BUDDY_THREADS).filter((t) => !blocked.includes(t.id)).map((t) => <Press key={t.id} label={b(t.name)} onPress={() => go('/chat', { who: t.id })} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 94 }}><Cro k={t.k} face={t.face} size={82} still style={{ marginStart: -8 }} /><Fill><Row between><T2>{b(t.name)}</T2><S>{b(t.time)}</S></Row><Row between><S lines={1} style={{ flex: 1 }}>{tab && blocked.includes(FIRST[t.id]?.[0]?.who) ? '' : b(t.msg)}</S>{t.unread ? <Dot s={11} c={LIGHT.padel[0]} /> : null}</Row></Fill></Press>)
      : <>{requests.map((id) => { const r = REQUESTS[id]; return <Row key={id} gap={12} style={{ minHeight: 160 }}><Cro k={r.k} face mood="listening" size={122} style={{ marginStart: -12 }} /><Fill><T2 size={21}>{b(r.name)}</T2><S>{b(r.sub)}</S><Row gap={12} style={{ marginTop: 12 }}><Chip on label={tr('Accept', 'موافق')} onPress={() => reply(id, true)} /><TextBtn sub label={tr('Not now', 'مو الحين')} onPress={() => reply(id, false)} /></Row></Fill></Row>; })}<S align="center" style={{ marginTop: 14 }}>{requests.length ? tr('They can’t message you until you accept.', 'ما يقدرون يراسلونك إلا إذا وافقت.') : tr('No requests right now.', 'ما فيه طلبات الحين.')}</S></>}
    <View style={{ height: 0, backgroundColor: c.bg }} />
  </Screen>;
}
const WAVE = [6, 10, 14, 8, 18, 22, 12, 16, 24, 20, 10, 14, 8, 12, 20, 24, 16, 10, 6, 12];
function Voice({ len, me }: { len: string; me: boolean }) {
  const { tr, n, rtl } = useL(); const { c } = useTheme(); const [at, setAt] = useState(-1); const fg = me ? c.bg : c.ink;
  useEffect(() => { if (at < 0) return; if (at >= WAVE.length) { setAt(-1); return; } const t = setTimeout(() => setAt(at + 1), 160); return () => clearTimeout(t); }, [at]);
  return <Press label={tr('Play voice note', 'تشغيل الرسالة الصوتية')} onPress={() => setAt(at < 0 ? 0 : -1)} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, paddingHorizontal: 16 }}><Svg width={16} height={16} viewBox="0 0 24 24" style={rtl ? { transform: [{ scaleX: -1 }] } : undefined}><Path d={at >= 0 ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M7 4v16l13-8z'} fill={fg} /></Svg><View style={{ flexDirection: 'row', alignItems: 'center', gap: 3, height: 26, direction: 'ltr' }}>{WAVE.map((h, i) => <View key={i} style={{ width: 3.5, height: h, borderRadius: 2, backgroundColor: fg, opacity: at >= 0 && i > at ? 0.35 : 1 }} />)}</View><T size={15} color={fg}>{n(len)}</T></Press>;
}
export function Chat() {
  const { tr, b, n } = useL(); const { c } = useTheme(); const ins = useSafeAreaInsets(); const { who = 'saud', title } = useLocalSearchParams<{ who?: string; title?: string }>(); const group = who.startsWith('g-'), id = group && title ? `g-${title}` : who; const { chats, set, blocked } = useApp();
  const th = [...BUDDY_THREADS, ...CREW_THREADS].find((t) => t.id === id), req = REQUESTS[id], p = person(id); const k: SportId = group ? th?.k ?? (title as SportId) ?? 'padel' : req?.k ?? p.k; const nm = group ? (th ? b(th.name) : tr(`${SPORT[k][0]} crew`, `شلّة ${SPORT[k][1]}`)) : req ? b(req.name) : b(p.name);
  const [v, setV] = useState(''), [tray, setTray] = useState(false), [rec, setRec] = useState(0); const sv = useRef<any>(null);
  const old: Said[] = (FIRST[id] ?? []).filter((m) => !group || !blocked.includes(m.who)).map((m) => ({ me: !!m.me, who: m.who, text: m.text ? b(m.text) : undefined, voice: m.voice, invite: m.invite })), list = [...old, ...(chats[id] ?? [])];
  const add = (m: Partial<Said>) => { set({ chats: { ...chats, [id]: [...(chats[id] ?? []), { me: true, ...m }] } }); setV(''); setTray(false); setTimeout(() => sv.current?.scrollToEnd({ animated: true }), 60); };
  useEffect(() => { if (!rec) return; const t = setTimeout(() => setRec(rec + 1), 1000); return () => clearTimeout(t); }, [rec]);
  const face = (m: Said): SportId => (req && !group ? req.k : person(m.who).k);
  return (
    <Screen scroll={false} left={<Row gap={8} style={{ flexShrink: 1 }}><Round icon="back" label={tr('Back', 'رجوع')} onPress={back} /><Press label={nm} onPress={() => (group ? go('/crew') : req ? undefined : go('/buddy', { id }))} style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flexShrink: 1 }}><Cro k={k} face={!group} size={54} still /><View style={{ flexShrink: 1 }}><T2 size={18} lines={1}>{nm}</T2><Row gap={6}><Dot s={8} /><S size={14}>{group ? tr('4 members', '٤ أعضاء') : tr('Same gym', 'نفس النادي')}</S></Row></View></Press></Row>} right={group ? <Round icon="ppl" label={tr('My crew', 'شلّتي')} onPress={() => go('/crew')} /> : <Round icon="more" label={tr('More', 'المزيد')} onPress={() => go('/report', { id })} />}>
      <ScrollView ref={sv} style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1, justifyContent: 'flex-end', paddingHorizontal: 20, paddingVertical: 14, gap: 12 }} keyboardShouldPersistTaps="handled" onContentSizeChange={() => sv.current?.scrollToEnd({ animated: false })}>
        <S align="center">{tr('Today 8:02 pm', 'اليوم ٨:٠٢ م')}</S>
        {list.map((m, i) => { const st = m.sticker !== undefined ? STICKERS[m.sticker] : null; return (
          <Pop key={i} from="up" style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 6, justifyContent: m.me ? 'flex-end' : 'flex-start' }}>
            {m.me ? null : <Cro k={face(m)} face size={46} still style={{ marginStart: -6 }} />}
            {st ? <View style={{ alignItems: 'center' }}><Cro k={st.k} face={st.face} mood={st.mood} size={104} /><T2 size={16} align="center">{b(st.name)}</T2></View>
              : m.invite ? <Fill gap={10}><Row gap={8}><Cro k="gym" size={88} /><Fill><S>{tr('Session invite', 'دعوة جلسة')}</S><T2 size={23}>{tr('Legs, Tue 8:00 pm', 'رجل، الثلاثاء ٨:٠٠ م')}</T2><S>{tr('Fitness Time, 75 min', 'فتنس تايم، ٧٥ دقيقة')}</S></Fill></Row><Row><Chip on label={tr('Accept', 'موافق')} onPress={() => go('/booked', { id: 'gym-0' })} /><Chip label={tr('Other time', 'وقت ثاني')} onPress={() => go('/time')} /></Row></Fill>
                : <View style={[{ maxWidth: '78%', borderRadius: 24, backgroundColor: m.me ? c.ink : c.card }, m.me ? { borderBottomEndRadius: 8 } : { borderBottomStartRadius: 8 }]}>{m.voice ? <Voice len={m.voice} me={m.me} /> : <T size={17} color={m.me ? c.bg : c.ink} style={{ paddingVertical: 11, paddingHorizontal: 18 }}>{m.text}</T>}</View>}
          </Pop>); })}
      </ScrollView>
      {tray ? <Pop from="up" style={{ paddingHorizontal: 14, paddingBottom: 10 }}><Grid cols={3} gap={8}>{STICKERS.map((s, i) => <Press key={i} label={b(s.name)} onPress={() => add({ sticker: i })} style={{ alignItems: 'center' }}><Cro k={s.k} face={s.face} mood={s.mood} size={88} still /><T2 size={15} align="center">{b(s.name)}</T2></Press>)}</Grid></Pop> : null}
      <Row gap={7} style={{ paddingHorizontal: 16, paddingTop: 6, paddingBottom: ins.bottom + 14 }}>
        <Round icon="cal" size={50} label={tr('Propose a session', 'اقترح جلسة')} onPress={() => go('/create')} /><Round icon="smile" size={50} solid={tray} label={tr('Stickers', 'ملصقات')} onPress={() => setTray(!tray)} />
        <Field value={v} onChangeText={setV} onFocus={() => setTray(false)} onSubmitEditing={() => v.trim() && add({ text: v.trim() })} returnKeyType="send" editable={!rec} placeholder={rec ? `${tr('Recording', 'يسجّل')} ${n(`0:${String(rec - 1).padStart(2, '0')}`)}` : tr('Message', 'رسالة')} accessibilityLabel={tr('Message', 'رسالة')} style={{ flex: 1, minWidth: 0, paddingHorizontal: 18 }} />
        {v.trim() ? <Round icon="send" solid size={50} label={tr('Send', 'إرسال')} onPress={() => add({ text: v.trim() })} /> : rec ? <Pulse><Round icon="mic" solid size={50} label={tr('Send voice note', 'أرسل الصوت')} onPress={() => { add({ voice: `0:${String(Math.max(1, rec - 1)).padStart(2, '0')}` }); setRec(0); }} /></Pulse> : <Round icon="mic" size={50} label={tr('Voice note', 'رسالة صوتية')} onPress={() => (PREVIEW ? Alert.alert(tr('No voice notes yet', 'الرسائل الصوتية ما بدأت'), tr('This preview doesn’t record sound.', 'النسخة التجريبية ما تسجّل الصوت.')) : setRec(1))} />}
      </Row>
    </Screen>
  );
}
void SHORT; void ([] as B[]);
