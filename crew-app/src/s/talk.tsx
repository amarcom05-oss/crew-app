import { Fragment, useContext, useEffect, useRef, useState } from 'react';
import { Alert, Animated, Easing, KeyboardAvoidingView, Platform, Pressable, ScrollView, Share, View, useWindowDimensions } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { router, useIsFocused, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ahead, B, BUDDY_THREADS, CLUBS, crewOnly, firstOf, GYMS, inviteTo, reaches, threadsFor, WHOM, COMMENTS, CREW_THREADS, dayName, FEED, FIRST, inIt, NAME, openById, PEOPLE, person, REQUESTS, SHORT, SPORT, SportId, started, STICKERS, storiesFor, STORIES, Thread, dayInFull, daysTo, PRODUCTS } from '@/data';
import { PREVIEW, Said, useApp, useL, useThis } from '@/store';
import { LIGHT, useTheme } from '@/theme';
import { Seen } from '@/cro';
import { back, Block, buzz, Chip, Cro, Dot, Field, Fill, go, Go, Grid, H, Next, Num, Pick, Pop, Press, Pulse, Round, Row, S, Screen, Seg, Sheet, Strip, T, T2, TextBtn, TopBar, useCell, usePad, useRoom, Who } from '@/kit';
import { Shut, SportStrip, useHidden, useShut } from './play';

