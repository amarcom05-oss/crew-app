import { useState } from 'react';
import { Alert, Linking, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Tag, TRUST, useHidden } from './play';
import { ahead, crewOnly, For, hostAr, isWoman, veiled, ONLY, WHOM, YOURS, yours, behind, dayAt, daysPlayed, GYMS, known, MAIN, NAME, openById, placeOf, SHORT, SPORT, SportId, B } from '@/data';
import { Appearance, FindMe, PREVIEW, SUPPORT, useApp, useL } from '@/store';
import { useTheme } from '@/theme';
import { back, Chip, Cro, Dot, Fact, Field, Fill, Glide, Go, go, H, HIDDEN, Line, Next, Num, Pop, Press, Radio, Round, Row, S, Screen, Seg, Sheet, Swap, SwRow, T, T2, TextBtn, useRoom, Who } from '@/kit';

const hasC = (k: SportId) => (MAIN.includes(k) ? k : 'gym');
export function Profile() {
  const { tr, b, n, of } = useL(); const st = useApp(), reach = useReach(); const up = ahead(st.joined, st.hosted, st.due).length, played = st.past.length, days = daysPlayed(st.past), mine = st.sports.filter((k) => MAIN.includes(k)).slice(0, 4), none = tr('None yet', 'ما فيه للحين');
  return <Screen tab noBack left={<H size={32}>{tr('Profile', 'حسابي')}</H>} right={<Round icon="scan" label={tr('My code', 'كودي')} onPress={() => go('/qr')} />} gap={18}>
    <Row gap={6}><Cro k="padel" face size={142} style={{ marginStart: -16 }} /><Fill><H size={31}>{st.name || tr('Your name', 'اسمك')}</H>{GYMS[st.gym] ? <S>{b(GYMS[st.gym])}</S> : null}{st.selfie ? <Press label={tr('Selfie added', 'السيلفي مضاف')} onPress={() => go('/safety')} style={{ flexDirection: 'row', alignItems: 'center', gap: 7, minHeight: 46 }}><Dot /><T2 size={15}>{tr('Selfie added', 'السيلفي مضاف')}</T2><Next /></Press> : <TextBtn size={15} label={tr('Take your selfie', 'صوّر السيلفي')} onPress={() => go('/safety')} style={{ alignSelf: 'flex-start', paddingHorizontal: 0 }} />}</Fill></Row>
    {played ? <Row gap={4}><Fact size={40} v={n(played)} t={of(played, ['session played', 'sessions played'], ['جلسة لعبتها', 'جلستين لعبتها', 'جلسات لعبتها', 'جلسة لعبتها'])} onPress={() => go('/mysessions')} /><Fact size={40} v={n(days)} t={of(days, ['day played', 'days played'], ['يوم لعب', 'يومين لعب', 'أيام لعب', 'يوم لعب'])} onPress={() => go('/streak')} /></Row> : null}
    <Row gap={0} style={{ marginHorizontal: -6 }}>{mine.map((k) => <View key={k} style={{ flex: 1, alignItems: 'center' }}><Cro k={k} size={80} /><T2 size={15} align="center">{b(SHORT[k] ?? SPORT[k])}</T2></View>)}</Row>
    <View><Line h={52} t={tr('My sessions', 'جلساتي')} side={up ? `${n(up)} ${tr('upcoming', 'قادمة')}` : none} onPress={() => go('/mysessions')} /><Line h={52} t={tr('My crew', 'شلّتي')} side={st.crew.length ? `${n(st.crew.length)} ${of(st.crew.length, ['person', 'people'], ['شخص', 'شخصين', 'أشخاص', 'شخص'])}` : none} onPress={() => go('/crew')} /><Line h={52} t={tr('My clubs', 'نواديّ')} side={st.clubs.length ? n(st.clubs.length) : none} onPress={() => go('/clubs')} /><Line h={52} t={tr('Edit profile', 'تعديل الملف')} onPress={() => go('/edit')} /><Line h={52} t={tr('Who can see me', 'مين يقدر يشوفني')} side={reach} onPress={() => go('/privacy')} /><Line h={52} t={tr('Settings and help', 'الإعدادات والمساعدة')} onPress={() => go('/settings')} /><Line h={52} t={tr('Notifications', 'التنبيهات')} onPress={() => go('/alerts')} /><Line h={52} t={tr('Days I played', 'أيام لعبي')} onPress={() => go('/streak')} /><Line h={52} t={tr('Perks and discounts', 'المزايا والخصومات')} onPress={() => go('/perks')} /></View>
  </Screen>;
}
export function MySessions() {
  const { tr, b, n } = useL(); const { joined, hosted, due, past } = useApp(); const comma = tr(', ', '، ');
  const up = ahead(joined, hosted, due), old = behind(joined, hosted, due), done = past.flatMap((x) => { const o = openById(x.id); return o ? [{ o, at: x.at }] : []; });
  const ago = (at: number): string => { const days = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(at).setHours(0, 0, 0, 0)) / 864e5), [w, d] = dayAt(-days); return days < 1 ? tr('Today', 'اليوم') : days < 2 ? tr('Yesterday', 'أمس') : `${b(w)} ${n(d)}`; };
  return <Screen title={tr('My sessions', 'جلساتي')} right={<Round icon="plus" label={tr('New session', 'جلسة جديدة')} onPress={() => go('/create')} />} gap={4}>
    <S>{tr('Upcoming', 'القادمة')}</S>
    {up.map((u) => <Press key={u.id} label={`${b(SPORT[u.k])}${comma}${b(u.when)} ${b(u.time)}${u.who === 'all' ? '' : `${comma}${b(ONLY[u.who])}`}`} onPress={() => go('/session', { id: u.id })} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 130 }}><Cro k={hasC(u.k)} size={112} still style={{ marginStart: -10 }} /><Fill><T>{`${b(SPORT[u.k])}${comma}${b(u.when)}`}</T><Num size={37}>{b(u.time)}</Num><S>{`${u.own ? tr('You’re the host, ', `أنت ${hostAr(useApp.getState().me === 'woman')}، `) : ''}${b(u.at.name)}`}</S><Tag who={u.who} /></Fill></Press>)}
    {!up.length ? <View style={{ alignItems: 'center', paddingVertical: 16, gap: 8 }}><Cro k="padel" face mood="thinking" size={140} /><T2 align="center">{tr('Nothing booked yet', 'ما حجزت شي للحين')}</T2><Chip on label={tr('Find a game', 'دوّر لعبة')} onPress={() => router.dismissTo('/home' as any)} /></View> : null}
    {done.length || old.length ? <S style={{ marginTop: 14 }}>{tr('Past', 'السابقة')}</S> : null}{old.map((u) => <Who key={u.id} k={hasC(u.k)} size={72} h={90} t={`${ago(u.on)}${comma}${b(SPORT[u.k])}`} sub={b(u.at.name)} right={u.own ? <Next /> : <Chip size={15} on label={tr('Rate it', 'قيّمها')} onPress={() => go('/done', { id: u.id })} />} onPress={() => go('/session', { id: u.id })} />)}{done.map(({ o, at }, i) => <Who key={i} k={hasC(o.sport)} size={72} h={90} t={`${ago(at)}${comma}${b(SPORT[o.sport])}`} sub={b(placeOf(o).name)} />)}
  </Screen>;
}
/** In a word or two: who sees your profile. */
function useReach() { const { tr, b } = useL(); const { findMe, seenBy, gym, crew } = useApp(); return crewOnly(findMe, gym) ? (crew.length ? tr('Crew only', 'الشلّة بس') : tr('Nobody yet', 'ما أحد للحين')) : seenBy !== 'all' ? b(WHOM[seenBy]) : findMe === 'gym' ? tr('Same gym', 'نفس النادي') : tr('Everyone nearby', 'كل القريبين'); }
const MODES: Appearance[] = ['light', 'dark', 'auto'];
export function Settings() {
  const { tr, n, rtl } = useL(); const st = useApp(); const later = PREVIEW ? tr('Starts when cro opens to everyone', 'يشتغل لما ينفتح كرو للكل') : undefined; const f = useReach();
  const help = () => { if (SUPPORT) Linking.openURL(`mailto:${SUPPORT}`).catch(() => {}); else Alert.alert(tr('Tell us in TestFlight', 'راسلنا من TestFlight'), tr('Open TestFlight, choose cro, and send your feedback there.', 'افتح TestFlight، اختر cro، وأرسل ملاحظتك من هناك.')); };
  return <Screen title={tr('Settings', 'الإعدادات')} gap={16}>
    <View style={{ gap: 8 }}><S>{tr('Language', 'اللغة')}</S><Seg page items={['English', 'العربية']} value={rtl ? 1 : 0} onChange={(i) => st.set({ lang: i ? 'ar' : 'en' })} /></View>
    <View style={{ gap: 8 }}><S>{tr('Appearance', 'المظهر')}</S><Seg page items={[tr('Light', 'فاتح'), tr('Dark', 'داكن'), tr('Auto', 'تلقائي')]} value={MODES.indexOf(st.appearance)} onChange={(i) => st.set({ appearance: MODES[i] })} /></View>
    <View><S>{tr('Training', 'التمرين')}</S><SwRow t={tr('Ramadan mode', 'وضع رمضان')} on={st.ramadan} onChange={(v) => st.set({ ramadan: v })} /><SwRow t={tr('Session reminders', 'تذكير بالجلسات')} sub={later} on={st.reminders} onChange={(v) => st.set({ reminders: v })} /><SwRow t={tr('Crew activity', 'نشاط الشلّة')} sub={later} on={st.crewActivity} onChange={(v) => st.set({ crewActivity: v })} /></View>
    <View><S>{tr('Privacy & safety', 'الخصوصية والأمان')}</S><Line h={52} t={tr('Who can see me', 'مين يقدر يشوفني')} side={f} onPress={() => go('/privacy')} /><Line h={52} t={tr('Blocked members', 'المحظورين')} side={st.blocked.length ? n(st.blocked.length) : tr('None', 'ما فيه')} onPress={() => go('/blocked')} /><Line h={52} t={tr('Report a problem', 'بلّغ عن مشكلة')} onPress={() => (PREVIEW ? help() : go('/problem'))} /><Line h={52} t={tr('Terms & privacy', 'الشروط والخصوصية')} onPress={() => go('/legal')} /><Line h={52} t={tr('Contact support', 'تواصل مع الدعم')} onPress={help} /></View>
    <Row between><TextBtn label={tr('Log out', 'تسجيل الخروج')} onPress={() => { st.reset(); if (router.canDismiss?.()) router.dismissAll(); router.replace('/welcome' as any); }} /><TextBtn red label={tr('Delete account', 'حذف الحساب')} onPress={() => go('/delete')} /></Row>
  </Screen>;
}
/** The whole answer in one line, from the two choices on the page. */
const REACH: Record<For, { nearby: B; gym: B }> = {
  all: { nearby: ['Anyone near you sees your profile', 'أي أحد قريب منك يشوفك'], gym: ['Anyone at your gym sees your profile', 'أي أحد في ناديك يشوفك'] },
  women: { nearby: ['Only women near you see your profile', 'بس النساء القريبات منك يشوفونك'], gym: ['Only women at your gym see your profile', 'بس النساء اللي في ناديك يشوفونك'] },
  men: { nearby: ['Only men near you see your profile', 'بس الرجال القريبين منك يشوفونك'], gym: ['Only men at your gym see your profile', 'بس الرجال اللي في ناديك يشوفونك'] },
};
export function Privacy() {
  const { tr, b } = useL(), z = Math.min(1, useRoom() / 284); const st = useApp(), { me, seenBy, findMe } = st, few = crewOnly(findMe, st.gym), none = few && !st.crew.length;
  const O: [FindMe, string, string][] = [['nearby', tr('People nearby', 'اللي قريبين مني'), tr('Within 5 km', 'خلال ٥ كم')], ['gym', tr('Same gym only', 'نفس النادي بس'), st.gym < 0 ? tr('Pick your gym first, or only your crew sees you', 'اختر ناديك أول، وإلا ما يشوفك إلا شلّتك') : tr('Recommended', 'ننصح فيه')], ['crew', tr('Crew only', 'الشلّة بس'), tr('Hidden from Find', 'ما تطلع في اكتشف')]];
  const whos: For[] = me ? ['all', yours(me)] : ['all', 'women', 'men'], some = seenBy !== 'all', see = none ? 0 : few ? 2 : findMe === 'nearby' ? (some ? 3 : 6) : some ? 2 : 4, XY = [[0, 10], [112, -8], [224, 10], [0, 134], [224, 134], [112, 164]], R = [1, 4, 0, 3, 5, 2];
  const line = b(none ? ['Nobody sees your profile yet', 'للحين ما أحد يشوفك'] : few ? ['Only your crew sees your profile', 'بس شلّتك تشوفك'] : REACH[seenBy][findMe as 'nearby' | 'gym']), says = b(!few ? YOURS[seenBy] : findMe === 'crew' ? ['Your crew only for now, because of “Crew only” below.', 'الحين شلّتك بس، لأنك اخترت «الشلّة بس» تحت.'] : ['Your crew only for now, because you have no gym yet.', 'الحين شلّتك بس، لأنك ما اخترت ناديك للحين.']), long = me ? yours(me) : 'women';
  return <Screen title={tr('Who can see me', 'مين يقدر يشوفني')} gap={18}>
    <View style={{ width: 300 * z, height: 240 * z, alignSelf: 'center', direction: 'ltr' }}>{(['tennis', 'basketball', 'cycling', 'gym', 'football', 'running'] as SportId[]).map((k, i) => { const on = R.indexOf(i) < see; return <Glide key={k} x={XY[i][0] * z} y={XY[i][1] * z} s={on ? 1 : 0.6} o={on ? 1 : 0.14}><Cro k={k} face size={76 * z} still /></Glide>; })}<View style={{ position: 'absolute', left: 92 * z, top: 58 * z }}><Cro k="padel" face size={116 * z} /></View></View>
    <View style={{ height: 62, marginTop: 6 }}><Swap mid id={line} style={{ height: 62 }}><T2 size={22} align="center">{line}</T2></Swap></View>
    <View style={{ gap: 8 }}><T2>{tr('Who sees you and can message you?', 'مين يشوفك ويراسلك؟')}</T2><Seg key={whos.length} items={whos.map((x) => b(WHOM[x]))} value={whos.indexOf(seenBy)} onChange={(i) => (me || !i ? st.set({ seenBy: whos[i] }) : go('/iam', { then: `see-${whos[i]}` }))} />
      <View><View {...HIDDEN} style={{ opacity: 0 }}><S>{b(YOURS[long])}</S></View>{/* keeps the room of the longer line */}<Swap id={says} style={{ position: 'absolute', top: 0, start: 0, end: 0 }}><S>{says}</S></Swap></View></View>
    <View><T2 style={{ marginBottom: 2 }}>{tr('From where?', 'من وين؟')}</T2>{O.map(([id, t, s]) => <Press key={id} label={t} on={findMe === id} onPress={() => st.set({ findMe: id })} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 72 }}><Radio on={findMe === id} /><Fill><T2>{t}</T2><S>{s}</S></Fill></Press>)}</View>
    <View style={{ gap: 6 }}><T2>{tr('Good to know', 'عشان تعرف')}</T2><S>{tr('Your crew, and anyone you message first, can always see you and message you.', 'شلّتك، واللي تراسله أنت أول، دايم يشوفونك ويراسلونك.')}</S><S>{tr('People in your session or club, and anyone who reads your comments, see your name. Your profile opens only for the ones you chose.', 'واللي معك في جلسة أو نادي، أو يقرا تعليقاتك، يشوف اسمك بس. ملفك ما ينفتح إلا للي اخترتهم.')}</S>{PREVIEW ? <S>{b(TRUST)}</S> : null}</View>
    <View><SwRow t={tr('Show when I’m at the gym', 'وضّح إني في النادي')} sub={tr('Your crew sees a green dot', 'شلّتك تشوف نقطة خضراء')} on={st.showAtGym} onChange={(v) => st.set({ showAtGym: v })} /><SwRow t={tr('Show my distance', 'وضّح المسافة')} on={st.showDistance} onChange={(v) => st.set({ showDistance: v })} /></View>
    <S align="center">{PREVIEW ? tr('This is a preview, so nobody sees you yet. Your choice is saved, and it starts the day cro opens to everyone.', 'للحين ما أحد يشوفك، هذي نسخة تجريبية. اختيارك محفوظ، ويشتغل أول ما ينفتح كرو للكل.') : tr('Your photo only unlocks after a match.', 'صورتك ما تبان إلا بعد التعارف.')}</S>
  </Screen>;
}
export function Blocked() {
  const { tr, b } = useL(); const { blocked, toggle, me, crew, chats } = useApp();
  return <Screen title={tr('Blocked', 'المحظورين')} gap={10}><T sub>{tr('They can’t see you, find you or message you. They aren’t told.', 'ما يقدرون يشوفونك ولا يلقونك ولا يراسلونك، وما يوصلهم إشعار.')}</T>
    {blocked.map((id) => { const w = known(veiled(id, me, crew, chats) ? '' : id); return <Who key={id} k={w.k} face mood="sleep" size={82} h={98} t={b(w.name)} right={<Chip label={tr('Unblock', 'فك الحظر')} onPress={() => toggle('blocked', id)} />} />; })}
    {!blocked.length ? <View style={{ alignItems: 'center', paddingTop: 60, gap: 14 }}><Cro k="padel" face mood="happy" size={176} /><T2 align="center">{tr('No one is blocked', 'ما فيه أحد محظور')}</T2></View> : null}
  </Screen>;
}
const WHY: B[] = [['Fake account', 'حساب وهمي'], ['Rude or harassing', 'مزعج أو يتحرّش'], ['Made me uncomfortable', 'ضايقني'], ['Didn’t show up', 'ما حضر'], ['Selling or spam', 'بيع أو سبام'], ['App bug', 'مشكلة في التطبيق']];
export function Problem() {
  const { tr, b } = useL(); const { id } = useLocalSearchParams<{ id?: string }>(); const { blocked, set, crew } = useApp(); const [r, setR] = useState<number | null>(null), [v, setV] = useState(''), [bl, setBl] = useState(!!id), [sent, setSent] = useState(false); const hid = useHidden(id), [shut] = useState(hid) /* as it was when the page opened: a block also takes someone out of your crew */, p = known(shut ? '' : id), she = !shut && !!id && isWoman(id), k = p.k, blocks = bl && !!id;
  // TODO(backend): POST /reports { userId: id, reason, details }
  const send = () => { if (bl && id) set({ blocked: [...new Set([...blocked, id])], crew: crew.filter((x) => x !== id) }); if (PREVIEW && !blocks) back(); else setSent(true); };
  if (sent) return <Screen footer={<Go k={k} label={tr('OK', 'تمام')} onPress={() => (id ? router.dismissTo('/find' as any) : back())} />}><Pop><Cro k={k} face mood="happy" size={150} style={{ marginStart: -12 }} /></Pop><H size={40}>{PREVIEW ? tr('Blocked', 'تم الحظر') : tr('Report sent', 'وصلنا البلاغ')}</H><T sub size={18}>{PREVIEW ? tr('You won’t see them in Find, your messages or the feed.', she ? 'ما راح تطلع لك في اكتشف ولا الرسائل ولا المجتمع.' : 'ما راح يطلع لك في اكتشف ولا الرسائل ولا المجتمع.') : tr('Thanks. Our team reviews it within 24 hours.', 'شكرًا لك، فريقنا يراجعه خلال ٢٤ ساعة.')}</T></Screen>;
  return <Screen title={tr('Report', 'بلاغ')} footer={<Go k={k} off={!PREVIEW && r === null} label={!PREVIEW ? tr('Send report', 'أرسل البلاغ') : blocks ? tr('Block', she ? 'احظرها' : 'احظره') : tr('Done', 'تم')} onPress={send} />}>
    <Cro k={k} face mood="listening" size={126} style={{ marginStart: -10 }} /><View><H>{PREVIEW && id ? shut ? tr('Block this person?', 'تحظر هالشخص؟') : tr(`Block ${p.name[0]}?`, `تحظر ${p.name[1]}؟`) : tr('What happened?', 'وش صار؟')}</H><T sub>{PREVIEW ? tr('This preview doesn’t send reports yet, but you can block.', 'النسخة التجريبية ما ترسل البلاغات للحين، لكن تقدر تحظر.') : tr('Private. We review every one within 24 hours.', 'سرّي، ونراجع كل بلاغ خلال ٢٤ ساعة.')}</T></View>
    {PREVIEW ? null : <><Row wrap>{WHY.map((x, i) => <Chip key={i} label={b(x)} on={r === i} onPress={() => setR(i)} />)}</Row><Field value={v} onChangeText={setV} placeholder={tr('Add details (optional)', 'أضف تفاصيل (اختياري)')} accessibilityLabel={tr('Details', 'تفاصيل')} />
    {id ? <SwRow t={tr('Also block this person', she ? 'احظرها بعد' : 'احظره بعد')} on={bl} onChange={setBl} /> : null}</>}
  </Screen>;
}
export function Delete() {
  const { tr } = useL(); const reset = useApp((s) => s.reset); const { c } = useTheme();
  // TODO(backend): DELETE /me before clearing local data
  const end = () => { reset(); if (router.canDismiss?.()) router.dismissAll(); router.replace('/welcome' as any); };
  return <Sheet><View style={{ alignItems: 'center' }}><Cro k="padel" face mood="confused" size={160} /></View><H size={29} style={{ marginTop: 6 }}>{tr('Delete your account?', 'تبي تحذف حسابك؟')}</H><T sub style={{ marginTop: 6, marginBottom: 18 }}>{tr('Your profile, chats, sessions and days played will be gone for good. Open splits you organised get cancelled.', 'ملفك ومحادثاتك وجلساتك وأيام لعبك بتنحذف نهائيًا، والتقسيمات اللي فاتحها بتنلغي.')}</T><Press label={tr('Delete for good', 'احذف نهائيًا')} onPress={end} style={{ height: 60, borderRadius: 30, backgroundColor: '#D9342B', alignItems: 'center', justifyContent: 'center' }}><T2 size={17} color="#FFFFFF" align="center">{tr('Delete for good', 'احذف نهائيًا')}</T2></Press><TextBtn label={tr('Keep my account', 'خلّ حسابي')} onPress={back} style={{ marginTop: 6 }} /><View style={{ height: 0, backgroundColor: c.bg }} /></Sheet>;
}
void NAME;
