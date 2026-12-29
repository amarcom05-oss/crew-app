import { useContext, useEffect, useRef, useState } from 'react';
import { Seen } from '@/cro';
import { Animated, Share, View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import { router } from 'expo-router';
import { B, CLUBS, MAIN, NAME, openById, PEOPLE, person, PRODUCTS, FLAVOURS, SHORT, SPORT, SportId, WEEK, until, dayAt } from '@/data';
import { Icon } from '@/icons';
import { PREVIEW, useApp, useL } from '@/store';
import { LIGHT, useTheme } from '@/theme';
import { Block, Chip, Cro, Dot, Fact, Field, Fill, Foot, Glide, Go, go, Grid, H, Line, LineIcon, Logo, Next, Num, Pop, Press, Pulse, Radio, Roll, Grow, Round, Row, S, Screen, Seat, Seg, Sheet, Stepper, Strip, SwRow, T, T2, TextBtn, Tub, useLoop, useStage, Who, back } from '@/kit';
import { SportStrip } from './play';

const L = (a: string, b: string): B => [a, b];
/** Seconds to tonight's 7:30, or tomorrow's once it has started. */
function useClock() {
  const left = () => { const now = new Date(), at = new Date(now); at.setHours(19, 30, 0, 0); if (at <= now) at.setDate(at.getDate() + 1); return Math.floor((at.getTime() - now.getTime()) / 1000); };
  const seen = useContext(Seen); const [s, set] = useState(left); useEffect(() => { if (!seen) return; set(left()); const i = setInterval(() => set(left()), 1000); return () => clearInterval(i); }, [seen]);
  const z = (v: number) => String(v).padStart(2, '0'); return `${Math.floor(s / 3600)}:${z(Math.floor(s / 60) % 60)}:${z(s % 60)}`;
}
const Clock = () => { const { n } = useL(); return <Roll size={66} v={n(useClock())} />; };
const PICKS: Record<string, [B, B, string]> = {
  padel: [L('at Al Malqa, 7:30, and one player is missing.', 'في الملقا، ٧:٣٠، وناقصهم واحد.'), L('90 SAR', '٩٠ ريال'), 'padel-0'], football: [L('at Al Malqa Arena, 9:00 tomorrow. Faisal needs a keeper.', 'في الملقا أرينا، ٩:٠٠ بكرة. فيصل يبي حارس.'), L('25 SAR', '٢٥ ريال'), 'football-0'], gym: [L('at Fitness Time, 8:00. It’s leg day for Reem.', 'في فتنس تايم، ٨:٠٠. اليوم رجل مع ريم.'), L('Free', 'مجاني'), 'gym-0'], running: [L('in Wadi Hanifa, 5:45 am, 5 km with Noura.', 'في وادي حنيفة، ٥:٤٥ ص، ٥ كم مع نورة.'), L('Free', 'مجاني'), 'running-0'],
  tennis: [L('with Saud, 5:00, just the two of you.', 'مع سعود، ٥:٠٠، أنت وهو بس.'), L('60 SAR', '٦٠ ريال'), 'tennis-0'], basketball: [L('at the Sports City, 8:30, three against three.', 'في المدينة الرياضية، ٨:٣٠، ثلاثة ضد ثلاثة.'), L('15 SAR', '١٥ ريال'), 'basketball-0'], cycling: [L('round King Salman Park, 22 km at an easy pace.', 'حول حديقة الملك سلمان، ٢٢ كم على هونك.'), L('Free', 'مجاني'), 'cycling-0'], swim: [L('at Al Nakheel pool, 8:00, with room for two.', 'في مسبح النخيل، ٨:٠٠، وفيه مكان لاثنين.'), L('35 SAR', '٣٥ ريال'), 'swim-0'],
};
const SUGG: [SportId, B, B, B, string][] = [['tennis', L('You’re free on Monday', 'الإثنين فاضي'), L('Tennis with Saud', 'تنس مع سعود'), L('5:00 at the DQ Club. He’s your level.', '٥:٠٠ في الحي الدبلوماسي، وهو بمستواك.'), 'tennis-0'], ['swim', L('Good after a hard week', 'زينة بعد أسبوع متعب'), L('An easy swim', 'سباحة خفيفة'), L('8:00 with Reem at Al Nakheel.', '٨:٠٠ مع ريم في النخيل.'), 'swim-0'], ['cycling', L('Cool at dawn', 'الفجر براد'), L('Ride round the park', 'لفة بالدراجة'), L('6:15 am. Free.', '٦:١٥ ص، مجاني.'), 'cycling-0']];

/* ================= Home ================= */
export function Home() {
  const { tr, b, n, rtl } = useL(); const { c } = useTheme(); const { name, joined, streak, hosted, toggle, splitClaimed } = useApp(); const me = name || tr('friend', 'يا بطل'); const hour = new Date().getHours(); const hi = hour < 12 ? tr('Morning', 'صباح الخير') : tr('Evening', 'مساء الخير');
  const [k, setK] = useState<SportId>('padel'), [g, setG] = useState(0), tonight = joined.includes('padel-0'), other = joined.filter((x) => x !== 'padel-0'), sg = SUGG[g];
  const today = new Date().getDay(), wk: (SportId | '')[] = ['padel', 'gym', 'padel', 'gym', 'running', 'padel', 'football'], played = today + (tonight ? 1 : 0);
  return (
    <Screen tab bare gap={58}>
      <View style={{ gap: 20 }}>
        <Row between style={{ minHeight: 46 }}><Logo w={80} /><Row gap={12}><T size={15}>{tr('Riyadh', 'الرياض')}</T><View><Round icon="bell" label={tr('Notifications', 'التنبيهات')} onPress={() => go('/alerts')} /><Pulse to={1.25} style={{ position: 'absolute', top: 9, end: 10, width: 10, height: 10, borderRadius: 5, backgroundColor: '#FF5E45' }} /></View></Row></Row>
        {PREVIEW ? <S>{tr('Preview: everything here is an example.', 'نسخة تجريبية: كل اللي هنا أمثلة.')}</S> : null}
        {tonight ? <>
          <T size={rtl ? 23 : 25} sub>{`${hi}${rtl ? ' يا ' : ', '}${me}. `}{tr('Tonight it’s ', 'الليلة عندك ')}<T size={rtl ? 23 : 25} w={600}>{tr('padel at Al Malqa', 'بادل في الملقا')}</T>{tr(', and all four are in.', '، واكتملتوا أربعة.')}</T>
          <Row between gap={0} style={{ marginHorizontal: -8 }}>{(['you', 'saud', 'mishal', 'turki'] as const).map((x) => <View key={x} style={{ alignItems: 'center' }}><Cro k={x === 'you' ? 'padel' : person(x).k} face size={84} /><T2 size={14} align="center">{b(NAME[x])}</T2></View>)}</Row>
          <View><Clock /><S>{tr('until the first serve, court 3', 'على أول إرسال، ملعب ٣')}</S></View>
          <View><Go label={tr('Open crew chat', 'افتح محادثة الشلّة')} onPress={() => go('/chat', { who: 'g-padel' })} /><Row between style={{ marginTop: 12, marginBottom: -20 }}><TextBtn label={tr('Game details', 'تفاصيل اللعبة')} onPress={() => go('/session', { id: 'padel-0' })} /><TextBtn label={tr('Invite a friend', 'اعزم خويّك')} onPress={() => go('/crew')} /></Row></View>
        </> : <>
          <View><H size={34}>{tr('Nothing tonight yet', 'الليلة ما عندك شي')}</H><T sub>{tr('Tap what you feel like.', 'اضغط على اللي ودّك فيه.')}</T></View>
          <View style={{ alignItems: 'center' }}><Cro k={k} size={186} playKey={k} /></View>
          <Row between gap={0} style={{ marginHorizontal: -8, alignItems: 'flex-end' }}>{MAIN.map((x) => <Press key={x} label={b(SPORT[x])} on={x === k} onPress={() => setK(x)} style={{ paddingVertical: 4 }}><Grow to={x === k ? 1.3 : 1} style={{ transformOrigin: '50% 88%' } as any}><Cro k={x} size={37} still /></Grow></Press>)}</Row>
          <T size={rtl ? 23 : 25} w={600} style={{ minHeight: 72 }}>{b(SPORT[k])} <T size={rtl ? 23 : 25} sub>{b(PICKS[k][0])}</T></T>
          <View><Go k={k} label={tr('Take a spot', 'خذ مكانك')} side={b(PICKS[k][1])} onPress={() => go('/session', { id: PICKS[k][2] })} /><TextBtn label={tr('See all sports', 'كل الرياضات')} onPress={() => go('/sports')} style={{ marginTop: 10, marginBottom: -20 }} /></View>
        </>}
      </View>
      <Block style={{ marginVertical: -16 }}><Who k="gym" face size={84} t={tr('Reem is at the gym now', 'ريم في النادي الحين')} sub={splitClaimed ? tr('Your tub share is booked', 'حصتك من العلبة محجوزة') : tr('1 tub share left', 'باقي حصة وحدة من العلبة')} right={<Next />} onPress={() => go('/split')} /></Block>
      <Block><Live /></Block>
      <Block style={{ minHeight: 214 }}><Cro k={sg[0]} playKey={g} size={166} style={{ position: 'absolute', end: -44, top: 4 }} /><View style={{ maxWidth: 210, gap: 4 }}><T sub>{b(sg[1])}</T><H size={31}>{b(sg[2])}</H><T>{b(sg[3])}</T></View><Row gap={16} style={{ marginTop: 16 }}><Chip on label={joined.includes(sg[4]) ? tr('You’re in', 'أنت معهم') : tr('I’m in', 'أنا جاي')} onPress={() => (joined.includes(sg[4]) ? toggle('joined', sg[4]) : go('/session', { id: sg[4] }))} style={{ paddingHorizontal: 22 }} /><TextBtn sub label={tr('Something else', 'غيره')} onPress={() => setG((g + 1) % SUGG.length)} /></Row></Block>
      <Block><Ad /></Block>
      <Block><Row between><T2 size={26}>{tr('Coming up', 'اللي جاي')}</T2>{other.length + hosted.length ? <TextBtn label={tr('All of them', 'الكل')} onPress={() => go('/mysessions')} /> : null}</Row>
        {(other.length ? other.slice(0, 2) : ['football-0', 'running-0']).map((id) => { const s = openById(id)!; return <Press key={id} label={b(s.time)} onPress={() => go('/session', { id })} style={{ flexDirection: 'row', alignItems: 'center', gap: 16, minHeight: 112 }}><Cro k={MAIN.includes(s.sport) ? s.sport : 'gym'} size={92} still style={{ marginStart: -8 }} /><Fill><Num size={37}>{b(s.time)}</Num><T>{`${[tr('Tonight', 'الليلة'), tr('Tomorrow', 'بكرة'), tr('Weekend', 'الويكند')][s.day]}${tr(', ', '، ')}${b(SPORT[s.sport])}`}</T><S>{`${n(s.filled)} ${tr('of', 'من')} ${n(s.size)} ${tr('are in', 'جايين')}`}</S></Fill></Press>; })}</Block>
      <Block><Row between><Fill><T2 size={26}>{tr(`Your streak: ${streak} days`, `متتاليتك: ${n(streak)} يوم`)}</T2></Fill><TextBtn label={tr('See it', 'شوفها')} onPress={() => go('/streak')} /></Row>
        <Row gap={14} style={{ alignItems: 'flex-end' }}><Num size={98}>{n(played)}</Num><View style={{ paddingBottom: 14 }}><T size={20}>{tr('days this week', 'أيام هالأسبوع')}</T><T size={17} sub>{tr('One more is your best', 'باقي يوم ويصير أقوى أسبوع')}</T></View></Row>
        <Row gap={0} style={{ marginHorizontal: -6, marginTop: 8, alignItems: 'flex-end' }}>{WEEK.map((d, i) => { const did = i < today || (i === today && tonight); return <View key={i} style={{ flex: 1, alignItems: 'center', gap: 4 }}><View style={{ height: 50, justifyContent: 'flex-end', alignItems: 'center' }}>{did ? <Cro k={wk[i] || 'padel'} size={46} still /> : <Dot c={c.dot} s={8} />}</View><T2 size={14} align="center" color={i === today ? c.ink : c.sub}>{b(d)}</T2></View>; })}</Row></Block>
      <Block><Run /></Block>
      <Block><Row between><T2 size={26}>{tr('Going quickly', 'تخلص بسرعة')}</T2><TextBtn label={tr('All perks', 'كل المزايا')} onPress={() => go('/perks')} /></Row><Row gap={12} style={{ alignItems: 'flex-start', marginTop: 6 }}><Press label={tr('Court 1 at 10:30', 'ملعب ١ الساعة ١٠:٣٠')} onPress={() => go('/session', { id: 'padel-2' })} style={{ flex: 1 }}><Cro k="padel" size={112} still style={{ marginStart: -8 }} /><T2>{tr('Padel at 10:30', 'بادل ١٠:٣٠')}</T2><S>{tr('80 SAR, 3 places', '٨٠ ريال، ٣ أماكن')}</S></Press><Press label={tr('Reem’s protein tub', 'علبة بروتين ريم')} onPress={() => go('/split')} style={{ flex: 1 }}><Cro k="gym" face size={112} still style={{ marginStart: -8 }} /><T2>{tr('Reem’s protein tub', 'علبة بروتين ريم')}</T2><S>{tr('Last part, 70 SAR', 'آخر حصة، ٧٠ ريال')}</S></Press></Row></Block>
      <Block><Who k="gym" face mood="sleep" size={80} t={tr('That’s all for now.', 'هذا كل شي الحين.')} sub={PREVIEW ? tr('See you tomorrow.', 'نشوفك بكرة.') : tr('We’ll tell you when something good comes up.', 'وإذا طلع شي حلو بنعلّمك.')} /></Block>
    </Screen>
  );
}
/** Noura's match. Only this part redraws when the score moves. */
function Live() {
  const { tr, n } = useL(); const seen = useContext(Seen); const [score, setScore] = useState<[number, number, number]>([4, 3, -1]), [cheer, setCheer] = useState(false);
  useEffect(() => { if (!seen) return; const i = setInterval(() => setScore(([x, y]) => (x >= 6 || y >= 6 ? [4, 3, -1] : Math.random() < 0.55 ? [x + 1, y, 0] : [x, y + 1, 1])), 5000); return () => clearInterval(i); }, [seen]);
  useEffect(() => { if (!cheer) return; const t = setTimeout(() => setCheer(false), 2600); return () => clearTimeout(t); }, [cheer]);
  return <><Row between><Fill><T2 size={26}>{tr('Noura is playing now', 'نورة تلعب الحين')}</T2></Fill><TextBtn label={cheer ? tr('She heard you', 'سمعتك') : tr('Cheer', 'شجّعها')} onPress={() => setCheer(true)} /></Row>
        <Row between gap={0} style={{ direction: 'ltr', marginTop: 8, marginHorizontal: -6 }}><Cro k="running" face mood={cheer || score[2] === 0 ? 'happy' : 'auto'} size={102} /><Pop k={score[0]}><Num size={70} align="center">{n(score[0])}</Num></Pop><Pop k={score[1]}><Num size={70} align="center">{n(score[1])}</Num></Pop><Cro k="football" face mood={score[2] === 1 ? 'happy' : 'auto'} size={102} /></Row><S style={{ marginTop: 4 }}>{tr('Tennis against Faisal at Hittin, second set', 'تنس ضد فيصل في حطين، المجموعة الثانية')}</S></>;
}
/** The ad space. "Rawa water" is a made-up sample advertiser. */
function Ad() {
  const { tr } = useL(); const { dark } = useTheme(); const [on, setOn] = useState(true), [got, setGot] = useState(false); const bg = dark ? '#1B2430' : '#DDF0FF', ink = dark ? '#FFFFFF' : '#0E0E11', sub = dark ? '#AEBBCB' : '#46586A';
  if (!on) return <Row between><S>{tr('Hidden. You’ll see fewer like it.', 'أخفيناه، وبتشوف أقل منه.')}</S><TextBtn size={15} label={tr('Undo', 'تراجع')} onPress={() => setOn(true)} /></Row>;
  return <View style={{ marginHorizontal: -14, borderRadius: 40, backgroundColor: bg, padding: 22, minHeight: 256, overflow: 'hidden' }}><View style={{ position: 'absolute', end: 12, bottom: -40 }}><Bottle full={got} line={dark ? '#F2F2F4' : '#0E0E11'} glass={dark ? '#263445' : '#F4FAFF'} card={bg} /></View><Row between style={{ marginTop: -8 }}><T size={15} color={sub}>{PREVIEW ? tr('Example ad, Rawa water', 'إعلان تجريبي، مياه روا') : tr('Ad, by Rawa water', 'إعلان من مياه روا')}</T><Press label={tr('Hide', 'أخفِه')} onPress={() => setOn(false)} style={{ minHeight: 46, justifyContent: 'center' }}><T size={15} color={sub}>{tr('Hide', 'أخفِه')}</T></Press></Row><View style={{ maxWidth: 196, gap: 6, marginTop: 6 }}><T2 size={29} color={ink}>{got ? (PREVIEW ? tr('Just an example', 'هذا مثال بس') : tr('Show 2408', 'ورّهم ٢٤٠٨')) : tr('Cold water at court 3', 'موية باردة عند ملعب ٣')}</T2><T color={sub}>{got ? (PREVIEW ? tr('No bottle is waiting yet.', 'ما فيه قارورة تنتظرك للحين.') : tr('At the Al Malqa desk, before midnight.', 'عند استقبال الملقا، قبل ١٢.')) : tr('First bottle is on us tonight.', 'أول قارورة علينا الليلة.')}</T></View><Press label={tr('Get my bottle', 'أبي قارورتي')} onPress={() => setGot(!got)} style={{ alignSelf: 'flex-start', marginTop: 16, minHeight: 46, paddingHorizontal: 22, borderRadius: 23, backgroundColor: ink, justifyContent: 'center' }}><T2 size={16} color={bg}>{got ? tr('Got it', 'تمام') : tr('Get my bottle', 'أبي قارورتي')}</T2></Press></View>;
}
function Bottle({ full, line, glass, card }: { full: boolean; line: string; glass: string; card: string }) {
  const sway = useLoop(1700, 0, true), run = useLoop(2100), run2 = useLoop(1500), D = 'M42 40h36v18c0 10 20 16 20 40v104a18 18 0 0 1-18 18H40a18 18 0 0 1-18-18V98c0-24 20-30 20-40z'; const lvl = useRef(new Animated.Value(full ? 62 : 112)).current, z = 136 / 120;
  useEffect(() => { Animated.spring(lvl, { toValue: full ? 62 : 112, damping: 9, stiffness: 60, useNativeDriver: true }).start(); }, [full]);
  const water = (a: Animated.Value, amp: number, color: string, o: number, back: boolean) => <Animated.View style={{ position: 'absolute', left: -80 * z, top: 0, transform: [{ translateX: a.interpolate({ inputRange: [0, 1], outputRange: back ? [80 * z, 0] : [0, 80 * z] }) }] }}><Svg width={280 * z} height={200 * z} viewBox="0 0 280 200"><Path d={`M0 ${amp}q20 ${-amp} 40 0t40 0 40 0 40 0 40 0 40 0 40 0v200H0z`} fill={color} fillOpacity={o} /></Svg></Animated.View>;
  return <Animated.View style={{ width: 136, height: 261, direction: 'ltr', transformOrigin: '50% 96%', transform: [{ rotate: sway.interpolate({ inputRange: [0, 1], outputRange: ['-6deg', '5deg'] }) }] }}>
    <View style={{ position: 'absolute', left: 21 * z, top: 39 * z, width: 78 * z, height: 181 * z, overflow: 'hidden', backgroundColor: glass }}><Animated.View style={{ position: 'absolute', left: -21 * z, top: -39 * z, transform: [{ translateY: Animated.multiply(lvl, z) as any }] }}>{water(run, 9, '#45B6FF', 1, false)}{water(run2, 7, '#3D6BFF', 0.45, true)}</Animated.View></View>
    <Svg width={136} height={261} viewBox="0 0 120 230" style={{ position: 'absolute' }}><Path fillRule="evenodd" d={`M18 36H102V224H18z${D}`} fill={card} /><Path d={D} fill="none" stroke={line} strokeWidth={5} strokeLinejoin="round" /><Rect x={38} y={14} width={44} height={22} rx={8} fill={line} /></Svg></Animated.View>;
}
/** The club's shared distance: the runner moves along the road. */
function Run() {
  const { tr, n, rtl } = useL(); const { c } = useTheme(); const sc = useStage(); const [km, setKm] = useState(14); const X = (x: number) => (rtl ? 342 - x : x), wy = (x: number) => 104 - 38 * Math.sin((x / 342) * Math.PI * 2), end = 8 + (326 * km) / 20;
  const d = (to: number) => { let s = ''; for (let i = 0; i <= 48; i++) { const x = 8 + ((to - 8) * i) / 48; s += `${i ? 'L' : 'M'}${X(x).toFixed(1)} ${wy(x).toFixed(1)}`; } return s; };
  return <><Row between style={{ alignItems: 'flex-start' }}><Press label={tr('Wadi Runners', 'عدّائين الوادي')} onPress={() => go('/club', { id: 'c1' })} style={{ flex: 1 }}><T2 size={26}>{km >= 20 ? tr('Wadi Runners made it', 'عدّائين الوادي خلّصوها') : tr('Wadi Runners are close', 'عدّائين الوادي قرّبوا')}</T2></Press><Num size={38}>{`${n(km)} ${tr('km', 'كم')}`}</Num></Row>
    <View style={{ height: 160 * sc, width: 342 * sc, direction: 'ltr' }}><Svg width={342 * sc} height={160 * sc} viewBox="0 0 342 160"><Path d={d(334)} stroke={c.trk} strokeWidth={10} strokeLinecap="round" fill="none" /><Path d={d(end)} stroke="#FF5E45" strokeWidth={10} strokeLinecap="round" fill="none" /></Svg><Glide x={Math.max(-6, Math.min(256, X(end) - 45)) * sc} y={(wy(end) - 86) * sc}><View style={{ transform: [{ scaleX: rtl ? -1 : 1 }] }}><Cro k="running" size={90 * sc} still playKey={km} /></View></Glide></View>
    <Row between><Fill><T sub>{km >= 20 ? tr('Coffee is on the slowest one.', 'القهوة على آخر واحد.') : tr(`${20 - km} more before Sunday, between six of you.`, `${n(20 - km)} كم قبل الأحد، بينكم أنتم الستة.`)}</T></Fill><Chip on label={km >= 20 ? tr('Start over', 'من جديد') : tr('Add 3 km', 'زِد ٣ كم')} onPress={() => setKm(km >= 20 ? 14 : Math.min(20, km + 3))} /></Row></>;
}

/* ================= the + menu ================= */
export function Action() {
  const { tr } = useL(); const to = (p: string) => { router.back(); setTimeout(() => go(p), 80); };
  const Q: [string, SportId, boolean, string, string][] = [['/sports', 'padel', false, tr('Find a game', 'دوّر لعبة'), tr('Join an open session near you', 'انضم لجلسة قريبة منك')], ['/create', 'football', false, tr('New session', 'جلسة جديدة'), tr('Book it, invite your crew', 'احجز وادعُ شلّتك')], ['/newsplit', 'gym', false, tr('Split a tub', 'قسّم علبة'), tr('Share supplements with your gym', 'تقاسم المكمّلات مع ناس ناديك')], ['/newpost', 'cycling', true, tr('New post', 'منشور جديد'), tr('Share a win or a story', 'شارك فوزك أو قصة')]];
  return <Sheet><H size={26}>{tr('What do you want to do?', 'وش تبي تسوي؟')}</H>{Q.map(([p, k, f, t, s], i) => <Pop key={p} from="up" delay={40 + i * 45}><Who k={k} face={f} mood={f ? 'happy' : 'auto'} size={88} h={98} ts={20} t={t} sub={s} right={<Next />} onPress={() => to(p)} /></Pop>)}<Row style={{ marginTop: 10 }}><Chip icon="scan" size={15} label={tr('Scan a code', 'امسح كود')} onPress={() => to('/qr?scan=1')} style={{ flex: 1, paddingHorizontal: 8 }} /><Chip icon="ppl" size={15} label={tr('Start a club', 'أنشئ نادي')} onPress={() => to('/newclub')} style={{ flex: 1, paddingHorizontal: 8 }} /></Row></Sheet>;
}

/* ================= Streak, notifications, crew ================= */
const BARS = [3, 4, 2, 5, 4, 5, 4, 3];
export function Streak() {
  const { tr, b, n } = useL(); const { c } = useTheme(); const { streak, sports } = useApp(); const [i, setI] = useState(7);
  return <Screen title={tr('Your streak', 'متتاليتك')} footer={<Go k="gym" label={tr('Find a session tonight', 'دوّر جلسة الليلة')} onPress={() => go('/sports')} />}>
    <Row gap={8}><Cro k="gym" size={142} style={{ marginStart: -14 }} /><Row gap={8} style={{ alignItems: 'baseline', flexShrink: 1 }}><Num size={92} style={{ top: 0 }}>{n(streak)}</Num><T2 size={20}>{tr('days', 'يوم')}</T2></Row></Row><T sub>{tr('Best: 21 days, Ramadan 1447', 'أفضل: ٢١ يوم، رمضان ١٤٤٧')}</T>
    <View style={{ gap: 10 }}><Row between><T2>{tr('Sessions per week', 'الجلسات بالأسبوع')}</T2><S>{tr('Goal 5', 'الهدف ٥')}</S></Row><Row gap={9} style={{ height: 172, alignItems: 'flex-end' }}>{BARS.map((v, j) => <Press key={j} label={`${j + 1}: ${v}`} on={i === j} onPress={() => setI(j)} style={{ flex: 1, alignItems: 'center', gap: 4, justifyContent: 'flex-end' }}>{i === j ? <T2 size={14} align="center">{n(v)}</T2> : null}<View style={{ width: '100%', height: v * 22, borderRadius: 14, backgroundColor: i === j ? LIGHT.gym[0] : c.trk }} /><T2 size={14} align="center" color={i === j ? c.ink : c.sub}>{`${tr('W', 'أ')}${n(j + 1)}`}</T2></Press>)}</Row></View>
    <Row gap={6} style={{ alignItems: 'flex-start' }}><Fact v={n(17)} t={tr('sessions this month', 'جلسة هالشهر')} /><Fact v={`${n(82)}%`} t={tr('with buddies', 'مع أصحاب')} /><Fact v={b(SHORT[sports[0]] ?? SPORT[sports[0] ?? 'padel'])} t={tr('top sport', 'أكثر رياضة')} size={28} /></Row>
    <T2 size={16} align="center">{tr(`Train tonight and you hit ${streak + 1}`, `تمرّن الليلة وتوصل ${n(streak + 1)} يوم`)}</T2>
  </Screen>;
}
export function Alerts() {
  const { tr } = useL(); const [later, setLater] = useState(false);
  return <Screen title={tr('Notifications', 'التنبيهات')} gap={6}><S>{tr('Today', 'اليوم')}</S>
    <Row gap={10} style={{ minHeight: 150 }}><Press label={tr('Saud', 'سعود')} onPress={() => go('/buddy', { id: 'saud' })}><Cro k="tennis" face mood={later ? 'thinking' : 'listening'} size={118} still style={{ marginStart: -12 }} /></Press><Fill><T2 size={19}>{tr('Saud sent you a session invite', 'سعود أرسل لك دعوة جلسة')}</T2><S>{later ? tr('Saved for later in your chat.', 'محفوظة لك في المحادثة.') : tr('Legs, Tuesday 8:00 pm', 'رجل، الثلاثاء ٨:٠٠ م')}</S>{later ? null : <Row gap={12} style={{ marginTop: 10 }}><Chip on label={tr('Accept', 'موافق')} onPress={() => go('/booked', { id: 'gym-0' })} /><TextBtn sub label={tr('Later', 'بعدين')} onPress={() => setLater(true)} /></Row>}</Fill></Row>
    <Who h={94} ts={16} k="basketball" face size={76} t={tr('Mishal joined your padel session.', 'مشعل انضم لجلسة البادل.')} sub={tr('7:40 pm', '٧:٤٠ م')} onPress={() => go('/session', { id: 'padel-0' })} /><Who h={94} ts={16} k="gym" size={76} t={tr('Split a tub: 3 of 4 shares claimed', 'قسّم علبة: ٣ من ٤ حصص محجوزة')} sub={tr('6:12 pm', '٦:١٢ م')} onPress={() => go('/split')} />
    <S style={{ marginTop: 14 }}>{tr('Yesterday', 'أمس')}</S><Who h={94} ts={16} k="gym" face size={76} t={tr('Reem gave you “On time” and “Good spotter”', 'ريم قيّمتك «ملتزم بالوقت» و«سبوتر ممتاز»')} onPress={() => go('/buddy', { id: 'reem' })} /><Who h={94} ts={16} k="running" size={76} t={tr('12-day streak! Keep it going tonight.', '١٢ يوم متتالية! كمّل الليلة.')} onPress={() => go('/streak')} />
  </Screen>;
}
export function Crew() {
  const { tr, b } = useL(); const crew = useApp((s) => s.crew); const [q, setQ] = useState(''); const list = PEOPLE.filter((p) => crew.includes(p.id) && (!q || p.name.some((x) => x.toLowerCase().includes(q.toLowerCase()))));
  return <Screen title={tr('Your crew', 'شلّتك')} right={<Round icon="plus" label={tr('Invite', 'دعوة')} onPress={() => go('/qr')} />} gap={6} footer={<Go label={tr('Invite to cro', 'ادعُ أحد لكرو')} onPress={() => go('/qr')} />}>
    <Field value={q} onChangeText={setQ} placeholder={tr('Search your crew', 'دوّر في شلّتك')} accessibilityLabel={tr('Search your crew', 'دوّر في شلّتك')} />
    {list.map((p) => <Row key={p.id} style={{ minHeight: 90 }}><Press label={b(p.name)} onPress={() => go('/buddy', { id: p.id })} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 }}><Cro k={p.k} face size={80} still style={{ marginStart: -8 }} /><Fill><Row gap={7}><T2>{b(p.name)}</T2>{p.online ? <Dot /> : null}</Row><S>{b(p.does)}</S></Fill></Press><Round icon="chat" label={tr(`Message ${p.name[0]}`, `راسل ${p.name[1]}`)} onPress={() => go('/chat', { who: p.id })} /></Row>)}
    {!list.length ? <T sub align="center" style={{ marginTop: 40 }}>{tr('No one by that name', 'ما فيه أحد بهالاسم')}</T> : null}
  </Screen>;
}