/* ================= Feed: the best of it, then posts, clubs and offers, each on its own ================= */
export function Feed() {
  const { tr, b } = useL(); const { posts, blocked, joined, due } = useApp(); const [at, setAt] = useState(0); useIsFocused(); /* what is over is gone when you come back */ const ok = (x: { who: string }) => !blocked.includes(x.who), st = storiesFor(blocked, joined, due), live = ok({ who: 'noura' }) && ok({ who: 'faisal' }), comma = tr(', ', '، ');
  const fresh = posts.filter(isNew), older = posts.filter((p) => !isNew(p)); /* what you just wrote comes before everything */
  useEffect(() => setAt(0), [posts.length]);
  return <Screen tab noBack gap={26} fresh={posts.length} left={<H size={32}>{tr('Feed', 'المجتمع')}</H>} right={<Row><Round icon="chat" label={tr('Messages', 'الرسائل')} onPress={() => go('/inbox')} /><Round icon="pen" label={tr('New post', 'منشور جديد')} onPress={() => go('/newpost')} /></Row>}>
    <Seg page items={[tr('Posts', 'منشورات'), tr('Clubs', 'نوادي'), tr('Perks', 'عروض')]} value={at} onChange={setAt} />
    <Pop k={at} from="up" style={{ gap: 14 }}>{at === 0 ? <>{fresh.map((p) => <Mine key={p.id} p={p} />)}{live || st.length ? <Part t={tr('Highlights', 'أبرز اللي صاير')} gap={10} style={{ marginBottom: 14 }}><Brights>{live ? <Live /> : null}{st.map((s) => <Bright key={s.who} k={s.f} light={s.k} face about={`${b(s.n)}${comma}${b(s.ago)}`} t={b(s.t)} sub={b(s.tag)} act={tr('See it', 'شوفها')} onPress={() => go('/story', { who: s.who })} />)}</Brights></Part> : null}<View accessibilityRole="header"><T2 size={25}>{tr('Latest posts', 'آخر المنشورات')}</T2></View><Compose />{older.map((p) => <Mine key={p.id} p={p} />)}{FEED.filter(ok).map((f) => <Block now key={f.id}><Post f={f} /></Block>)}</> : at === 1 ? <AtClubs /> : <AtOffers />}</Pop>
  </Screen>;
}
/** The way to write something, in the place where it will show. */
function Compose() {
  const { tr } = useL(); const { c } = useTheme();
  return <Press label={tr('What happened?', 'وش صار معك؟')} onPress={() => go('/newpost')} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 72, borderRadius: 34, backgroundColor: c.pane, paddingStart: 14, paddingEnd: 18 }}><Cro k="padel" face size={56} still /><Fill><T sub>{tr('What happened? Tell people.', 'وش صار معك؟ قول للناس.')}</T></Fill><Icon name="pen" size={22} color={c.ink} /></Press>;
}
const isNew = (p: { at: number }) => Date.now() - p.at < 3600e3;
/** A post of your own. */
function Mine({ p }: { p: { text: string; sport: SportId; at: number } }) {
  const { tr, b } = useL(); const name = useApp((s) => s.name);
  return <Pane><Who k="padel" face live size={58} t={name || b(NAME.you)} sub={!(p.at > 0) || isNew(p) ? tr('Just now', 'الحين') : daysTo(p.at) === 0 ? tr('Today', 'اليوم') : b(dayInFull(p.at))} /><Row between><Fill><T size={19}>{p.text}</T><S style={{ marginTop: 2 }}>{b(SPORT[p.sport])}</S></Fill><Cro k={p.sport} size={96} style={{ marginEnd: -6 }} /></Row></Pane>;
}
/** What someone did: who and where, the result, and what you can do with it. */
function Post({ f }: { f: (typeof FEED)[number] }) {
  const { tr, b, n } = useL(); const { c } = useTheme(); const { rtl } = useL(); const { liked, toggle, crew } = useApp(), tight = useRoom() < 300, who = person(f.who), on = liked.includes(f.id);
  return <Pane style={{ paddingBottom: 6 }}>
    <Who k={who.k} face size={58} t={b(who.name)} sub={crew.includes(who.id) ? `${tr('Your crew, ', 'من شلّتك، ')}${b(f.at)}` : b(f.at)} onPress={() => go('/buddy', { id: who.id })} right={<Press label={tr('Options', 'خيارات')} onPress={() => go('/report', { id: who.id })} style={{ width: 46, height: 46, alignItems: 'center', justifyContent: 'center', marginEnd: -8 }}><Icon name="more" size={22} /></Press>} />
    <Row between gap={4} style={{ minHeight: 112 }}><Fill><T>{b(f.what)}</T><Num size={tight ? 34 : 40} ltr={f.k === 'padel' && !rtl}>{f.k === 'padel' ? f.big[0].split(' ').map((x) => `\u2066${n(x)}\u2069`).join('  ') : b(f.big)}</Num><S>{b(f.sub)}</S></Fill><Cro k={f.k} size={tight ? 78 : 100} style={{ marginEnd: -6 }} /></Row>
    <Row gap={tight ? 6 : 18}><Press label={tr('Respect', 'إعجاب')} on={on} onPress={() => toggle('liked', f.id)} style={{ flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 46 }}><Dot s={13} c={on ? LIGHT.padel[0] : c.dot} /><T2 size={16}>{`${n(f.likes + (on ? 1 : 0))} ${tr('respect', 'إعجاب')}`}</T2></Press><TextBtn sub label={`${n(f.comments)} ${tr('comments', 'تعليق')}`} onPress={() => go('/comments')} /><TextBtn sub label={tr('Share', 'شارك')} onPress={() => Share.share({ message: `${b(who.name)}: ${b(f.what)} ${b(f.big)}` }).catch(() => {})} /></Row>
  </Pane>;
}
/** The name of a panel, and the page with all of it. */
function Name({ t, onAll }: { t: string; onAll?: () => void }) {
  const { tr } = useL();
  return <Row between style={{ minHeight: 34 }}><View accessibilityRole="header"><T2 size={20}>{t}</T2></View>{onAll ? <TextBtn sub label={tr('See all', 'شف الكل')} onPress={onAll} style={{ marginVertical: -6 }} /> : null}</Row>;
}
/** The club of the month is not repeated in the list under it. */
function AtClubs() {
  const { tr } = useL();
  return <><Pane><MonthClub /></Pane><Pane><Name t={tr('Clubs near you', 'نوادي قريبة منك')} onAll={() => go('/clubs')} />{CLUBS.filter((q) => q.id !== 'c1').map((q) => <ClubRow key={q.id} q={q} pane />)}</Pane><Row><Chip icon="plus" size={15} label={tr('Start a club', 'أنشئ نادي')} onPress={() => go('/newclub')} /></Row></>;
}
function AtOffers() {
  const { tr, b } = useL(); const { splitClaimed: mine, mySplit: own, blocked } = useApp(); /* yours takes the place of Reem’s, as on its own page */
  return <>{own || !blocked.includes('reem') ? <Pane><Name t={tr('Split it with someone', 'قسّمها مع غيرك')} /><Who k={own ? 'padel' : 'gym'} face size={76} h={96} t={own ? tr('The split you started', 'التقسيمة اللي بديتها') : tr('Reem is sharing a protein tub', 'ريم تتقاسم علبة بروتين')} sub={own ? b(PRODUCTS[own.product].n) : mine ? tr('Your share is booked', 'حصتك محجوزة') : tr('1 share left, 70 SAR', 'باقي حصة وحدة، ٧٠ ريال')} right={<Next />} onPress={() => go('/split')} /></Pane> : null}
    <Pane><Name t={tr('Partner deals', 'عروض الشركاء')} onAll={() => go('/perks')} /><Deals /></Pane><Ad /></>;
}
import { Ad, ClubRow, Deals, Live, MonthClub } from './home';
import { Bright, Brights, Pane, Part } from '@/parts';
import { Icon } from '@/icons';

