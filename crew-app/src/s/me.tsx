import { useState } from 'react';
import { Alert, Linking, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { DAYS, GYMS, known, MAIN, NAME, openById, SHORT, SPORT, SportId, TIMES, VENUES, B } from '@/data';
import { Appearance, FindMe, PREVIEW, SUPPORT, useApp, useL } from '@/store';
import { useTheme } from '@/theme';
import { back, Chip, Cro, Dot, Fact, Field, Fill, Glide, Go, go, H, Line, Next, Num, Pop, Press, Radio, Round, Row, S, Screen, Seg, Sheet, SwRow, T, T2, TextBtn, Who } from '@/kit';

const hasC = (k: SportId) => (MAIN.includes(k) ? k : 'gym');
export function Profile() {
  const { tr, b, n } = useL(); const st = useApp(); const up = st.joined.length + st.hosted.length, mine = st.sports.filter((k) => MAIN.includes(k)).slice(0, 4);
  return <Screen tab noBack left={<H size={32}>{tr('Profile', 'حسابي')}</H>} right={<Row><Round icon="scan" label={tr('My code', 'كودي')} onPress={() => go('/qr')} /><Round icon="set" label={tr('Settings', 'الإعدادات')} onPress={() => go('/settings')} /></Row>} gap={18}>
    <Row gap={6}><Cro k="padel" face size={142} style={{ marginStart: -16 }} /><Fill><H size={31}>{st.name || tr('Your name', 'اسمك')}</H><S>{b(GYMS[st.gym])}</S>{st.selfie ? <Press label={tr('Selfie added', 'السيلفي مضاف')} onPress={() => go('/safety')} style={{ flexDirection: 'row', alignItems: 'center', gap: 7, minHeight: 46 }}><Dot /><T2 size={15}>{tr('Selfie added', 'السيلفي مضاف')}</T2><Next /></Press> : <TextBtn size={15} label={tr('Take your selfie', 'صوّر السيلفي')} onPress={() => go('/safety')} style={{ alignSelf: 'flex-start', paddingHorizontal: 0 }} />}</Fill></Row>
    <Row gap={4}><Fact size={40} v={n(31 + st.joined.length)} t={tr('sessions', 'جلسة')} onPress={() => go('/mysessions')} /><Fact size={40} v={n(st.streak)} t={tr('day streak', 'يوم متتالي')} onPress={() => go('/streak')} /><Fact size={40} v={`${n(98)}%`} t={tr('shows up', 'التزام')} /></Row>
    <Row gap={0} style={{ marginHorizontal: -6 }}>{mine.map((k) => <View key={k} style={{ flex: 1, alignItems: 'center' }}><Cro k={k} size={80} /><T2 size={15} align="center">{b(SHORT[k] ?? SPORT[k])}</T2></View>)}</Row>
    <View><Line h={52} t={tr('My sessions', 'جلساتي')} side={`${n(up)} ${tr('upcoming', 'قادمة')}`} onPress={() => go('/mysessions')} /><Line h={52} t={tr('My crew', 'شلّتي')} side={`${n(st.crew.length)} ${tr('people', 'أشخاص')}`} onPress={() => go('/crew')} /><Line h={52} t={tr('My clubs', 'نواديّ')} side={n(st.clubs.length)} onPress={() => go('/clubs')} /><Line h={52} t={tr('Notifications', 'التنبيهات')} onPress={() => go('/alerts')} /><Line h={52} t={tr('Edit profile', 'تعديل الملف')} onPress={() => go('/edit')} /></View>
  </Screen>;
}
const PAST: [SportId, B, B][] = [['padel', ['Thursday, padel', 'الخميس، بادل'], ['With Saud, Mishal and Turki', 'مع سعود ومشعل وتركي']], ['running', ['Wednesday, 8.2 km', 'الأربعاء، ٨٫٢ كم'], ['Wadi Hanifa', 'وادي حنيفة']], ['football', ['Friday, football', 'الجمعة، كورة'], ['5-a-side, Al Nakheel', 'خماسي، النخيل']]];
export function MySessions() {
  const { tr, b } = useL(); const { joined, hosted } = useApp();
  const up = [...hosted.map((h) => ({ id: h.id, k: h.sport, d: `${b(DAYS[h.day])}${tr(', ', '، ')}${b(SPORT[h.sport])}`, t: b(TIMES[h.time]), w: `${tr('You’re the host', 'أنت المنظّم')}${tr(', ', '، ')}${b(VENUES[h.venue].name)}` })), ...joined.map((id) => openById(id)!).filter(Boolean).map((s) => ({ id: s.id, k: s.sport, d: `${[tr('Tonight', 'الليلة'), tr('Tomorrow', 'بكرة'), tr('Weekend', 'الويكند')][s.day]}${tr(', ', '، ')}${b(SPORT[s.sport])}`, t: b(s.time), w: b(s.where) }))];
  return <Screen title={tr('My sessions', 'جلساتي')} right={<Round icon="plus" label={tr('New session', 'جلسة جديدة')} onPress={() => go('/create')} />} gap={4}>
    <S>{tr('Upcoming', 'القادمة')}</S>
    {up.map((u) => <Press key={u.id} label={u.t} onPress={() => go('/session', { id: u.id })} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 130 }}><Cro k={hasC(u.k)} size={112} still style={{ marginStart: -10 }} /><Fill><T>{u.d}</T><Num size={37}>{u.t}</Num><S>{u.w}</S></Fill></Press>)}
    {!up.length ? <View style={{ alignItems: 'center', paddingVertical: 16, gap: 8 }}><Cro k="padel" face mood="thinking" size={140} /><T2 align="center">{tr('Nothing booked yet', 'ما حجزت شي للحين')}</T2><Chip on label={tr('Find a game tonight', 'دوّر لعبة الليلة')} onPress={() => go('/sports')} /></View> : null}
    <S style={{ marginTop: 14 }}>{tr('Past', 'السابقة')}</S>{PAST.map(([k, t, w], i) => <Who key={i} k={k} size={72} h={90} t={b(t)} sub={b(w)} right={<Chip label={tr('Rate', 'قيّم')} onPress={() => go('/done', { id: `${k}-0` })} />} />)}
  </Screen>;
}
const MODES: Appearance[] = ['light', 'dark', 'auto'];
export function Settings() {
  const { tr, n, rtl } = useL(); const st = useApp(); const later = PREVIEW ? tr('Starts when cro opens to everyone', 'يشتغل لما ينفتح كرو للكل') : undefined; const f = { nearby: tr('Everyone', 'الكل'), gym: tr('Same gym', 'نفس النادي'), crew: tr('Crew only', 'الشلّة بس') }[st.findMe];
  const help = () => { if (SUPPORT) Linking.openURL(`mailto:${SUPPORT}`).catch(() => {}); else Alert.alert(tr('Tell us in TestFlight', 'راسلنا من TestFlight'), tr('Open TestFlight, choose cro, and send your feedback there.', 'افتح TestFlight، اختر cro، وأرسل ملاحظتك من هناك.')); };
  return <Screen title={tr('Settings', 'الإعدادات')} gap={16}>
    <View style={{ gap: 8 }}><S>{tr('Language', 'اللغة')}</S><Seg items={['English', 'العربية']} value={rtl ? 1 : 0} onChange={(i) => st.set({ lang: i ? 'ar' : 'en' })} /></View>
    <View style={{ gap: 8 }}><S>{tr('Appearance', 'المظهر')}</S><Seg items={[tr('Light', 'فاتح'), tr('Dark', 'داكن'), tr('Auto', 'تلقائي')]} value={MODES.indexOf(st.appearance)} onChange={(i) => st.set({ appearance: MODES[i] })} /></View>
    <View><S>{tr('Training', 'التمرين')}</S><SwRow t={tr('Ramadan mode', 'وضع رمضان')} on={st.ramadan} onChange={(v) => st.set({ ramadan: v })} /><SwRow t={tr('Session reminders', 'تذكير بالجلسات')} sub={later} on={st.reminders} onChange={(v) => st.set({ reminders: v })} /><SwRow t={tr('Crew activity', 'نشاط الشلّة')} sub={later} on={st.crewActivity} onChange={(v) => st.set({ crewActivity: v })} /></View>
    <View><S>{tr('Privacy & safety', 'الخصوصية والأمان')}</S><Line h={52} t={tr('Who can find me', 'مين يقدر يشوفني')} side={f} onPress={() => go('/privacy')} /><Line h={52} t={tr('Blocked members', 'المحظورين')} side={n(st.blocked.length)} onPress={() => go('/blocked')} /><Line h={52} t={tr('Report a problem', 'بلّغ عن مشكلة')} onPress={() => (PREVIEW ? help() : go('/problem'))} /><Line h={52} t={tr('Terms & privacy', 'الشروط والخصوصية')} onPress={() => go('/legal')} /><Line h={52} t={tr('Contact support', 'تواصل مع الدعم')} onPress={help} /></View>
    <Row between><TextBtn label={tr('Log out', 'تسجيل الخروج')} onPress={() => { st.reset(); if (router.canDismiss?.()) router.dismissAll(); router.replace('/welcome' as any); }} /><TextBtn red label={tr('Delete account', 'حذف الحساب')} onPress={() => go('/delete')} /></Row>
  </Screen>;
}
export function Privacy() {
  const { tr } = useL(); const st = useApp(); const O: [FindMe, string, string][] = [['nearby', tr('Everyone nearby', 'كل اللي قريبين'), tr('Anyone within 5 km', 'أي أحد خلال ٥ كم')], ['gym', tr('Same gym only', 'نفس النادي بس'), tr('Recommended', 'ننصح فيه')], ['crew', tr('Crew only', 'الشلّة بس'), tr('Hidden from Find', 'ما تطلع في اكتشف')]]; const see = { nearby: 6, gym: 4, crew: 2 }[st.findMe], XY = [[0, 10], [112, -8], [224, 10], [0, 134], [224, 134], [112, 164]], R = [1, 4, 0, 3, 5, 2];
  return <Screen title={tr('Who can find me', 'مين يقدر يشوفني')} gap={18}>
    <View style={{ width: 300, height: 240, alignSelf: 'center', direction: 'ltr' }}>{(['tennis', 'basketball', 'cycling', 'gym', 'football', 'running'] as SportId[]).map((k, i) => { const on = R.indexOf(i) < see; return <Glide key={k} x={XY[i][0]} y={XY[i][1]} s={on ? 1 : 0.6} o={on ? 1 : 0.14}><Cro k={k} face size={76} still /></Glide>; })}<View style={{ position: 'absolute', left: 92, top: 58 }}><Cro k="padel" face size={116} /></View></View>
    <View>{O.map(([id, t, s]) => <Press key={id} label={t} on={st.findMe === id} onPress={() => st.set({ findMe: id })} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 72 }}><Radio on={st.findMe === id} /><Fill><T2>{t}</T2><S>{s}</S></Fill></Press>)}</View>
    <View><SwRow t={tr('Show when I’m at the gym', 'وضّح إني في النادي')} sub={tr('Your crew sees a green dot', 'شلّتك تشوف نقطة خضراء')} on={st.showAtGym} onChange={(v) => st.set({ showAtGym: v })} /><SwRow t={tr('Show my distance', 'وضّح المسافة')} on={st.showDistance} onChange={(v) => st.set({ showDistance: v })} /></View>
    <S align="center">{PREVIEW ? tr('Nobody else can see you in this preview. Your choices here start when cro opens to everyone.', 'ما أحد يشوفك في النسخة التجريبية، واختياراتك هنا تشتغل لما ينفتح كرو للكل.') : tr('Your photo only unlocks after a match.', 'صورتك ما تبان إلا بعد التعارف.')}</S>
  </Screen>;
}
export function Blocked() {
  const { tr, b } = useL(); const { blocked, toggle } = useApp();
  return <Screen title={tr('Blocked', 'المحظورين')} gap={10}><T sub>{tr('They can’t see you, find you or message you. They aren’t told.', 'ما يقدرون يشوفونك ولا يلقونك ولا يراسلونك، وما يوصلهم إشعار.')}</T>
    {blocked.map((id) => { const w = known(id); return <Who key={id} k={w.k} face mood="sleep" size={82} h={98} t={b(w.name)} right={<Chip label={tr('Unblock', 'فك الحظر')} onPress={() => toggle('blocked', id)} />} />; })}
    {!blocked.length ? <View style={{ alignItems: 'center', paddingTop: 60, gap: 14 }}><Cro k="padel" face mood="happy" size={176} /><T2 align="center">{tr('No one is blocked', 'ما فيه أحد محظور')}</T2></View> : null}
  </Screen>;
}
const WHY: B[] = [['Fake account', 'حساب وهمي'], ['Rude or harassing', 'مزعج أو يتحرّش'], ['Made me uncomfortable', 'ضايقني'], ['Didn’t show up', 'ما حضر'], ['Selling or spam', 'بيع أو سبام'], ['App bug', 'مشكلة في التطبيق']];
export function Problem() {
  const { tr, b } = useL(); const { id } = useLocalSearchParams<{ id?: string }>(); const { blocked, set, crew } = useApp(); const [r, setR] = useState<number | null>(null), [v, setV] = useState(''), [bl, setBl] = useState(!!id), [sent, setSent] = useState(false); const p = known(id), k = p.k, blocks = bl && !!id;
  // TODO(backend): POST /reports { userId: id, reason, details }
  const send = () => { if (bl && id) set({ blocked: [...new Set([...blocked, id])], crew: crew.filter((x) => x !== id) }); if (PREVIEW && !blocks) back(); else setSent(true); };
  if (sent) return <Screen footer={<Go k={k} label={tr('OK', 'تمام')} onPress={() => (id ? router.navigate('/find' as any) : back())} />}><Pop><Cro k={k} face mood="happy" size={150} style={{ marginStart: -12 }} /></Pop><H size={40}>{PREVIEW ? tr('Blocked', 'تم الحظر') : tr('Report sent', 'وصلنا البلاغ')}</H><T sub size={18}>{PREVIEW ? tr('You won’t see them in Find, your messages or the feed.', 'ما راح يطلع لك في اكتشف ولا الرسائل ولا المجتمع.') : tr('Thanks. Our team reviews it within 24 hours.', 'شكرًا لك، فريقنا يراجعه خلال ٢٤ ساعة.')}</T></Screen>;
  return <Screen title={tr('Report', 'بلاغ')} footer={<Go k={k} off={!PREVIEW && r === null} label={!PREVIEW ? tr('Send report', 'أرسل البلاغ') : blocks ? tr('Block', 'احظره') : tr('Done', 'تم')} onPress={send} />}>
    <Cro k={k} face mood="listening" size={126} style={{ marginStart: -10 }} /><View><H>{PREVIEW && id ? tr(`Block ${p.name[0]}?`, `تحظر ${p.name[1]}؟`) : tr('What happened?', 'وش صار؟')}</H><T sub>{PREVIEW ? tr('This preview doesn’t send reports yet, but you can block.', 'النسخة التجريبية ما ترسل البلاغات للحين، لكن تقدر تحظر.') : tr('Private. We review every one within 24 hours.', 'سرّي، ونراجع كل بلاغ خلال ٢٤ ساعة.')}</T></View>
    {PREVIEW ? null : <><Row wrap>{WHY.map((x, i) => <Chip key={i} label={b(x)} on={r === i} onPress={() => setR(i)} />)}</Row><Field value={v} onChangeText={setV} placeholder={tr('Add details (optional)', 'أضف تفاصيل (اختياري)')} accessibilityLabel={tr('Details', 'تفاصيل')} />
    {id ? <SwRow t={tr('Also block this person', 'احظره بعد')} on={bl} onChange={setBl} /> : null}</>}
  </Screen>;
}
export function Delete() {
  const { tr } = useL(); const reset = useApp((s) => s.reset); const { c } = useTheme();
  // TODO(backend): DELETE /me before clearing local data
  const end = () => { reset(); if (router.canDismiss?.()) router.dismissAll(); router.replace('/welcome' as any); };
  return <Sheet><View style={{ alignItems: 'center' }}><Cro k="padel" face mood="confused" size={160} /></View><H size={29} style={{ marginTop: 6 }}>{tr('Delete your account?', 'تبي تحذف حسابك؟')}</H><T sub style={{ marginTop: 6, marginBottom: 18 }}>{tr('Your profile, chats, sessions and streak will be gone for good. Open splits you organised get cancelled.', 'ملفك ومحادثاتك وجلساتك ومتتاليتك بتنحذف نهائيًا، والتقسيمات اللي فاتحها بتنلغي.')}</T><Press label={tr('Delete for good', 'احذف نهائيًا')} onPress={end} style={{ height: 60, borderRadius: 30, backgroundColor: '#D9342B', alignItems: 'center', justifyContent: 'center' }}><T2 size={17} color="#FFFFFF" align="center">{tr('Delete for good', 'احذف نهائيًا')}</T2></Press><TextBtn label={tr('Keep my account', 'خلّ حسابي')} onPress={back} style={{ marginTop: 6 }} /><View style={{ height: 0, backgroundColor: c.bg }} /></Sheet>;
}
void NAME;