/* ================= Clubs ================= */
export function Clubs() {
  const { tr, b, n } = useL(); const { clubs, toggle } = useApp(); const [f, setF] = useState(0); const K = ['', 'running', 'cycling', 'swim', 'padel'];
  return <Screen title={tr('Clubs', 'النوادي')} right={<Round icon="plus" label={tr('Start a club', 'أنشئ نادي')} onPress={() => go('/newclub')} />} gap={10}>
    <Strip gap={6}>{[tr('All', 'الكل'), tr('Running', 'جري'), b(SPORT.cycling), b(SPORT.swim), b(SPORT.padel)].map((x, i) => <Chip key={i} size={15} label={x} on={f === i} onPress={() => setF(i)} />)}</Strip>
    {f === 0 ? <Press label={tr('Club of the month', 'نادي الشهر')} onPress={() => go('/club', { id: 'c1' })} style={{ flexDirection: 'row', alignItems: 'center', minHeight: 156 }}><Fill><S>{tr('Club of the month', 'نادي الشهر')}</S><H size={29}>{tr('Wadi Runners', 'عدّائين الوادي')}</H><S>{tr('2,140 km run together this month', '٢٬١٤٠ كم ركضوها مع بعض هالشهر')}</S></Fill><Cro k="running" size={146} still /></Press> : null}
    {CLUBS.filter((q) => !f || q.k === K[f]).map((q) => { const on = clubs.includes(q.id); return <Row key={q.id} style={{ minHeight: 110 }}><Press label={b(q.n)} onPress={() => go('/club', { id: q.id })} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 }}><Cro k={q.k} size={88} still style={{ marginStart: -8 }} /><Fill><T2>{b(q.n)}</T2><S>{`${n(q.m + (on ? 1 : 0))} ${tr('members', 'عضو')}`}</S><T size={15}>{b(q.next)}</T></Fill></Press><Chip size={15} on={!on} label={on ? tr('Joined', 'منضم') : tr('Join', 'انضم')} onPress={() => toggle('clubs', q.id)} /></Row>; })}
  </Screen>;
}
import { useLocalSearchParams } from 'expo-router';
export function Club() {
  const { tr, b, n } = useL(); const { id } = useLocalSearchParams<{ id?: string }>(); const q = CLUBS.find((x) => x.id === id) ?? CLUBS[0]; const { going, clubs, toggle } = useApp(); const [t, setT] = useState(0); const mine = clubs.includes(q.id);
  const EV: [string, number, B, B, number][] = [['e1', until(0), L('Easy 5 km, all paces', '٥ كم خفيف، كل السرعات'), L('Wadi Hanifa, 5:45 am', 'وادي حنيفة، ٥:٤٥ ص'), 30], ['e2', until(2), L('Long run, 12 km', 'جري طويل، ١٢ كم'), L('Diriyah loop, 5:30 am', 'لفة الدرعية، ٥:٣٠ ص'), 18]];
  const TOP: [keyof typeof NAME, SportId, string][] = [['noura', 'running', '42.6'], ['turki', 'cycling', '38.1'], ['you', 'padel', '21.0'], ['saud', 'tennis', '18.4']];
  return <Screen right={<Round icon="set" label={tr('Club admin', 'إدارة النادي')} onPress={() => go('/clubadmin', { id: q.id })} />} gap={16} footer={mine ? <Go k={q.k} label={tr('Invite with the club code', 'ادعُ صاحبك بكود النادي')} onPress={() => go('/qr')} /> : <Go k={q.k} label={tr('Join the club', 'انضم للنادي')} onPress={() => toggle('clubs', q.id)} />}>
    <Row gap={6}><Cro k={q.k} size={122} style={{ marginStart: -12 }} /><Fill><H size={29}>{b(q.n)}</H><Row gap={7}><Dot /><S>{tr('Sports club', 'نادي رياضي')}</S></Row></Fill></Row>
    <Row gap={4} style={{ alignItems: 'flex-start' }}><Fact v={n(q.m + (mine ? 1 : 0))} t={tr('members', 'عضو')} /><Fact v={n(3)} t={tr('runs a week', 'مرات بالأسبوع')} /><Fact v={n('2,140')} t={tr('km this month', 'كم هالشهر')} /></Row>
    <Strip gap={6}>{[tr('Events', 'الفعاليات'), tr('Leaderboard', 'الترتيب'), tr('Perks', 'المزايا'), tr('Members', 'الأعضاء')].map((x, i) => <Chip key={i} size={15} label={x} on={t === i} onPress={() => setT(i)} />)}</Strip>
    {t === 0 ? EV.map(([e, add, a, w, g]) => { const on = going.includes(e), [wd, dn] = dayAt(add); return <Row key={e} gap={14} style={{ minHeight: 112 }}><View style={{ width: 58, alignItems: 'center' }}><S align="center">{b(wd)}</S><Num size={40} align="center">{n(dn)}</Num></View><Fill><T2>{b(a)}</T2><S>{b(w)}</S><T size={15}>{`${n(g + (on ? 1 : 0))} ${tr('going', 'رايح')}`}</T></Fill><Chip size={15} on={!on} label={on ? tr('Going', 'رايح') : tr('Join', 'سجّل')} onPress={() => toggle('going', e)} /></Row>; }) : null}
    {PREVIEW && t === 0 ? <S align="center">{tr('These events are examples. Nobody will be there.', 'هالفعاليات أمثلة، وما راح تلقى أحد هناك.')}</S> : null}
    {t === 1 ? <View>{TOP.map(([p, k, v], i) => <Row key={p} gap={12} style={{ minHeight: 84 }}><Num size={29}>{n(i + 1)}</Num><Cro k={k} face size={74} /><Fill><T2>{b(NAME[p])}</T2></Fill><Num size={26}>{n(v)}</Num></Row>)}<S>{tr('Kilometres this week', 'كيلومترات هالأسبوع')}</S></View> : null}
    {t === 2 ? <View style={{ gap: 18 }}><Press label="15%" onPress={() => go('/perks')} style={{ flexDirection: 'row', alignItems: 'center' }}><Fill><Num size={42}>{tr('15%', '١٥٪')}</Num><T>{tr('off running gear', 'خصم على أدوات الجري')}</T></Fill><Next /></Press><View><Num size={42}>{tr('Free', 'مجاني')}</Num><T>{tr('entry to the monthly 10K', 'دخول سباق ١٠ كم الشهري')}</T></View></View> : null}
    {t === 3 ? <Grid cols={4} gap={12} style={{ marginHorizontal: -8 }}>{PEOPLE.map((p) => <Press key={p.id} label={b(p.name)} onPress={() => go('/buddy', { id: p.id })} style={{ alignItems: 'center' }}><Cro k={p.k} face size={80} still /><T2 size={15} align="center">{b(p.name)}</T2></Press>)}</Grid> : null}
  </Screen>;
}
export function NewClub() {
  const { tr, b } = useL(); const { c } = useTheme(); const [v, setV] = useState(''), [sp, setSp] = useState<SportId>('running'), [d, setD] = useState([4]), [m, setM] = useState(0), [ap, setAp] = useState(true), [cov, setCov] = useState(false);
  return <Screen x title={tr('Start a club', 'أنشئ نادي')} gap={16} footer={<Go k={sp} off={v.trim().length < 2} label={tr('Create club', 'أنشئ النادي')} onPress={() => router.replace({ pathname: '/clubadmin', params: { name: v.trim(), k: sp } } as any)} />}>
    <Row gap={6}><Cro k={MAIN.includes(sp) ? sp : 'gym'} playKey={sp} size={114} style={{ marginStart: -12 }} /><Field big value={v} onChangeText={setV} maxLength={28} placeholder={tr('Club name', 'اسم النادي')} accessibilityLabel={tr('Club name', 'اسم النادي')} style={{ flex: 1, minWidth: 0 }} /></Row>
    <Chip icon="cam" label={cov ? tr('Cover added', 'انضافت الصورة') : tr('Add a cover photo', 'أضف صورة غلاف')} onPress={() => setCov(!cov)} style={{ alignSelf: 'flex-start' }} />
    <View style={{ gap: 6 }}><S>{tr('Sport', 'الرياضة')}</S><SportStrip v={sp} set={setSp} /></View>
    <View style={{ gap: 8 }}><S>{tr('Meets every', 'يتجمّع كل')}</S><Row between gap={0}>{WEEK.map((x, i) => { const on = d.includes(i); return <Press key={i} label={b(x)} on={on} onPress={() => setD(on ? d.filter((y) => y !== i) : [...d, i])} style={{ width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? c.ink : c.card }}><T2 size={16} align="center" color={on ? c.bg : c.ink}>{b(x)}</T2></Press>; })}</Row></View>
    <View style={{ gap: 8 }}><S>{tr('Membership', 'العضوية')}</S><Seg items={[tr('Free', 'مجانية'), tr('Paid', 'مدفوعة'), tr('Invite only', 'بالدعوة')]} value={m} onChange={setM} /></View>
    <SwRow t={tr('Approve new members', 'وافق على الأعضاء الجدد')} sub={tr('You check who joins', 'أنت تشوف مين ينضم')} on={ap} onChange={setAp} />
  </Screen>;
}
export function ClubAdmin() {
  const { tr, b, n } = useL(); const { c } = useTheme(); const { id, name, k } = useLocalSearchParams<{ id?: string; name?: string; k?: SportId }>(); const q = CLUBS.find((x) => x.id === id) ?? CLUBS[0], sp = name ? k ?? 'running' : q.k, sk = MAIN.includes(sp) ? sp : 'gym'; const [r, setR] = useState(name ? 0 : 3), [msg, setMsg] = useState(false);
  return <Screen title={tr('Club admin', 'إدارة النادي')} gap={14} footer={<Go k={sk} label={tr('Create this week’s event', 'أنشئ فعالية هالأسبوع')} onPress={() => go('/create')} />}>
    <Row gap={6}><Cro k={sk} size={116} style={{ marginStart: -12 }} /><Fill><H size={27}>{name || b(q.n)}</H><S>{tr('You’re the organiser', 'أنت المنظّم')}</S></Fill></Row>
    <Row between style={{ alignItems: 'flex-end' }}><View><Num size={54}>{n(name ? 1 : q.m + 3 - r)}</Num><S>{name ? tr('member, and that’s you', 'عضو، وهو أنت') : tr('members, 61 new this week', 'عضو، ٦١ جديد هالأسبوع')}</S></View>{name ? null : <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 6, direction: 'ltr' }}>{[18, 24, 30, 28, 40, 52, 70].map((h, i) => <View key={i} style={{ width: 13, height: h, borderRadius: 7, backgroundColor: i === 6 ? LIGHT[sk][0] : c.trk }} />)}</View>}</Row>
    <View><LineIcon icon="ppl" t={tr('Join requests', 'طلبات الانضمام')} sub={r ? tr(`${r} waiting, tap to accept one`, `${n(r)} ينتظرون، اضغط لقبول واحد`) : tr('All done', 'خلصت كلها')} onPress={() => setR(Math.max(0, r - 1))} /><LineIcon icon="cal" t={tr('New event', 'فعالية جديدة')} sub={tr('One-off or every week', 'مرة وحدة أو كل أسبوع')} onPress={() => go('/create')} /><LineIcon icon="scan" t={tr('Check-in', 'تسجيل الحضور')} sub={tr('Members scan at the start line', 'الأعضاء يمسحون عند البداية')} onPress={() => go('/qr')} /><LineIcon icon="chat" t={tr('Announcement', 'إعلان')} sub={msg ? tr('Write it in the club chat', 'اكتبه في محادثة النادي') : tr('Message every member', 'رسالة لكل الأعضاء')} onPress={() => { setMsg(true); go('/chat', { who: 'g-running' }); }} /><LineIcon icon="share" t={tr('Get a brand partner', 'خذ راعي لناديك')} sub={tr('For clubs with 300+ active members', 'للنوادي اللي فيها ٣٠٠+ عضو نشط')} onPress={() => go('/perks')} /></View>
  </Screen>;
}