export function Story() {
  const { width } = useWindowDimensions(), pad = usePad();
  const { tr, b, rtl } = useL(); const { c } = useTheme(); const ins = useSafeAreaInsets(); const up = useContext(Seen), focus = useIsFocused() && up; const { who } = useLocalSearchParams<{ who?: string }>(); const [list] = useState(() => { const { blocked, joined, due } = useApp.getState(), all = storiesFor(blocked, joined, due); return all.length ? all : STORIES; }); /* it stays as it was when you opened it */ const [i, setI] = useState(() => Math.max(0, list.findIndex((x) => x.who === who))); const p = useRef(new Animated.Value(0)).current; const [v, setV] = useState('');
  const s = list[i]; const next = () => (i < list.length - 1 ? setI(i + 1) : back());
  useEffect(() => { if (v || !focus) return; p.setValue(0); const a = Animated.timing(p, { toValue: 1, duration: 6000, easing: Easing.linear, useNativeDriver: true }); a.start(({ finished }) => { if (finished) next(); }); return () => a.stop(); }, [i, !!v, focus]);
  return (
    <Seen.Provider value={focus}><KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={-ins.bottom} style={{ flex: 1, backgroundColor: c.bg, paddingTop: ins.top + 12 }}>
      <Row gap={5} style={{ paddingHorizontal: pad - 4 }}>{list.map((_, k) => <View key={k} style={{ flex: 1, height: 4, borderRadius: 2, backgroundColor: c.dot, overflow: 'hidden' }}><Animated.View style={{ height: 4, borderRadius: 2, backgroundColor: c.ink, width: '100%', transformOrigin: rtl ? '100% 50%' : '0% 50%', transform: [{ scaleX: k < i ? 1 : k > i ? 0 : p }] }} /></View>)}</Row>
      <Row between style={{ paddingHorizontal: pad - 4, marginTop: 10 }}><Row gap={8}><Cro k={s.f} face size={56} still /><View><T2 size={16}>{b(s.n)}</T2><S>{b(s.ago)}</S></View></Row><TopBar><Round icon="close" label={tr('Close', 'إغلاق')} onPress={back} /></TopBar></Row>
      <View style={{ flex: 1, justifyContent: 'center', paddingHorizontal: pad }}><Pop k={i} style={{ alignItems: 'center' }}><Cro key={i} k={s.k} size={Math.min(300, width * 0.7)} /></Pop><Pop k={i} from="up" delay={120} style={{ gap: 10, marginTop: 18, alignItems: 'flex-start' }}><Chip light={s.k} size={15} label={b(s.tag)} style={{ minHeight: 38 }} /><H size={38}>{b(s.t)}</H></Pop>
        <Pressable accessibilityLabel={tr('Before', 'قبل')} onPress={() => { buzz(); setI(Math.max(0, i - 1)); }} style={{ position: 'absolute', start: 0, top: 0, bottom: 0, width: '32%' }} /><Pressable accessibilityLabel={tr('Next', 'بعد')} onPress={() => { buzz(); next(); }} style={{ position: 'absolute', end: 0, top: 0, bottom: 0, width: '68%' }} /></View>
      <Row style={{ paddingHorizontal: pad - 4, marginBottom: ins.bottom + 16 }}><Field value={v} onChangeText={setV} placeholder={tr('Reply…', 'رد…')} accessibilityLabel={tr('Reply', 'رد')} returnKeyType="send" onSubmitEditing={() => setV('')} style={{ flex: 1, minWidth: 0, minHeight: 58, borderRadius: 29 }} /><Chip on label={started(s.to) ? tr('Details', 'التفاصيل') : tr('Join', 'انضم')} onPress={() => router.replace({ pathname: '/session', params: { id: s.to } } as any)} style={{ minHeight: 58, borderRadius: 29, paddingHorizontal: 28 }} /></Row>
    </KeyboardAvoidingView></Seen.Provider>
  );
}
export function Comments() {
  const { tr, b, n } = useL(); const [v, setV] = useState(''); const [mine, setMine] = useState<string[]>([]); const blocked = useApp((x) => x.blocked); const send = () => { if (v.trim()) { setMine([...mine, v.trim()]); setV(''); } };
  return <Sheet><Row between><H size={26}>{`${n(12 + mine.length)} ${tr('comments', 'تعليق')}`}</H><TopBar><Round icon="close" label={tr('Close', 'إغلاق')} onPress={back} /></TopBar></Row>
    <ScrollView style={{ maxHeight: 340, marginTop: 8 }} keyboardShouldPersistTaps="handled">{COMMENTS.filter((m) => !blocked.includes(m.who)).map((m, i) => { const p = person(m.who); return <Row key={i} style={{ minHeight: 88 }}><Cro k={p.k} face size={72} still style={{ marginStart: -6 }} /><Fill><Row gap={6}><T2 size={16}>{b(p.name)}</T2><S>{b(m.ago)}</S></Row><T>{b(m.text)}</T></Fill></Row>; })}{mine.map((x, i) => <Pop key={`m${i}`}><Row style={{ minHeight: 88 }}><Cro k="padel" face size={72} still style={{ marginStart: -6 }} /><Fill><Row gap={6}><T2 size={16}>{b(NAME.you)}</T2><S>{tr('now', 'الحين')}</S></Row><T>{x}</T></Fill></Row></Pop>)}</ScrollView>
    <Row style={{ marginTop: 10 }}><Field value={v} onChangeText={setV} onSubmitEditing={send} returnKeyType="send" placeholder={tr('Add a comment', 'اكتب تعليق')} accessibilityLabel={tr('Add a comment', 'اكتب تعليق')} style={{ flex: 1, minWidth: 0 }} /><Round icon="send" solid size={52} label={tr('Send', 'إرسال')} onPress={send} /></Row>
  </Sheet>;
}
export function NewPost() {
  const { tr, b } = useL(); const { set, posts, crew, sports, seenBy } = useApp(); const [v, setV] = useState(''), [sp, setSp] = useState<SportId>(sports[0] ?? 'padel'), [tags, setTags] = useState<string[]>([]), [w, setW] = useState(0); const ppl = PEOPLE.filter((p) => crew.includes(p.id)).slice(0, 5), five = useCell(Math.max(4, ppl.length), 70);
  return <Screen x title={tr('New post', 'منشور جديد')} footer={<Go k={sp} off={!v.trim()} label={tr('Post', 'انشر')} onPress={() => { set({ posts: [{ id: String(Date.now()), text: v.trim(), sport: sp, at: Date.now() }, ...posts] }); if (router.canGoBack()) router.back(); router.navigate('/feed' as any); }} />}>
    <Row gap={8}><Cro k="padel" face mood={v ? 'happy' : 'auto'} size={94} style={{ marginStart: -8 }} /><Field big multiline value={v} onChangeText={setV} autoFocus placeholder={tr('What happened?', 'وش صار؟')} accessibilityLabel={tr('What happened?', 'وش صار؟')} style={{ flex: 1, minWidth: 0 }} /></Row>
    <View style={{ gap: 6 }}><S>{tr('Sport', 'الرياضة')}</S><SportStrip v={sp} set={setSp} /></View>
    {ppl.length ? <View style={{ gap: 6 }}><S>{tr('Tag your crew', 'اذكر شلّتك')}</S><Row gap={0} style={five.row}>{ppl.map((p) => <Pick key={p.id} k={p.k} face size={five.size} ts={14} on={tags.includes(p.id)} label={b(p.name)} onPress={() => setTags(tags.includes(p.id) ? tags.filter((x) => x !== p.id) : [...tags, p.id])} style={{ width: `${100 / Math.max(4, ppl.length)}%` }} />)}</Row></View> : null}
    <View style={{ gap: 8 }}><S>{tr('Who sees it', 'مين يشوفه')}</S><Seg items={[tr('Crew', 'الشلّة'), tr('Same gym', 'نفس النادي'), b(WHOM[seenBy])]} value={w} onChange={setW} />{seenBy === 'all' ? null : <S>{seenBy === 'women' ? tr('Like your profile, it doesn’t show to men outside your crew.', 'زي ملفك، ما يشوفه رجال من برّا شلّتك.') : tr('Like your profile, it doesn’t show to women outside your crew.', 'زي ملفك، ما يشوفه نساء من برّا شلّتك.')}</S>}</View>
  </Screen>;
}

/* ================= Messages ================= */
export function Inbox() {
  const { tr, b, n } = useL(); const { requests: asked, set, blocked, joined, due, me, seenBy, chats, findMe, gym } = useApp(), mine: Thread[] = ahead(joined, [], due).map((x) => ({ id: `g-${x.id}`, k: x.k, face: false, name: chatName(x.k, x.when, x.time), msg: ['The people in your session', 'اللي معك في الجلسة'], time: ['', ''] })), requests = asked.filter((r) => !blocked.includes(r) && me !== 'woman' /* the examples are from men */ && reaches(r, seenBy) && !crewOnly(findMe, gym)); const [tab, setTab] = useState(0); const { c } = useTheme();
  const reply = (id: string, yes: boolean) => { set({ requests: asked.filter((r) => r !== id) }); if (yes) go('/chat', { who: id }); };
  return <Screen title={tr('Messages', 'الرسائل')} right={<Round icon="plus" label={tr('New message', 'رسالة جديدة')} onPress={() => go('/crew')} />} gap={6}>
    <Seg items={[tr('Buddies', 'أصحاب'), tr('Groups', 'قروبات'), tr('Requests', 'طلبات') + (requests.length ? ` ${n(requests.length)}` : '')]} value={tab} onChange={setTab} page />
    {tab < 2 ? (tab ? [...mine, ...CREW_THREADS] : threadsFor(me, seenBy, Object.keys(chats).filter((id) => !id.startsWith('g-') && chats[id].length))).filter((t) => !blocked.includes(t.id)).map((t) => <Press key={t.id} label={b(t.name)} onPress={() => go('/chat', { who: t.id })} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 94 }}><Cro k={t.k} face={t.face} size={82} still style={{ marginStart: -8 }} /><Fill><Row between><T2>{b(t.name)}</T2><S>{b(t.time)}</S></Row><Row between><S lines={1} style={{ flex: 1 }}>{tab && blocked.includes(FIRST[t.id]?.[0]?.who) ? '' : b(t.msg)}</S>{t.unread ? <Dot s={11} c={LIGHT.padel[0]} /> : null}</Row></Fill></Press>)
      : <>{requests.map((id) => { const r = REQUESTS[id]; return <Row key={id} gap={12} style={{ minHeight: 160 }}><Cro k={r.k} face mood="listening" size={122} style={{ marginStart: -12 }} /><Fill><T2 size={21}>{b(r.name)}</T2><S>{id === 'r1' && gym < 0 ? tr('Wants to train with you', 'يبي يتمرّن معك') : b(r.sub)}</S><Row gap={12} style={{ marginTop: 12 }}><Chip on label={tr('Accept', 'موافق')} onPress={() => reply(id, true)} /><TextBtn sub label={tr('Not now', 'مو الحين')} onPress={() => reply(id, false)} /></Row></Fill></Row>; })}<S align="center" style={{ marginTop: 14 }}>{requests.length ? tr('They can’t message you until you accept.', 'ما يقدرون يراسلونك إلا إذا وافقت.') : tr('No requests right now.', 'ما فيه طلبات الحين.')}</S></>}
    {PREVIEW ? <S align="center" style={{ marginTop: 14 }}>{tr('Preview: these people and messages are examples.', 'نسخة تجريبية: هالناس والرسائل أمثلة.')}</S> : null}
    <View style={{ height: 0, backgroundColor: c.bg }} />
  </Screen>;
}
/** A session's chat carries the session's name. */
const chatName = (k: SportId, when: B, time: B): B => [`${SPORT[k][0]}, ${when[0]} ${time[0]}`, `${SPORT[k][1]}، ${when[1]} ${time[1]}`];
const WAVE = [6, 10, 14, 8, 18, 22, 12, 16, 24, 20, 10, 14, 8, 12, 20, 24, 16, 10, 6, 12];
function Voice({ len, me }: { len: string; me: boolean }) {
  const { tr, n, rtl } = useL(); const { c } = useTheme(); const [at, setAt] = useState(-1); const fg = me ? c.bg : c.ink;
  useEffect(() => { if (at < 0) return; if (at >= WAVE.length) { setAt(-1); return; } const t = setTimeout(() => setAt(at + 1), 160); return () => clearTimeout(t); }, [at]);
  return <Press label={tr('Play voice note', 'تشغيل الرسالة الصوتية')} onPress={() => setAt(at < 0 ? 0 : -1)} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, paddingHorizontal: 16 }}><Svg width={16} height={16} viewBox="0 0 24 24" style={rtl ? { transform: [{ scaleX: -1 }] } : undefined}><Path d={at >= 0 ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M7 4v16l13-8z'} fill={fg} /></Svg><View style={{ flexDirection: 'row', alignItems: 'center', gap: 3, height: 26, direction: 'ltr' }}>{WAVE.map((h, i) => <View key={i} style={{ width: 3.5, height: h, borderRadius: 2, backgroundColor: fg, opacity: at >= 0 && i > at ? 0.35 : 1 }} />)}</View><T size={15} color={fg}>{n(len)}</T></Press>;
}
export function Chat() { const { who = '', title } = useLocalSearchParams<{ who?: string; title?: string }>(), shut = useShut(who.startsWith('g-') ? title || who.slice(2) : undefined), hidden = useHidden(who); return shut ? <Shut who={shut} /> : hidden ? <Shut person who={hidden} /> : <Talk />; }
function Talk() {
  const pad = usePad();
  const { tr, b, n } = useL(); const { c } = useTheme(); const ins = useSafeAreaInsets(); const { who = 'saud', title } = useLocalSearchParams<{ who?: string; title?: string }>(); const group = who.startsWith('g-'), id = group && title ? `g-${title}` : who; const { chats, set, blocked, me, seenBy, crew, gym } = useApp();
  const [gid, on] = useThis(id.slice(2)), game = group ? openById(gid) : undefined, when = game ? dayName(on) : null, cid = game ? `g-${gid}` : id /* where its words are kept */;
  const th = [...BUDDY_THREADS, ...CREW_THREADS].find((t) => t.id === id), req = REQUESTS[id], p = person(id); const k: SportId = game ? game.sport : group ? th?.k ?? (title as SportId) ?? 'padel' : req?.k ?? p.k; const nm = game ? b(SPORT[k]) : group ? (th ? b(th.name) : tr(`${SPORT[k][0]} group`, `قروب ${SPORT[k][1]}`)) : req ? b(req.name) : b(p.name);
  const [v, setV] = useState(''), [tray, setTray] = useState(false), [rec, setRec] = useState(0); const sv = useRef<any>(null);
  const old: Said[] = (game ? [{ who: inIt(game)[0]?.id ?? 'saud', text: ['Hi! See you there. Tell us here if you’re late.', 'هلا! نشوفك هناك. إذا بتتأخر قل لنا هنا.'] as B }] : firstOf(id, me, seenBy)).filter((m) => !group || !blocked.includes(m.who)).map((m) => ({ me: false, who: m.who, text: m.text ? b(m.text) : undefined, voice: m.voice, invite: m.invite })), list = [...old, ...(chats[cid] ?? [])];
  const add = (m: Partial<Said>) => { set({ chats: { ...chats, [cid]: [...(chats[cid] ?? []), { me: true, ...m }] } }); setV(''); setTray(false); setTimeout(() => sv.current?.scrollToEnd({ animated: true }), 60); };
  useEffect(() => { if (!rec) return; const t = setTimeout(() => setRec(rec + 1), 1000); return () => clearTimeout(t); }, [rec]);
  const inv = inviteTo(me), late = started(inv.id);
  const face = (m: Said): SportId => (req && !group ? req.k : person(m.who).k);
  return (
    <Screen scroll={false} left={<Row gap={8} style={{ flexShrink: 1 }}><Round icon="back" label={tr('Back', 'رجوع')} onPress={back} /><Press label={nm} onPress={() => (game ? go('/session', { id: gid }) : group ? go('/crew') : req ? undefined : go('/buddy', { id }))} style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flexShrink: 1 }}><Cro k={k} face={!group} size={54} still /><View style={{ flexShrink: 1 }}><T2 size={18} lines={1}>{nm}</T2><Row gap={6}>{game || group || p.online ? <Dot s={8} /> : null}<S size={14}>{game ? `${b(when!)} ${b(game.time)}` : group ? tr('4 members', '٤ أعضاء') : req ? tr('Message request', 'طلب جديد') : gym >= 0 && p.gym === GYMS[gym] ? tr('Same gym', 'نفس النادي') : b(p.gym)}</S></Row></View></Press></Row>} right={game ? <Round icon="cal" label={tr('The session', 'الجلسة')} onPress={() => go('/session', { id: gid })} /> : group ? <Round icon="ppl" label={tr('My crew', 'شلّتي')} onPress={() => go('/crew')} /> : <Round icon="more" label={tr('More', 'المزيد')} onPress={() => go('/report', { id })} />}>
      <ScrollView ref={sv} style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1, justifyContent: 'flex-end', paddingHorizontal: pad - 4, paddingVertical: 14, gap: 12 }} keyboardShouldPersistTaps="handled" onContentSizeChange={() => sv.current?.scrollToEnd({ animated: false })}>
        {PREVIEW ? <S align="center">{tr('Preview: what you write reaches nobody.', 'نسخة تجريبية: اللي تكتبه ما يوصل لأحد.')}</S> : null}{group || crew.includes(id) || reaches(id, seenBy) ? null : <S align="center">{seenBy === 'women' ? tr('Your profile is for women only, but someone you message can see it and reply.', 'ملفك للنساء بس، لكن إذا راسلته بيشوف ملفك ويقدر يرد عليك.') : tr('Your profile is for men only, but someone you message can see it and reply.', 'ملفك للرجال بس، لكن إذا راسلتها بتشوف ملفك وتقدر ترد عليك.')}</S>}{old.length && !game ? <S align="center">{tr('Yesterday', 'أمس')}</S> : null}
        {list.map((m, i) => { const st = m.sticker !== undefined ? STICKERS[m.sticker] : null; return (
          <Pop key={i} from="up" style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 6, justifyContent: m.me ? 'flex-end' : 'flex-start' }}>
            {m.me ? null : <Cro k={face(m)} face size={46} still style={{ marginStart: -6 }} />}
            {st ? <View style={{ alignItems: 'center' }}><Cro k={st.k} face={st.face} mood={st.mood} size={104} /><T2 size={16} align="center">{b(st.name)}</T2></View>
              : m.invite ? <Fill gap={10}><Row gap={8}><Cro k="gym" size={88} /><Fill><S>{tr('Session invite', 'دعوة جلسة')}</S><T2 size={23}>{b(inv.what)}</T2><S>{b(inv.at)}</S>{late ? <S>{tr('It has already started.', 'بدأت خلاص.')}</S> : null}</Fill></Row><Row>{late ? null : <Chip on label={tr('Accept', 'موافق')} onPress={() => go('/booked', { id: inv.id })} />}<Chip label={tr('Other time', 'وقت ثاني')} onPress={() => { useApp.getState().setDraft({ sport: 'gym' }); go('/create', { guest: id }); }} /></Row></Fill>
                : <View style={[{ maxWidth: '78%', borderRadius: 24, backgroundColor: m.me ? c.ink : c.card }, m.me ? { borderBottomEndRadius: 8 } : { borderBottomStartRadius: 8 }]}>{m.voice ? <Voice len={m.voice} me={m.me} /> : <T size={17} color={m.me ? c.bg : c.ink} style={{ paddingVertical: 11, paddingHorizontal: 18 }}>{m.text}</T>}</View>}
          </Pop>); })}
      </ScrollView>
      {tray ? <Pop from="up" style={{ paddingHorizontal: pad - 10, paddingBottom: 10 }}><Grid cols={3} gap={8}>{STICKERS.map((s, i) => <Press key={i} label={b(s.name)} onPress={() => add({ sticker: i })} style={{ alignItems: 'center' }}><Cro k={s.k} face={s.face} mood={s.mood} size={88} still /><T2 size={15} align="center">{b(s.name)}</T2></Press>)}</Grid></Pop> : null}
      <Row gap={7} style={{ paddingHorizontal: pad - 8, paddingTop: 6, paddingBottom: ins.bottom + 14 }}>
        <Round icon="cal" size={50} label={tr('Propose a session', 'اقترح جلسة')} onPress={() => { useApp.getState().setDraft({ sport: k }); go('/create', { guest: game ? cid : id }); }} /><Round icon="smile" size={50} solid={tray} label={tr('Stickers', 'ملصقات')} onPress={() => setTray(!tray)} />
        <Field value={v} onChangeText={setV} onFocus={() => setTray(false)} onSubmitEditing={() => v.trim() && add({ text: v.trim() })} returnKeyType="send" editable={!rec} placeholder={rec ? `${tr('Recording', 'يسجّل')} ${n(`0:${String(rec - 1).padStart(2, '0')}`)}` : tr('Message', 'رسالة')} accessibilityLabel={tr('Message', 'رسالة')} style={{ flex: 1, minWidth: 0, paddingHorizontal: 18 }} />
        {v.trim() ? <Round icon="send" solid size={50} label={tr('Send', 'إرسال')} onPress={() => add({ text: v.trim() })} /> : rec ? <Pulse><Round icon="mic" solid size={50} label={tr('Send voice note', 'أرسل الصوت')} onPress={() => { add({ voice: `0:${String(Math.max(1, rec - 1)).padStart(2, '0')}` }); setRec(0); }} /></Pulse> : <Round icon="mic" size={50} label={tr('Voice note', 'رسالة صوتية')} onPress={() => (PREVIEW ? Alert.alert(tr('No voice notes yet', 'الرسائل الصوتية ما بدأت'), tr('This preview doesn’t record sound.', 'النسخة التجريبية ما تسجّل الصوت.')) : setRec(1))} />}
      </Row>
    </Screen>
  );
}
void SHORT; void ([] as B[]);