/* ================= Tubs and perks ================= */
export function Split() {
  const { tr, b, n } = useL(); const { splitClaimed, set, mySplit, name } = useApp(); const mine = mySplit, p = PRODUCTS[mine?.product ?? 0], total = mine?.shares ?? 4, each = Math.round(p.price / total);
  const ppl: { k: SportId; n: string; d: string; in: boolean }[] = mine ? [{ k: 'padel', n: name || b(NAME.you), d: tr('Organiser', 'المنظّم'), in: true }, ...Array.from({ length: total - 1 }, () => ({ k: 'gym' as SportId, n: '', d: tr('Open', 'فاضية'), in: false }))] : [{ k: 'gym', n: b(NAME.reem), d: tr('Organiser', 'المنظّمة'), in: true }, { k: 'tennis', n: b(NAME.saud), d: tr('Paid', 'دفع'), in: true }, { k: 'basketball', n: b(NAME.mishal), d: tr('2h ago', 'قبل ساعتين'), in: true }, { k: 'padel', n: name || b(NAME.you), d: splitClaimed ? tr('Just now', 'الحين') : tr('Open', 'فاضية'), in: splitClaimed }];
  const got = ppl.filter((x) => x.in).length, share = () => Share.share({ message: tr(`Join our tub split on cro. ${each} SAR a share.`, `انضم لتقسيمتنا في كرو. ${each} ريال للحصة.`) + (PREVIEW ? tr(' (Just an example, nothing to pay)', ' (مثال بس، ما فيه شي تدفعه)') : '') }).catch(() => {});
  return <Screen title={tr('Split a tub', 'قسّم علبة')} right={<Round icon="share" label={tr('Share', 'مشاركة')} onPress={share} />} footer={mine ? <Foot red sub={tr('Cancel the split', 'ألغِ التقسيمة')} onSub={() => set({ mySplit: null })}><Go k="gym" label={tr('Invite people', 'ادعُ ناس')} onPress={share} /></Foot> : splitClaimed ? <Foot sub={tr('Give it back', 'رجّع الحصة')} onSub={() => set({ splitClaimed: false })}><Go k="gym" label={tr('Message the group', 'راسل القروب')} onPress={() => go('/chat', { who: 'reem' })} /></Foot> : <Go k="gym" label={tr('Claim the last share', 'احجز آخر حصة')} onPress={() => set({ splitClaimed: true })} />}>
    <Row between><Fill><Num size={72}>{n(each)}</Num><T size={18}>{tr('SAR a share', 'ريال للحصة')}</T><S>{tr('Split evenly, cash at pickup', 'بالتساوي، كاش عند الاستلام')}</S></Fill><Tub w={148} level={got / total} /></Row>
    <View><T2 size={17}>{`${b(p.n)}${mine && mine.product === 0 ? tr(', ', '، ') + b(FLAVOURS[mine.flavour]) : !mine ? tr(', vanilla', '، فانيلا') : ''}`}</T2><T sub>{got === total ? tr('Every share is taken', 'كل الحصص محجوزة') : `${n(got)} ${tr('of', 'من')} ${n(total)} ${tr('shares taken', 'حصص محجوزة')}`}</T></View>
    <Grid cols={4} gap={12} style={{ marginHorizontal: -8 }}>{ppl.map((x, i) => <View key={i} style={{ alignItems: 'center' }}>{x.in ? <Pop><Cro k={x.k} face mood={x.k === 'padel' ? 'happy' : 'auto'} size={84} /></Pop> : <View style={{ height: 84, justifyContent: 'center' }}><Seat size={74} /></View>}{x.n ? <T2 size={15} align="center" lines={1}>{x.n}</T2> : null}<S align="center">{x.d}</S></View>)}</Grid>
    <Line icon="pin" arrow={false} h={66} t={tr('Pickup Thursday', 'الاستلام الخميس')} sub={tr('Gym reception, cash', 'استقبال النادي، كاش')} />
    {PREVIEW ? <S align="center">{tr('This is an example. There’s no tub to pick up and nothing to pay.', 'هذا مثال، ما فيه علبة تستلمها ولا مبلغ تدفعه.')}</S> : null}
  </Screen>;
}
export function NewSplit() {
  const { tr, b, n } = useL(); const set = useApp((s) => s.set); const [p, setP] = useState(0), [k, setK] = useState(4), [f, setF] = useState(0);
  return <Screen x title={tr('Start a split', 'ابدأ تقسيمة')} gap={16} footer={<Go k="gym" label={tr('Post split', 'انشر التقسيمة')} onPress={() => { set({ mySplit: { product: p, shares: k, flavour: f }, splitClaimed: false }); router.replace('/split' as any); }} />}>
    <Row gap={16}><Tub w={124} level={1 / k} /><Fill><Num size={58}>{n(Math.round(PRODUCTS[p].price / k))}</Num><T>{tr('SAR each', 'ريال لكل واحد')}</T><S>{`${tr('Total', 'الكل')} ${n(PRODUCTS[p].price)} ${tr('SAR', 'ريال')}`}</S></Fill></Row>
    <View><S>{tr('What are you splitting?', 'وش بتقسم؟')}</S>{PRODUCTS.map((x, i) => <Press key={i} label={b(x.n)} on={p === i} onPress={() => setP(i)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 54 }}><Radio on={p === i} /><Fill><T2>{b(x.n)}</T2></Fill><T sub>{n(x.price)}</T></Press>)}</View>
    <Row between><Fill><T2>{tr('Shares', 'عدد الحصص')}</T2><S>{tr('Including yours', 'مع حصتك')}</S></Fill><Stepper v={k} set={setK} min={2} max={8} /></Row>
    {p === 0 ? <Row wrap>{FLAVOURS.map((x, i) => <Chip key={i} size={15} label={b(x)} on={f === i} onPress={() => setF(i)} />)}</Row> : null}
    <Line icon="pin" arrow={false} h={66} t={tr('Pickup: gym reception', 'الاستلام: استقبال النادي')} sub={tr('Thursday after 6 pm. Only people at your gym can join.', 'الخميس بعد ٦ م. بس ناس ناديك يقدرون ينضمون.')} />
  </Screen>;
}
export function Perks() {
  const { tr } = useL(); const [f, setF] = useState(0); const D: [SportId, string, string, number][] = [['padel', tr('15% off padel', 'خصم ١٥٪ بادل'), tr('Court House, sample. Off-peak.', 'كورت هاوس، تجريبي. خارج الذروة.'), 3], ['running', tr('Free gait test', 'فحص جري مجاني'), tr('Stride Lab, sample. Club members.', 'سترايد لاب، تجريبي. لأعضاء النوادي.'), 4], ['tennis', tr('10% off rackets', 'خصم ١٠٪ على المضارب'), tr('Baseline, sample', 'بيس لاين، تجريبي'), 4]];
  return <Screen title={tr('Perks', 'المزايا')} gap={14}>
    <Strip gap={6}>{[tr('All', 'الكل'), tr('Group buys', 'شراء جماعي'), tr('Partner deals', 'عروض الشركاء'), tr('Courts', 'ملاعب'), tr('Gear', 'أدوات')].map((x, i) => <Chip key={i} size={15} label={x} on={f === i} onPress={() => setF(i)} />)}</Strip>
    {f === 0 || f === 2 ? <Press label="20%" onPress={() => go('/deal')} style={{ flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 170 }}><Fill><S>{tr('Peak Nutrition, sample partner', 'بيك نيوترشن، شريك تجريبي')}</S><Num size={68}>{tr('20%', '٢٠٪')}</Num><T>{tr('off, after 4 sessions this month. You have 3.', 'خصم، بعد ٤ جلسات هالشهر. عندك ٣.')}</T></Fill><Cro k="gym" size={120} still /></Press> : null}
    {f < 2 ? <View><S>{tr('Split it with your gym', 'تقاسمها مع ناديك')}</S><Press label={tr('Split a tub', 'قسّم علبة')} onPress={() => go('/split')} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 104 }}><Tub w={62} level={0.75} /><Fill><T2>{tr('Whey Isolate, 2 kg', 'واي آيزوليت، ٢ كجم')}</T2><S>{tr('70 SAR a share, 1 share left', '٧٠ ريال للحصة، باقي حصة')}</S></Fill><Next /></Press><Chip icon="plus" label={tr('Start a group buy', 'ابدأ شراء جماعي')} onPress={() => go('/newsplit')} style={{ alignSelf: 'flex-start', marginTop: 4 }} /></View> : null}
    {f !== 1 ? <View><S>{tr('Partner deals', 'عروض الشركاء')}</S>{D.filter((q) => f < 3 || q[3] === f).map(([k, t, s]) => <Who key={t} k={k} size={78} h={96} t={t} sub={s} right={<Next />} onPress={() => go('/deal')} />)}</View> : null}
  </Screen>;
}
export function Deal() {
  const { tr } = useL(); const [o, setO] = useState(false);
  return <Screen footer={<Go k="gym" label={tr('Find a session to unlock', 'دوّر جلسة عشان تفتحه')} onPress={() => go('/sports')} />}>
    <View style={{ minHeight: 178 }}><Cro k="gym" size={176} style={{ position: 'absolute', end: -46, top: -14 }} /><View style={{ maxWidth: 200 }}><S>{tr('Peak Nutrition, sample partner', 'بيك نيوترشن، شريك تجريبي')}</S><Num size={86}>{tr('20%', '٢٠٪')}</Num><T size={20}>{tr('off everything', 'خصم على كل شي')}</T></View></View>
    <T size={17}>{tr('For cro members who show up. Train 4 times this month and the code opens.', 'لأعضاء كرو الملتزمين. تمرّن ٤ مرات هالشهر وينفتح الكود.')}</T>
    <Row gap={0} style={{ marginHorizontal: -6 }}>{(['padel', 'gym', 'running', 'padel'] as SportId[]).map((k, i) => <View key={i} style={{ flex: 1, alignItems: 'center', height: 84, justifyContent: 'center' }}>{i < 3 || o ? <Pop><Cro k={k} size={80} still /></Pop> : <Seat size={70} />}</View>)}</Row>
    <T2 size={16}>{o ? tr('This is how it looks at 4 of 4', 'كذا يصير لما توصل ٤ من ٤') : tr('3 of 4. Padel tonight has a spot.', '٣ من ٤. بادل الليلة فيه مكان.')}</T2>
    <Row between>{o ? <Pop><Num size={42} ltr>CRO20</Num></Pop> : <Row gap={8}><Num size={42} ltr>•••••</Num></Row>}<Chip label={o ? tr('Hide it', 'أخفِه') : tr('Locked, preview', 'مقفل، شوفه')} onPress={() => setO(!o)} /></Row>
    <S>{tr('Online and in 6 stores in Riyadh. Once a month, not with other offers.', 'أونلاين وفي ٦ فروع بالرياض. مرة بالشهر، وما ينجمع مع عروض ثانية.')}</S>
  </Screen>;
}
void back; void Icon;
