import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Seen } from '@/cro';
import { Animated, Share, StyleSheet, View } from 'react-native';
import Moving, { interpolate, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import Svg, { Path, Rect } from 'react-native-svg';
import { router } from 'expo-router';
import { type Person, Ahead, ahead, around, B, behind, inviteTo, CLUBS, dayInFull, dayName, daysPlayed, isWoman, dueFor, fits, joinedIt, MAIN, MORE, NAME, ONLY, openById, PEOPLE, PRODUCTS, FLAVOURS, hostAr, SHORT, SPORT, SportId, SOONEST, started, WEEK, WHEN, until, dayAt, yours } from '@/data';
import { Icon } from '@/icons';
import { PREVIEW, useApp, useL } from '@/store';
import { LIGHT, useTheme } from '@/theme';
import { aloud, Belt, Chip, Cro, Dot, Fact, Field, Fill, Foot, Go, go, Grid, H, Line, LineIcon, Logo, Next, Num, OneOf, Pick, Pop, Press, Pulse, Radio, Round, Row, S, Say, Screen, Seat, Seg, Sheet, Stepper, Strip, Swap, SwRow, T, T2, TextBtn, Tub, useAside, useCell, useLoop, useRoom, Wheel, Who, back } from '@/kit';
import { Bright, Brights, Door, Pane, Part, useBright } from '@/parts';
import { GameRow, hostOf, JustChip, maps, SportStrip, Tag, firm, useLeft } from './play';

const INK = '#0E0E11';
const L = (a: string, b: string): B => [a, b];
const SUGG: [SportId, B, B, B, string][] = [['tennis', L('Free tomorrow?', 'فاضي بكرة؟'), L('Tennis with Saud', 'تنس مع سعود'), L('5:00 at the DQ Club. He’s your level.', '٥:٠٠ في الحي الدبلوماسي، وهو بمستواك.'), 'tennis-0'], ['swim', L('Good after a hard week', 'زينة بعد أسبوع متعب'), L('An easy swim', 'سباحة خفيفة'), L('8:00 with Reem at Al Nakheel.', '٨:٠٠ مع ريم في النخيل.'), 'swim-0'], ['cycling', L('Cool at dawn', 'الفجر براد'), L('Ride round the park', 'لفة بالدراجة'), L('6:15 am. Free.', '٦:١٥ ص، مجاني.'), 'cycling-0']];

/* ================= Home: what is next for you, the best of what is on, what else there is, then every open game ================= */
export function Home() {
  const { tr, b, n, of } = useL(); const { joined, hosted, due, sports, setDraft, me, just, set, crew, chats, blocked, clubs } = useApp(), own = just && !!me; const soon = ahead(joined, hosted, due), done = behind(joined, [], due)[0], one = sports.length === 1 && MAIN.includes(sports[0]) ? sports[0] : null, some = !one && sports.length > 0 && sports.length < MAIN.length + MORE.length;
  const [whole, setWhole] = useState<string[]>([]), [pick, setPick] = useState<SportId | 'mine' | 'all'>('mine'), now = pick === 'mine' && !some ? one ?? 'all' : pick; /* it opens on the sports you chose */
  const open = SOONEST.filter((x) => dueFor(x) > Date.now() && fits(x.who, me) && (!own || x.who !== 'all') && (!joined.includes(x.id) || joinedIt(x, joined, due))), list = open.filter((x) => now === 'all' || (now === 'mine' ? sports.includes(x.sport) : x.sport === now)), more = own && now !== 'all' && SOONEST.some((x) => dueFor(x) > Date.now() && x.who === yours(me)), mine = (k: SportId) => sports.includes(k), tile = { size: 76, ts: 14, style: { width: 80 } };
  const comma = tr(', ', '، '), left = useLeft(), free = open.filter((x) => !joined.includes(x.id)), game = free.find((x) => mine(x.sport)) ?? free[0], day = game && dayName(dueFor(game)); /* the first one you can still join, from your sports if there is one */
  const near = around(me, (id) => crew.includes(id) || !!chats[id]?.length).filter((p) => !blocked.includes(p.id) && (!own || isWoman(p.id) === (me === 'woman'))), plays = (p: Person) => p.play.some(([k]) => mine(k)), who = near.find((p) => mine(p.k)) ?? near.find(plays) ?? near[0], others = CLUBS.filter((q) => !clubs.includes(q.id)), club = others.find((q) => mine(q.k)) ?? others[0], host = game && hostOf(game), count = (v: number) => (v > 2 ? `${n(v)} ` : v === 1 ? tr('1 ', '') : v === 2 ? tr('2 ', '') : '') + of(v, ['game', 'games'], ['لعبة وحدة', 'لعبتين', 'ألعاب', 'لعبة']);
  return (
    <Screen tab noBack gap={24} left={<Logo w={80} />} right={<Row gap={12}><T size={15}>{tr('Riyadh', 'الرياض')}</T><View><Round icon="bell" label={tr('Notifications', 'التنبيهات')} onPress={() => go('/alerts')} /><Pulse to={1.25} style={{ position: 'absolute', top: 9, end: 10, width: 10, height: 10, borderRadius: 5, backgroundColor: '#FF5E45' }} /></View></Row>}>
      {done ? <Who k={MAIN.includes(done.k) ? done.k : 'padel'} face={!MAIN.includes(done.k)} size={84} t={tr(`How was your ${SPORT[done.k][0].toLowerCase()} session?`, `كيف كانت جلسة ${SPORT[done.k][1]}؟`)} sub={tr('Rate it, and it counts for you', 'قيّمها عشان تنحسب لك')} right={<Next />} onPress={() => go('/session', { id: done.id })} /> : null}
      {soon[0] ? <Soon x={soon[0]} all={soon.length} /> : null}
      <View style={{ gap: 14 }}>
        <View><H size={34}>{soon[0] ? tr('What else is on?', 'وش فيه غيرها؟') : day ? tr(`Playing ${/^To/.test(day[0]) ? day[0].toLowerCase() : day[0].replace(/ \d+$/, '')}?`, `تلعب ${day[1].replace(/ [٠-٩]+$/, '')}؟`) : tr('Feel like playing?', 'ودّك تلعب؟')}</H><T sub>{tr('Find sport, people and clubs near you.', 'هنا تلقى رياضة وناس ونوادي قريبة منك.')}</T>{PREVIEW ? <S style={{ marginTop: 2 }}>{tr('Preview: everything here is an example.', 'نسخة تجريبية: كل اللي هنا أمثلة.')}</S> : null}</View>
        <Brights>
          {game ? <Bright k={host ? host.k : game.sport} light={game.sport} face={!!host} about={`${b(day!)}${comma}${left(game.size - game.filled)}`} t={`${b(SPORT[game.sport])}${comma}${b(game.time).replace(' ', '\u00a0')}`} sub={[game.who === 'all' ? '' : b(ONLY[game.who]), firm(b(game.where))].filter(Boolean).join(comma)} act={tr('Join', 'انضم')} onPress={() => go('/session', { id: game.id })} /> : null}
          {who ? <Bright k={who.k} face about={tr('Someone near you', 'ناس قريبين منك')} t={tr(`${who.name[0]} plays near you`, `${who.name[1]} ${isWoman(who.id) ? 'تلعب' : 'يلعب'} قريب منك`)} sub={`${who.play.map(([k]) => b(SPORT[k])).join(comma)}${comma}${n(who.km)}\u00a0${tr('km', 'كم')}`} act={tr('See profile', 'شف الملف')} onPress={() => go('/buddy', { id: who.id })} /> : null}
          {club ? <Bright k={club.k} about={tr('A club', 'نادي')} t={b(club.n)} sub={tr(`${club.m} members, and you can join`, `${n(club.m)} عضو، وتقدر تنضم لهم`)} act={tr('See the club', 'شف النادي')} onPress={() => go('/club', { id: club.id })} /> : null}
          <Bright k="add" about={tr('Your own', 'على كيفك')} t={tr('Make your own session', 'سوّ جلستك أنت')} sub={tr('Pick a time, invite friends', 'اختر وقتك وادعُ أصحابك')} act={tr('Make a session', 'سوّ جلسة')} onPress={() => go('/create')} />
        </Brights>
      </View>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Door icon="ppl" k="padel" t={tr('People', 'ناس')} sub={tr('Near you', 'قريبين منك')} onPress={() => router.navigate('/find' as any)} />
        <Door icon="flag" k="running" t={tr('Clubs', 'نوادي')} sub={tr('Play with them', 'تلعب معهم')} onPress={() => go('/clubs')} />
        <Door icon="feed" k="gym" t={tr('Feed', 'المجتمع')} sub={tr('What’s new', 'أخبار الناس')} onPress={() => router.navigate('/feed' as any)} />
        <Door icon="tag" k="basketball" t={tr('Perks', 'عروض')} sub={tr('Money off', 'خصومات لك')} onPress={() => go('/perks')} />
      </View>
      <Part t={tr('Games near you', 'ألعاب قريبة منك')} sub={tr('Pick one, see who’s in, and join them.', 'اختر لعبة، شف مين فيها، وانضم لهم.')}><View style={{ gap: 12 }}><Strip gap={2}>
        {some ? <Pick k="mine" pack={sports.filter((k) => MAIN.includes(k)).concat(sports.some((k) => MAIN.includes(k)) ? [] : ['gym'])} {...tile} on={now === 'mine'} label={tr('My sports', 'رياضاتي')} onPress={() => setPick('mine')} /> : null}
        <Pick k="all" pack={['football', 'running', 'padel', 'swim']} {...tile} on={now === 'all'} label={tr('All', 'الكل')} onPress={() => setPick('all')} />
        {[...MAIN.filter(mine), ...MAIN.filter((k) => !mine(k))].map((k) => <Pick key={k} k={k} {...tile} on={now === k} label={b(SHORT[k] ?? SPORT[k])} onPress={() => setPick(k)} />)}
        {MORE.map((k) => <Chip key={k} size={15} on={now === k} label={b(SHORT[k] ?? SPORT[k])} onPress={() => setPick(k)} style={{ marginStart: 6 }} />)}
      </Strip><Row><JustChip /></Row></View>
      <Pop k={now} from="up" style={{ gap: 14 }}>{list.length ? null : <View style={{ gap: 12 }}><T sub>{own ? tr(`No sessions for ${me === 'woman' ? 'women' : 'men'} only here right now.`, `ما فيه هنا جلسات ${ONLY[yours(me)][1]} الحين.`) : tr('Nothing here right now.', 'ما فيه شي هنا الحين.')}</T>{own ? <Row>{more ? <Say label={tr('See other sports', 'شفها في الرياضات الثانية')} onPress={() => setPick('all')} /> : <Say label={tr('Show every session', 'ورّني كل الجلسات')} onPress={() => { set({ just: false }); setDraft({ who: undefined }); }} />}</Row> : null}</View>}{list.length && list[0].day ? <T sub>{now === 'all' || now === 'mine' ? own ? tr(`Nothing for ${me === 'woman' ? 'women' : 'men'} only tonight. These come next.`, `الليلة ما فيه شي ${ONLY[yours(me)][1]}. هذي الجاية.`) : tr('Nothing left for tonight. These come next.', 'ما بقى شي لليلة. هذي الجاية.') : tr(`No ${SPORT[now][0].toLowerCase()} ${own ? `for ${me === 'woman' ? 'women' : 'men'} only` : 'left'} tonight. The next one: ${WHEN[list[0].day][0].replace(/^To/, 'to')}.`, `الليلة ما فيه ${SPORT[now][1]}${own ? ` ${ONLY[yours(me)][1]}` : ''}. أقرب جلسة: ${WHEN[list[0].day][1]}.`)}</T> : null}{WHEN.map((day, i) => { const those = list.filter((x) => x.day === i); const rest = those.length > 5 && !whole.includes(now + i) ? those.length - 4 : 0; return those.length ? <Pane key={i}><Row between style={{ minHeight: 34 }}><View accessibilityRole="header"><T2 size={20}>{i === 1 ? b(dayInFull(dueFor(those[0]))) : b(day)}</T2></View><S>{count(those.length)}</S></Row>{(rest ? those.slice(0, 4) : those).map((x) => <GameRow key={x.id} x={x} pane />)}{rest ? <TextBtn label={tr(`${rest} more games`, `كمان ${count(rest)}`)} onPress={() => setWhole((w) => [...w, now + i])} /> : null}</Pane> : null; })}</Pop></Part>
      <View style={{ gap: 14 }}><View><T2 size={25}>{tr('Nothing that suits you?', 'ما لقيت اللي يناسبك؟')}</T2><T sub>{tr('That’s every game near you for now. Make your own and invite your friends.', 'هذا كل الموجود قريب منك الحين. سوّ جلستك، وادعُ أصحابك.')}</T></View><Row><Say solid label={tr('Make a session', 'سوّ جلسة')} onPress={() => { setDraft({ ...(now !== 'all' && now !== 'mine' ? { sport: now } : null), ...(own ? { who: yours(me) } : null) }); go('/create'); }} /></Row></View>
    </Screen>
  );
}
/** The next thing you are going to: what, when, where, and the way there. */
function Soon({ x, all }: { x: Ahead; all: number }) {
  const she = useApp((s) => s.me) === 'woman';
  const { tr, b, n } = useL(); const { c } = useTheme(); const comma = tr(', ', '، '), open = () => go('/session', { id: x.id }), size = Math.min(112, useRoom() * 0.3);
  return (
    <View style={{ borderRadius: 40, backgroundColor: c.card, padding: 20, gap: 14 }}>
      <Press label={`${tr('Your next one', 'موعدك الجاي')}${comma}${b(SPORT[x.k])}${comma}${b(x.when)} ${b(x.time)}`} onPress={open} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Fill gap={1}><S>{x.own ? tr('Your next one, you’re the host', `موعدك الجاي، وأنت ${hostAr(she)}`) : tr('Your next one', 'موعدك الجاي')}</S><T2 size={24}>{`${b(SPORT[x.k])}${comma}${b(x.when)}`}</T2><Num size={40}>{b(x.time)}</Num><T>{b(x.at.name)}</T><Tag who={x.who} on />{x.at.meet ? <S>{`${tr('We meet at: ', 'التجمّع: ')}${b(x.at.meet)}`}</S> : null}</Fill>
        <Cro k={MAIN.includes(x.k) ? x.k : 'padel'} face={!MAIN.includes(x.k)} size={size} style={{ marginEnd: -10 }} />
      </Press>
      <Row gap={10}><Say solid label={tr('Details', 'التفاصيل')} onPress={open} /><Say label={tr('Directions', 'الاتجاهات')} onPress={() => maps(x.at)} /></Row>
      {all > 1 ? <TextBtn label={`${tr('All my sessions', 'كل جلساتي')} (${n(all)})`} onPress={() => go('/mysessions')} style={{ alignSelf: 'flex-start', marginVertical: -8, paddingHorizontal: 0 }} /> : null}
    </View>
  );
}
/** Noura's match, as a highlight. Only this card redraws when the score moves. */
export function Live() {
  const { tr, b, n } = useL(); const seen = useContext(Seen); const [score, setScore] = useState<[number, number, number]>([4, 3, -1]), [cheer, setCheer] = useState(false), size = Math.min(76, (useBright() - 32) * 0.3);
  useEffect(() => { if (!seen) return; const i = setInterval(() => setScore(([x, y]) => (x >= 6 || y >= 6 ? [4, 3, -1] : Math.random() < 0.55 ? [x + 1, y, 0] : [x, y + 1, 1])), 5000); return () => clearInterval(i); }, [seen]);
  useEffect(() => { if (!cheer) return; const t = setTimeout(() => setCheer(false), 2600); return () => clearTimeout(t); }, [cheer]);
  const one = (k: string, name: B, up: boolean) => <View style={{ alignItems: 'center' }}><Cro k={k} face mood={up ? 'happy' : 'auto'} size={size} still /><T2 size={14} color={INK} align="center">{b(name)}</T2></View>, of = (v: number) => <Pop k={v}><Num size={54} align="center" color={INK}>{n(v)}</Num></Pop>;
  return <Bright k="tennis" now about={tr('Live, tennis at Hittin', 'مباشر، تنس في حطين')}>
    <Row between gap={0} style={{ marginHorizontal: -4 }}>{one('running', NAME.noura, cheer || score[2] === 0)}{of(score[0])}{of(score[1])}{one('football', NAME.faisal, score[2] === 1)}</Row>
    <Press label={cheer ? tr('She heard you', 'سمعتك') : tr('Cheer for Noura', 'شجّع نورة')} onPress={() => setCheer(true)} slop={{ top: 4, bottom: 4 }} style={{ alignSelf: 'flex-start', minHeight: 40, borderRadius: 20, paddingHorizontal: 18, justifyContent: 'center', backgroundColor: INK }}><T2 size={15} color="#FFFFFF" lines={1}>{cheer ? tr('She heard you', 'سمعتك') : tr('Cheer for Noura', 'شجّع نورة')}</T2></Press>
  </Bright>;
}
/** The ad space. "Rawa water" is a made-up sample advertiser. */
export function Ad() {
  const { tr } = useL(); const { dark } = useTheme(); const room = useRoom(); const [on, setOn] = useState(true), [got, setGot] = useState(false); const bg = dark ? '#1B2430' : '#DDF0FF', ink = dark ? '#FFFFFF' : '#0E0E11', sub = dark ? '#AEBBCB' : '#46586A';
  if (!on) return <Row between><S>{tr('Hidden. You’ll see fewer like it.', 'أخفيناه، وبتشوف أقل منه.')}</S><TextBtn size={15} label={tr('Undo', 'تراجع')} onPress={() => setOn(true)} /></Row>;
  return <View style={{ borderRadius: 40, backgroundColor: bg, padding: 22, minHeight: 256, overflow: 'hidden' }}><View style={{ position: 'absolute', end: 12, bottom: -40 }}><Bottle w={Math.min(136, room * 0.4)} full={got} line={dark ? '#F2F2F4' : '#0E0E11'} glass={dark ? '#263445' : '#F4FAFF'} card={bg} /></View><Row between style={{ marginTop: -8 }}><T size={15} color={sub}>{PREVIEW ? tr('Example ad, Rawa water', 'إعلان تجريبي، مياه روا') : tr('Ad, by Rawa water', 'إعلان من مياه روا')}</T><Press label={tr('Hide', 'أخفِه')} onPress={() => setOn(false)} style={{ minHeight: 46, justifyContent: 'center' }}><T size={15} color={sub}>{tr('Hide', 'أخفِه')}</T></Press></Row><View style={{ maxWidth: Math.min(196, room * 0.55), gap: 6, marginTop: 6 }}><T2 size={29} color={ink}>{got ? (PREVIEW ? tr('Just an example', 'هذا مثال بس') : tr('Show 2408', 'ورّهم ٢٤٠٨')) : tr('Cold water at court 3', 'موية باردة عند ملعب ٣')}</T2><T color={sub}>{got ? (PREVIEW ? tr('No bottle is waiting yet.', 'ما فيه قارورة تنتظرك للحين.') : tr('At the Al Malqa desk, before midnight.', 'عند استقبال الملقا، قبل ١٢.')) : tr('First bottle is on us tonight.', 'أول قارورة علينا الليلة.')}</T></View><Press label={tr('Get my bottle', 'أبي قارورتي')} onPress={() => setGot(!got)} style={{ alignSelf: 'flex-start', marginTop: 16, minHeight: 46, paddingHorizontal: 22, borderRadius: 23, backgroundColor: ink, justifyContent: 'center' }}><T2 size={16} color={bg}>{got ? tr('Got it', 'تمام') : tr('Get my bottle', 'أبي قارورتي')}</T2></Press></View>;
}
function Bottle({ w, full, line, glass, card }: { w: number; full: boolean; line: string; glass: string; card: string }) {
  const sway = useLoop(1700, 0, true), run = useLoop(2100), run2 = useLoop(1500), D = 'M42 40h36v18c0 10 20 16 20 40v104a18 18 0 0 1-18 18H40a18 18 0 0 1-18-18V98c0-24 20-30 20-40z'; const lvl = useRef(new Animated.Value(full ? 62 : 112)).current, z = w / 120;
  useEffect(() => { Animated.spring(lvl, { toValue: full ? 62 : 112, damping: 9, stiffness: 60, useNativeDriver: true }).start(); }, [full]);
  const water = (a: Animated.Value, amp: number, color: string, o: number, back: boolean) => <Animated.View style={{ position: 'absolute', left: -80 * z, top: 0, transform: [{ translateX: a.interpolate({ inputRange: [0, 1], outputRange: back ? [80 * z, 0] : [0, 80 * z] }) }] }}><Svg width={280 * z} height={200 * z} viewBox="0 0 280 200"><Path d={`M0 ${amp}q20 ${-amp} 40 0t40 0 40 0 40 0 40 0 40 0 40 0v200H0z`} fill={color} fillOpacity={o} /></Svg></Animated.View>;
  return <Animated.View style={{ width: w, height: 230 * z, direction: 'ltr', transformOrigin: '50% 96%', transform: [{ rotate: sway.interpolate({ inputRange: [0, 1], outputRange: ['-6deg', '5deg'] }) }] }}>
    <View style={{ position: 'absolute', left: 21 * z, top: 39 * z, width: 78 * z, height: 181 * z, overflow: 'hidden', backgroundColor: glass }}><Animated.View style={{ position: 'absolute', left: -21 * z, top: -39 * z, transform: [{ translateY: Animated.multiply(lvl, z) as any }] }}>{water(run, 9, '#45B6FF', 1, false)}{water(run2, 7, '#3D6BFF', 0.45, true)}</Animated.View></View>
    <Svg width={w} height={230 * z} viewBox="0 0 120 230" style={{ position: 'absolute' }}><Path fillRule="evenodd" d={`M18 36H102V224H18z${D}`} fill={card} /><Path d={D} fill="none" stroke={line} strokeWidth={5} strokeLinejoin="round" /><Rect x={38} y={14} width={44} height={22} rx={8} fill={line} /></Svg></Animated.View>;
}
/** The club's shared distance. The runner goes along the road, the road fills in behind, and the count turns with every step. What is written changes when the runner is there. */
function Run() {
  const { tr, n, rtl } = useL(); const { c } = useTheme(); const sc = useRoom() / 342; const [km, setKm] = useState(14), [goal, setGoal] = useState(14), aim = useRef(14), leg = useRef({ t: 0, far: 0, time: 1, s: 0 }); const at = useSharedValue(14), turn = useSharedValue(1);
  const road = useMemo(() => { let s = ''; for (let i = 0; i <= 48; i++) { const x = 8 + (326 * i) / 48; s += `${i ? 'L' : 'M'}${(rtl ? 342 - x : x).toFixed(1)} ${hill(x).toFixed(1)}`; } return s; }, [rtl]);
  const say = (v: number) => (v >= 20 ? tr('Coffee is on the slowest one.', 'القهوة على آخر واحد.') : tr(`${20 - v} more before Sunday, between six of you.`, `${n(20 - v)} كم قبل الأحد، بينكم أنتم الستة.`));
  const there = (to: number) => { setKm(to); if (to === aim.current) aloud(`${n(to)} ${tr('km', 'كم')}. ${say(to)}`); };
  const walk = (to: number) => {
    const was = aim.current, back = to < was; if (to === was) return; aim.current = to; setGoal(to);
    /* still on the way: go on from the same speed */
    const far = to - at.get(), time = Math.max(500, Math.abs(far) * (back ? 270 : 540)), l = leg.current, u = Math.min(1, (Date.now() - l.t) / l.time), speed = (l.far / l.time) * (l.s * (3 * u * u - 4 * u + 1) + 6 * u - 6 * u * u), s = Math.min(3, Math.max(0, (speed * time) / (far || 1)));
    leg.current = { t: Date.now(), far, time, s }; turn.set(withTiming(back ? -1 : 1, { duration: 180 }));
    at.set(withTiming(to, { duration: time, easing: (x: number) => { 'worklet'; return s * x * (x - 1) * (x - 1) + x * x * (3 - 2 * x); } }, (done) => { if (done) { turn.set(withTiming(1, { duration: 220 })); scheduleOnRN(there, to); } }));
  };
  const from = rtl ? 'right' : 'left', head = (v: number) => { 'worklet'; return 8 + (326 * v) / 20; };
  const done = useAnimatedStyle(() => ({ width: head(at.get()) * sc }));
  const tip = useAnimatedStyle(() => { const x = head(at.get()); return { transform: [{ translateX: ((rtl ? 342 - x : x) - 5) * sc }, { translateY: (hill(x) - 5) * sc }] }; });
  const runner = useAnimatedStyle(() => {
    const x = head(at.get()) - interpolate(at.get(), [14, 20], [0, 33]), lean = Math.atan(-0.698 * Math.cos((x / 342) * Math.PI * 2)) * 0.3; /* near the end the runner stays a little behind, to keep off the screen's edge */
    return { transform: [{ translateX: ((rtl ? 342 - x : x) - 45) * sc }, { translateY: (hill(x) - 86) * sc }, { rotate: `${rtl ? -lean : lean}rad` }, { scaleX: (rtl ? -1 : 1) * turn.get() }] };
  });
  const over = km >= 20, made = tr('Wadi Runners made it', 'عدّائين الوادي خلّصوها'), near = tr('Wadi Runners are close', 'عدّائين الوادي قرّبوا');
  return <View><Row between style={{ alignItems: 'flex-start' }}><Fill><View {...GHOST}><T2 size={26}>{made.length > near.length ? made : near}</T2></View><Swap id={over} style={{ position: 'absolute', top: 0, start: 0, end: 0 }}><T2 size={26}>{over ? made : near}</T2></Swap></Fill><View accessible accessibilityLabel={`${n(goal)} ${tr('km', 'كم')}`} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}><Wheel v={goal} at={at} min={14} max={20} size={38} wide={44} /><Num size={38} cap={1.5}>{tr('km', 'كم')}</Num></View></Row>
    <View style={{ height: 160 * sc, width: 342 * sc, direction: 'ltr' }}>
      <Svg width={342 * sc} height={160 * sc} viewBox="0 0 342 160"><Path d={road} stroke={c.trk} strokeWidth={10} strokeLinecap="round" fill="none" /></Svg>
      <Moving.View style={[{ position: 'absolute', [from]: 0, top: 0, height: 160 * sc, overflow: 'hidden' }, done]}><Svg width={342 * sc} height={160 * sc} viewBox="0 0 342 160" style={{ position: 'absolute', [from]: 0, top: 0 }}><Path d={road} stroke="#FF5E45" strokeWidth={10} strokeLinecap="round" fill="none" /></Svg></Moving.View>
      <Moving.View style={[{ position: 'absolute', left: 0, top: 0, width: 10 * sc, height: 10 * sc, borderRadius: 5 * sc, backgroundColor: '#FF5E45' }, tip]} />
      <Moving.View style={[{ position: 'absolute', left: 0, top: 0, transformOrigin: '50% 95%' }, runner]}><Cro k="running" size={90 * sc} still playKey={goal} /></Moving.View>
    </View>
    <Row between gap={14} style={{ minHeight: 54 }}><Fill><View {...GHOST}><T>{say(14)}</T></View><Swap mid id={km} wait={km === 17 ? 0 : 130} style={StyleSheet.absoluteFill}><T sub>{say(km)}</T></Swap></Fill><Say solid label={over ? tr('Start over', 'من جديد') : tr('Add 3 km', 'زِد ٣ كم')} onPress={() => walk(over ? 14 : Math.min(20, aim.current + 3))} /></Row></View>;
}
/* takes up room, unseen and unread */
const GHOST = { pointerEvents: 'none', 'aria-hidden': true, accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants', style: { opacity: 0 } } as const;
/* how high the road is */
const hill = (x: number) => { 'worklet'; return 104 - 38 * Math.sin((x / 342) * Math.PI * 2); };
/** One idea at a time. The next one takes its place line by line, and the buttons stay where they are. */
export function Idea() {
  const { tr, b, rtl } = useL(); const { joined, due } = useApp(), seen = useContext(Seen); const [g, setG] = useState(0), [there, setThere] = useState(0), [wait, setWait] = useState(0), [rows, setRows] = useState<number[]>([]), at = useRef(0), part = useRef<Record<string, number>>({}); const sg = SUGG[g], id = sg[4], mine = joinedIt(openById(id)!, joined, due), { size, end, maxWidth } = useAside(210, 166);
  useEffect(() => { const t = setTimeout(() => setThere(g), 420); return () => clearTimeout(t); }, [g]); /* the new one shows its move once it has arrived */
  const lines = (s: (typeof SUGG)[number]) => [<T sub>{b(s[1])}</T>, <H size={31}>{b(s[2])}</H>, <T>{b(s[3])}</T>];
  const other = () => {
    const was = at.current, free = [1, 2, 3].map((x) => (was + x) % SUGG.length).find((x) => !started(SUGG[x][4])) ?? was, to = (at.current = free); setG(to); aloud(SUGG[to].slice(1, 4).map((x) => b(x as B)).join('، '));
    setWait([0, 1, 2].every((i) => part.current[`${was}${i}`] === part.current[`${to}${i}`]) ? 0 : 130); /* lines of another height would cross each other */
  };
  return <>
    <View pointerEvents="none" style={{ position: 'absolute', end: end - size * 0.2, top: 4, width: size * 1.4, height: size * 1.16, overflow: 'hidden' }}>{SUGG.map((s, i) => <Belt key={s[4]} on={i === g} far={size * 1.16} style={{ position: 'absolute', top: 0, start: size * 0.2 }}><Seen.Provider value={seen && i === g}><Cro k={s[0]} still playKey={i === there} size={size} /></Seen.Provider></Belt>)}</View>
    <View style={{ maxWidth, minHeight: Math.max(0, ...rows) }}><Swap id={g} gap={4} wait={wait}>{lines(sg).map((x, i) => <View key={i}>{x}</View>)}</Swap>
      {/* room for the longest one */}
      {useMemo(() => SUGG.map((s, i) => <View key={i} {...GHOST} onLayout={(e) => { const h = e.nativeEvent.layout.height; setRows((r) => SUGG.map((_, q) => (q === i ? h : r[q] ?? 0))); }} style={{ position: 'absolute', start: 0, end: 0, top: 0, gap: 4, opacity: 0 }}>{lines(s).map((x, q) => <View key={q} onLayout={(e) => { part.current[`${i}${q}`] = Math.round(e.nativeEvent.layout.height); }}>{x}</View>)}</View>), [rtl])}
    </View>
    <Row gap={12} style={{ marginTop: 16 }}><Say solid label={mine ? tr('You’re in', 'أنت معهم') : tr('I’m in', 'أنا جاي')} onPress={() => go('/session', { id })} /><Say label={tr('Something else', 'غيره')} onPress={other} /></Row>
  </>;
}

/* ================= the + menu ================= */
export function Action() {
  const { tr } = useL(); const to = (p: string) => { router.back(); setTimeout(() => go(p), 80); };
  const Q: [string, SportId, boolean, string, string][] = [['/create', 'football', false, tr('Make a session', 'سوّ جلسة'), tr('Pick the time and place, then invite friends', 'اختر الوقت والمكان، وادعُ أصحابك')], ['/newpost', 'cycling', true, tr('Write a post', 'اكتب منشور'), tr('You choose who sees it', 'وتختار مين يشوفه')]];
  return <Sheet><H size={26}>{tr('What do you want to do?', 'وش تبي تسوي؟')}</H>{Q.map(([p, k, f, t, s], i) => <Pop key={p} from="up" delay={40 + i * 45}><Who k={k} face={f} mood={f ? 'happy' : 'auto'} size={88} h={98} ts={20} t={t} sub={s} right={<Next />} onPress={() => to(p)} /></Pop>)}<Row style={{ marginTop: 10 }}><Chip icon="scan" size={15} label={tr('Add a friend', 'أضف صديق')} onPress={() => to('/qr?scan=1')} style={{ flex: 1, paddingHorizontal: 8 }} /><Chip icon="ppl" size={15} label={tr('Start a club', 'أنشئ نادي')} onPress={() => to('/newclub')} style={{ flex: 1, paddingHorizontal: 8 }} /></Row></Sheet>;
}

/* ================= Streak, notifications, crew ================= */
export function Streak() {
  const { tr, b, n, of } = useL(); const { c } = useTheme(); const { past } = useApp(), streak = daysPlayed(past); const [i, setI] = useState(7);
  const now = new Date(), today = now.getDay(), sunday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - today).getTime(), DAY = 864e5, sport = (id: string) => openById(id)?.sport ?? 'padel', month = past.filter((x) => { const d = new Date(x.at); return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear(); }).length;
  const weeks = [7, 6, 5, 4, 3, 2, 1, 0].map((w) => past.filter((x) => x.at >= sunday - w * 7 * DAY && x.at < sunday - (w - 1) * 7 * DAY).length), top = Math.max(4, ...weeks);
  const most = [...past].sort((x, y) => past.filter((z) => sport(z.id) === sport(y.id)).length - past.filter((z) => sport(z.id) === sport(x.id)).length)[0];
  return <Screen title={tr('Days I played', 'أيام لعبي')} gap={26} footer={<Go k="gym" label={tr('Find a game', 'دوّر لعبة')} onPress={() => router.dismissTo('/home' as any)} />}>
    {streak ? <Row gap={8}><Cro k="gym" size={142} style={{ marginStart: -14 }} /><Row gap={8} style={{ alignItems: 'baseline', flexShrink: 1 }}><Num size={92} style={{ top: 0 }}>{n(streak)}</Num><T2 size={20}>{of(streak, ['day', 'days'], ['يوم', 'يومين', 'أيام', 'يوم'])}</T2></Row></Row>
      : <View><Cro k="gym" size={142} style={{ marginStart: -14 }} /><H>{tr('It starts with your first game', 'تبدأ من أول لعبة')}</H><T sub>{tr('Play, rate it, and your days add up here.', 'العب، قيّم الجلسة، وتنحسب أيامك هنا.')}</T></View>}
    <View style={{ gap: 8 }}><T2>{tr('This week', 'هالأسبوع')}</T2><Row gap={0} style={{ marginHorizontal: -6, alignItems: 'flex-end' }}>{WEEK.map((d, j) => { const did = past.find((x) => x.at >= sunday + j * DAY && x.at < sunday + (j + 1) * DAY), k = did ? sport(did.id) : ''; return <View key={j} style={{ flex: 1, alignItems: 'center', gap: 4 }}><View style={{ height: 50, justifyContent: 'flex-end', alignItems: 'center' }}>{did ? <Cro k={MAIN.includes(k as SportId) ? k : 'padel'} face={!MAIN.includes(k as SportId)} size={46} still /> : <Dot c={c.dot} s={8} />}</View><T2 size={14} align="center" color={j === today ? c.ink : c.sub}>{b(d)}</T2></View>; })}</Row></View>
    {past.length ? <><View style={{ gap: 10 }}><T2>{tr('Sessions per week', 'الجلسات بالأسبوع')}</T2><Row gap={9} style={{ height: 160, alignItems: 'flex-end' }}>{weeks.map((v, j) => <Press key={j} label={`${j + 1}: ${v}`} on={i === j} onPress={() => setI(j)} style={{ flex: 1, alignItems: 'center', gap: 4, justifyContent: 'flex-end' }}>{i === j ? <T2 size={14} align="center">{n(v)}</T2> : null}<View style={{ width: '100%', height: Math.max(8, (v / top) * 104), borderRadius: 14, backgroundColor: i === j ? LIGHT.gym[0] : c.trk }} /><T2 size={14} align="center" color={i === j ? c.ink : c.sub}>{`${tr('W', 'أ')}${n(j + 1)}`}</T2></Press>)}</Row></View>
      <Row gap={6} style={{ alignItems: 'flex-start' }}><Fact v={n(month)} t={of(month, ['session this month', 'sessions this month'], ['جلسة هالشهر', 'جلسات هالشهر', 'جلسات هالشهر', 'جلسة هالشهر'])} /><Fact v={b(SHORT[sport(most.id)] ?? SPORT[sport(most.id)])} t={tr('top sport', 'أكثر رياضة')} size={28} /></Row></> : null}
  </Screen>;
}
export function Alerts() {
  const { tr } = useL(); const [later, setLater] = useState(false); const { joined, past, splitClaimed, me } = useApp(), inv = inviteTo(me), late = started(inv.id), by = PEOPLE.find((p) => p.id === (me === 'woman' ? 'reem' : 'saud'))!; /* an example, so a woman gets hers from a woman */
  return <Screen title={tr('Notifications', 'التنبيهات')} gap={6}>{PREVIEW ? <S style={{ marginBottom: 8 }}>{tr('Preview: these are examples.', 'نسخة تجريبية: هذي أمثلة.')}</S> : null}<S>{tr('Today', 'اليوم')}</S>
    <Row gap={10} style={{ minHeight: 150 }}><Press label={tr(...by.name)} onPress={() => go('/buddy', { id: by.id })}><Cro k={by.k} face mood={later ? 'thinking' : 'listening'} size={118} still style={{ marginStart: -12 }} /></Press><Fill><T2 size={19}>{tr(`${by.name[0]} sent you a session invite`, me === 'woman' ? `${by.name[1]} أرسلت لك دعوة جلسة` : `${by.name[1]} أرسل لك دعوة جلسة`)}</T2><S>{late ? tr('It has already started.', 'بدأت خلاص.') : later ? tr('Saved for later in your chat.', 'محفوظة لك في المحادثة.') : tr(...inv.what)}</S>{later || late ? null : <Row gap={12} style={{ marginTop: 10 }}><Chip on label={tr('Accept', 'موافق')} onPress={() => go('/booked', { id: inv.id })} /><TextBtn sub label={tr('Later', 'بعدين')} onPress={() => setLater(true)} /></Row>}</Fill></Row>
    {joined.includes('padel-0') ? <Who h={94} ts={16} k="basketball" face size={76} t={tr('Mishal joined your padel session.', 'مشعل انضم لجلسة البادل.')} sub={tr('7:40 pm', '٧:٤٠ م')} onPress={() => go('/session', { id: 'padel-0' })} /> : null}{splitClaimed ? <Who h={94} ts={16} k="gym" size={76} t={tr('Reem’s protein tub: 3 of 4 shares taken', 'علبة بروتين ريم: ٣ من ٤ حصص محجوزة')} sub={tr('6:12 pm', '٦:١٢ م')} onPress={() => go('/split')} /> : null}
    {past.length ? <><S style={{ marginTop: 14 }}>{tr('Yesterday', 'أمس')}</S><Who h={94} ts={16} k="gym" face size={76} t={tr('Reem gave you “On time” and “Good spotter”', me === 'woman' ? 'ريم قيّمتك «ملتزمة بالوقت» و«تساعد بالتمرين»' : 'ريم قيّمتك «ملتزم بالوقت» و«يساعد بالتمرين»')} onPress={() => go('/buddy', { id: 'reem' })} /></> : null}
  </Screen>;
}
export function Crew() {
  const { tr, b } = useL(); const crew = useApp((s) => s.crew); const [q, setQ] = useState(''); const list = PEOPLE.filter((p) => crew.includes(p.id) && (!q || p.name.some((x) => x.toLowerCase().includes(q.toLowerCase()))));
  return <Screen title={tr('My crew', 'شلّتي')} right={<Round icon="plus" label={tr('Invite', 'دعوة')} onPress={() => go('/qr')} />} gap={6} footer={<Go label={tr('Invite to cro', 'ادعُ أحد لكرو')} onPress={() => go('/qr')} />}>
    {crew.length ? <Field value={q} onChangeText={setQ} placeholder={tr('Search your crew', 'دوّر في شلّتك')} accessibilityLabel={tr('Search your crew', 'دوّر في شلّتك')} /> : null}
    {list.map((p) => <Row key={p.id} style={{ minHeight: 90 }}><Press label={b(p.name)} onPress={() => go('/buddy', { id: p.id })} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 }}><Cro k={p.k} face size={80} still style={{ marginStart: -8 }} /><Fill><Row gap={7}><T2>{b(p.name)}</T2>{p.online ? <Dot /> : null}</Row><S>{b(p.does)}</S></Fill></Press><Round icon="chat" label={tr(`Message ${p.name[0]}`, `راسل ${p.name[1]}`)} onPress={() => go('/chat', { who: p.id })} /></Row>)}
    {list.length ? null : crew.length ? <T sub align="center" style={{ marginTop: 40 }}>{tr('No one by that name', 'ما فيه أحد بهالاسم')}</T> : <View style={{ alignItems: 'center', paddingTop: 24, gap: 4 }}><Cro k="padel" face mood="listening" size={150} /><T2 size={19} align="center">{tr('No one here yet', 'شلّتك فاضية للحين')}</T2><T sub align="center">{tr('Add people you like playing with, and find them here.', 'أضف اللي يعجبك لعبهم، وتلقاهم هنا.')}</T></View>}
  </Screen>;
}

/* ================= Clubs ================= */
export const MonthClub = () => { const { tr } = useL(), tight = useRoom() < 300; return <Press label={tr('Club of the month', 'نادي الشهر')} onPress={() => go('/club', { id: 'c1' })} style={{ flexDirection: 'row', alignItems: 'center', minHeight: 156 }}><Fill><S>{tr('Club of the month', 'نادي الشهر')}</S><H size={tight ? 24 : 29}>{tr('Wadi Runners', 'عدّائين الوادي')}</H><S>{tr('2,140 km run together this month', '٢٬١٤٠ كم ركضوها مع بعض هالشهر')}</S></Fill><Cro k="running" size={tight ? 104 : 138} still /></Press>; };
/** One club: who they are, when they meet, and the way in. */
export function ClubRow({ q, pane }: { q: (typeof CLUBS)[number]; pane?: boolean }) {
  const { tr, b, n } = useL(); const { c } = useTheme(); const { clubs, toggle } = useApp(), on = clubs.includes(q.id), tight = useRoom() < 300;
  return <Row gap={pane ? 8 : undefined} style={{ minHeight: pane ? 100 : 110, paddingVertical: pane ? 8 : 0 }}><Press label={b(q.n)} onPress={() => go('/club', { id: q.id })} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: pane ? 8 : 10 }}><Cro k={q.k} size={pane ? (tight ? 56 : 72) : 88} still style={{ marginStart: -8 }} /><Fill><T2>{b(q.n)}</T2><S>{`${n(q.m + (on ? 1 : 0))} ${tr('members', 'عضو')}`}</S><T size={15}>{firm(b(q.next))}</T></Fill></Press><Chip size={15} on={!on} label={on ? tr('Joined', 'منضم') : tr('Join', 'انضم')} onPress={() => toggle('clubs', q.id)} style={pane && on ? { backgroundColor: c.bg } : null} /></Row>;
}
export function Clubs() {
  const { tr, b } = useL(); const [f, setF] = useState(0); const K = ['', 'running', 'cycling', 'swim', 'padel'];
  return <Screen title={tr('Clubs', 'النوادي')} right={<Round icon="plus" label={tr('Start a club', 'أنشئ نادي')} onPress={() => go('/newclub')} />} gap={10}>
    <Strip gap={6}><OneOf items={[tr('All', 'الكل'), tr('Running', 'جري'), b(SPORT.cycling), b(SPORT.swim), b(SPORT.padel)]} value={f} onChange={setF} /></Strip>
    {f === 0 ? <MonthClub /> : null}
    {CLUBS.filter((q) => !f || q.k === K[f]).map((q) => <ClubRow key={q.id} q={q} />)}
  </Screen>;
}
import { useLocalSearchParams } from 'expo-router';
export function Club() {
  const four = useCell(4, 80);
  const { tr, b, n } = useL(); const { id } = useLocalSearchParams<{ id?: string }>(); const q = CLUBS.find((x) => x.id === id) ?? CLUBS[0]; const { going, clubs, toggle, me, crew } = useApp(); const [t, setT] = useState(0); const mine = clubs.includes(q.id);
  const EV: [string, number, B, B, number][] = [['e1', until(0), L('Easy 5 km, all paces', '٥ كم خفيف، كل السرعات'), L('Wadi Hanifa, 5:45 am', 'وادي حنيفة، ٥:٤٥ ص'), 30], ['e2', until(2), L('Long run, 12 km', 'جري طويل، ١٢ كم'), L('Diriyah loop, 5:30 am', 'لفة الدرعية، ٥:٣٠ ص'), 18]];
  const TOP: [keyof typeof NAME, SportId, string][] = [['noura', 'running', '42.6'], ['turki', 'cycling', '38.1'], ['you', 'padel', '21.0'], ['saud', 'tennis', '18.4']];
  return <Screen right={<Round icon="set" label={tr('Club admin', 'إدارة النادي')} onPress={() => go('/clubadmin', { id: q.id })} />} gap={16} footer={mine ? <Go k={q.k} label={tr('Invite with the club code', 'ادعُ صاحبك بكود النادي')} onPress={() => go('/qr')} /> : <Go k={q.k} label={tr('Join the club', 'انضم للنادي')} onPress={() => toggle('clubs', q.id)} />}>
    <Row gap={6}><Cro k={q.k} size={122} style={{ marginStart: -12 }} /><Fill><H size={29}>{b(q.n)}</H><Row gap={7}><Dot /><S>{tr('Sports club', 'نادي رياضي')}</S></Row></Fill></Row>
    <Row gap={4} style={{ alignItems: 'flex-start' }}><Fact v={n(q.m + (mine ? 1 : 0))} t={tr('members', 'عضو')} /><Fact v={n(3)} t={tr('runs a week', 'مرات بالأسبوع')} /><Fact v={n('2,140')} t={tr('km this month', 'كم هالشهر')} /></Row>
    <Strip gap={6}><OneOf items={[tr('Events', 'الفعاليات'), tr('Leaderboard', 'الترتيب'), tr('Perks', 'المزايا'), tr('Members', 'الأعضاء')]} value={t} onChange={setT} /></Strip>
    {t === 0 && q.id === 'c1' ? <Run /> : null}
    {t === 0 ? EV.map(([e, add, a, w, g]) => { const on = going.includes(e), [wd, dn] = dayAt(add); return <Row key={e} gap={14} style={{ minHeight: 112 }}><View style={{ width: 58, alignItems: 'center' }}><S align="center">{b(wd)}</S><Num size={40} align="center">{n(dn)}</Num></View><Fill><T2>{b(a)}</T2><S>{b(w)}</S><T size={15}>{`${n(g + (on ? 1 : 0))} ${tr('going', 'رايح')}`}</T></Fill><Chip size={15} on={!on} label={on ? tr('Going', 'رايح') : tr('Join', 'سجّل')} onPress={() => toggle('going', e)} /></Row>; }) : null}
    {PREVIEW && t === 0 ? <S align="center">{tr('These events are examples. Nobody will be there.', 'هالفعاليات أمثلة، وما راح تلقى أحد هناك.')}</S> : null}
    {t === 1 ? <View>{TOP.map(([p, k, v], i) => <Row key={p} gap={12} style={{ minHeight: 84 }}><Num size={29}>{n(i + 1)}</Num><Cro k={k} face size={74} /><Fill><T2>{b(NAME[p])}</T2></Fill><Num size={26}>{n(v)}</Num></Row>)}<S>{tr('Kilometres this week', 'كيلومترات هالأسبوع')}</S></View> : null}
    {t === 2 ? <View style={{ gap: 18 }}><Press label="15%" onPress={() => go('/perks')} style={{ flexDirection: 'row', alignItems: 'center' }}><Fill><Num size={42}>{tr('15%', '١٥٪')}</Num><T>{tr('off running gear', 'خصم على أدوات الجري')}</T></Fill><Next /></Press><View><Num size={42}>{tr('Free', 'مجاني')}</Num><T>{tr('entry to the monthly 10K', 'دخول سباق ١٠ كم الشهري')}</T></View></View> : null}
    {t === 3 ? <Grid cols={4} gap={12} style={four.row}>{around(me, (x) => crew.includes(x)).map((p) => <Press key={p.id} label={b(p.name)} onPress={() => go('/buddy', { id: p.id })} style={{ alignItems: 'center' }}><Cro k={p.k} face size={four.size} still /><T2 size={15} align="center">{b(p.name)}</T2></Press>)}</Grid> : null}
  </Screen>;
}
export function NewClub() {
  const { tr, b } = useL(); const { c } = useTheme(); const [v, setV] = useState(''), [sp, setSp] = useState<SportId>('running'), [d, setD] = useState([4]), [m, setM] = useState(0), [ap, setAp] = useState(true), [cov, setCov] = useState(false);
  return <Screen x title={tr('Start a club', 'أنشئ نادي')} gap={16} footer={<Go k={sp} off={v.trim().length < 2} label={tr('Create club', 'أنشئ النادي')} onPress={() => router.replace({ pathname: '/clubadmin', params: { name: v.trim(), k: sp } } as any)} />}>
    <Row gap={6}><Cro k={MAIN.includes(sp) ? sp : 'gym'} playKey={sp} size={114} style={{ marginStart: -12 }} /><Field big value={v} onChangeText={setV} maxLength={28} placeholder={tr('Club name', 'اسم النادي')} accessibilityLabel={tr('Club name', 'اسم النادي')} style={{ flex: 1, minWidth: 0 }} /></Row>
    <Chip icon="cam" label={cov ? tr('Cover added', 'انضافت الصورة') : tr('Add a cover photo', 'أضف صورة غلاف')} onPress={() => setCov(!cov)} style={{ alignSelf: 'flex-start' }} />
    <View style={{ gap: 6 }}><S>{tr('Sport', 'الرياضة')}</S><SportStrip v={sp} set={setSp} /></View>
    <View style={{ gap: 8 }}><S>{tr('Meets every', 'يتجمّع كل')}</S><Row between gap={4}>{WEEK.map((x, i) => { const on = d.includes(i); return <Press key={i} label={b(x)} on={on} slop={{ top: 6, bottom: 6, left: 2, right: 2 }} onPress={() => setD(on ? d.filter((y) => y !== i) : [...d, i])} style={{ flex: 1, maxWidth: 44, aspectRatio: 1, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? c.ink : c.card }}><T2 size={16} align="center" color={on ? c.bg : c.ink}>{b(x)}</T2></Press>; })}</Row></View>
    <View style={{ gap: 8 }}><S>{tr('Membership', 'العضوية')}</S><Seg items={[tr('Free', 'مجانية'), tr('Paid', 'مدفوعة'), tr('Invite only', 'بالدعوة')]} value={m} onChange={setM} /></View>
    <SwRow t={tr('Approve new members', 'وافق على الأعضاء الجدد')} sub={tr('You check who joins', 'أنت تشوف مين ينضم')} on={ap} onChange={setAp} />
  </Screen>;
}
export function ClubAdmin() {
  const { tr, b, n } = useL(); const { c } = useTheme(); const { id, name, k } = useLocalSearchParams<{ id?: string; name?: string; k?: SportId }>(); const q = CLUBS.find((x) => x.id === id) ?? CLUBS[0], sp = name ? k ?? 'running' : q.k, sk = MAIN.includes(sp) ? sp : 'gym'; const [r, setR] = useState(name ? 0 : 3), [msg, setMsg] = useState(false);
  return <Screen title={tr('Club admin', 'إدارة النادي')} gap={14} footer={<Go k={sk} label={tr('Create this week’s event', 'أنشئ فعالية هالأسبوع')} onPress={() => { useApp.getState().setDraft({ sport: sp }); go('/create', { guest: 'club' }); }} />}>
    <Row gap={6}><Cro k={sk} size={116} style={{ marginStart: -12 }} /><Fill><H size={27}>{name || b(q.n)}</H><S>{tr('You’re the organiser', `أنت ${hostAr(useApp.getState().me === 'woman')}`)}</S></Fill></Row>
    <Row between gap={14} style={{ alignItems: 'flex-end' }}><View style={{ flexShrink: 1 }}><Num size={54}>{n(name ? 1 : q.m + 3 - r)}</Num><S>{name ? tr('member, and that’s you', 'عضو، وهو أنت') : tr('members, 61 new this week', 'عضو، ٦١ جديد هالأسبوع')}</S></View>{name ? null : <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 6, direction: 'ltr' }}>{[18, 24, 30, 28, 40, 52, 70].map((h, i) => <View key={i} style={{ width: 13, height: h, borderRadius: 7, backgroundColor: i === 6 ? LIGHT[sk][0] : c.trk }} />)}</View>}</Row>
    <View><LineIcon icon="ppl" t={tr('Join requests', 'طلبات الانضمام')} sub={r ? tr(`${r} waiting, tap to accept one`, `${n(r)} ينتظرون، اضغط لقبول واحد`) : tr('All done', 'خلصت كلها')} onPress={() => setR(Math.max(0, r - 1))} /><LineIcon icon="cal" t={tr('New event', 'فعالية جديدة')} sub={tr('One-off or every week', 'مرة وحدة أو كل أسبوع')} onPress={() => { useApp.getState().setDraft({ sport: sp }); go('/create', { guest: 'club' }); }} /><LineIcon icon="scan" t={tr('Check-in', 'تسجيل الحضور')} sub={tr('Members scan at the start line', 'الأعضاء يمسحون عند البداية')} onPress={() => go('/qr')} /><LineIcon icon="chat" t={tr('Announcement', 'إعلان')} sub={msg ? tr('Write it in the club chat', 'اكتبه في محادثة النادي') : tr('Message every member', 'رسالة لكل الأعضاء')} onPress={() => { setMsg(true); go('/chat', { who: 'g-running' }); }} /><LineIcon icon="share" t={tr('Get a brand partner', 'خذ راعي لناديك')} sub={tr('For clubs with 300+ active members', 'للنوادي اللي فيها ٣٠٠+ عضو نشط')} onPress={() => go('/perks')} /></View>
  </Screen>;
}

/* ================= Tubs and perks ================= */
export function Split() {
  const four = useCell(4, 84);
  const { tr, b, n } = useL(); const { splitClaimed, set, mySplit, name } = useApp(); const mine = mySplit, p = PRODUCTS[mine?.product ?? 0], total = mine?.shares ?? 4, each = Math.round(p.price / total);
  const ppl: { k: SportId; n: string; d: string; in: boolean }[] = mine ? [{ k: 'padel', n: name || b(NAME.you), d: tr('Organiser', hostAr(useApp.getState().me === 'woman')), in: true }, ...Array.from({ length: total - 1 }, () => ({ k: 'gym' as SportId, n: '', d: tr('Open', 'فاضية'), in: false }))] : [{ k: 'gym', n: b(NAME.reem), d: tr('Organiser', 'المنظّمة'), in: true }, { k: 'tennis', n: b(NAME.saud), d: tr('Paid', 'دفع'), in: true }, { k: 'basketball', n: b(NAME.mishal), d: tr('2h ago', 'قبل ساعتين'), in: true }, { k: 'padel', n: name || b(NAME.you), d: splitClaimed ? tr('Just now', 'الحين') : tr('Open', 'فاضية'), in: splitClaimed }];
  const got = ppl.filter((x) => x.in).length, share = () => Share.share({ message: tr(`Join our tub split on cro. ${each} SAR a share.`, `انضم لتقسيمتنا في كرو. ${each} ريال للحصة.`) + (PREVIEW ? tr(' (Just an example, nothing to pay)', ' (مثال بس، ما فيه شي تدفعه)') : '') }).catch(() => {});
  return <Screen title={tr('Split a tub', 'قسّم علبة')} right={<Round icon="share" label={tr('Share', 'مشاركة')} onPress={share} />} footer={mine ? <Foot red sub={tr('Cancel the split', 'ألغِ التقسيمة')} onSub={() => set({ mySplit: null })}><Go k="gym" label={tr('Invite people', 'ادعُ ناس')} onPress={share} /></Foot> : splitClaimed ? <Foot sub={tr('Give it back', 'رجّع الحصة')} onSub={() => set({ splitClaimed: false })}><Go k="gym" label={tr('Message the group', 'راسل القروب')} onPress={() => go('/chat', { who: 'reem' })} /></Foot> : <Go k="gym" label={tr('Claim the last share', 'احجز آخر حصة')} onPress={() => set({ splitClaimed: true })} />}>
    <Row between><Fill><Num size={72}>{n(each)}</Num><T size={18}>{tr('SAR a share', 'ريال للحصة')}</T><S>{tr('Split evenly, cash at pickup', 'بالتساوي، كاش عند الاستلام')}</S></Fill><Tub w={148} level={got / total} /></Row>
    <View><T2 size={17}>{`${b(p.n)}${mine && mine.product === 0 ? tr(', ', '، ') + b(FLAVOURS[mine.flavour]) : !mine ? tr(', vanilla', '، فانيلا') : ''}`}</T2><T sub>{got === total ? tr('Every share is taken', 'كل الحصص محجوزة') : `${n(got)} ${tr('of', 'من')} ${n(total)} ${tr('shares taken', 'حصص محجوزة')}`}</T></View>
    <Grid cols={4} gap={12} style={four.row}>{ppl.map((x, i) => <View key={i} style={{ alignItems: 'center' }}>{x.in ? <Pop><Cro k={x.k} face mood={x.k === 'padel' ? 'happy' : 'auto'} size={four.size} /></Pop> : <View style={{ height: four.size, justifyContent: 'center' }}><Seat size={four.size * 0.88} /></View>}{x.n ? <T2 size={15} align="center" lines={1} fit style={{ maxWidth: four.size * 0.84 }}>{x.n}</T2> : null}<S align="center">{x.d}</S></View>)}</Grid>
    <Line icon="pin" arrow={false} h={66} t={tr('Pickup Thursday', 'الاستلام الخميس')} sub={tr('Gym reception, cash', 'استقبال النادي، كاش')} />
    {PREVIEW ? <S align="center">{tr('This is an example. There’s no tub to pick up and nothing to pay.', 'هذا مثال، ما فيه علبة تستلمها ولا مبلغ تدفعه.')}</S> : null}
  </Screen>;
}
export function NewSplit() {
  const { tr, b, n } = useL(); const set = useApp((s) => s.set); const [p, setP] = useState(0), [k, setK] = useState(4), [f, setF] = useState(0);
  return <Screen x title={tr('Start a split', 'ابدأ تقسيمة')} gap={16} footer={<Go k="gym" label={tr('Post split', 'انشر التقسيمة')} onPress={() => { set({ mySplit: { product: p, shares: k, flavour: f }, splitClaimed: false }); router.replace('/split' as any); }} />}>
    <Row gap={16}><Tub w={124} level={1 / k} /><Fill><Num size={58}>{n(Math.round(PRODUCTS[p].price / k))}</Num><T>{tr('SAR each', 'ريال لكل واحد')}</T><S>{`${tr('Total', 'الكل')} ${n(PRODUCTS[p].price)} ${tr('SAR', 'ريال')}`}</S></Fill></Row>
    <View><S>{tr('What are you splitting?', 'وش بتقسم؟')}</S>{PRODUCTS.map((x, i) => <Press key={i} label={b(x.n)} on={p === i} onPress={() => setP(i)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 54 }}><Radio on={p === i} /><Fill><T2>{b(x.n)}</T2></Fill><T sub>{n(x.price)}</T></Press>)}</View>
    <Row between><Fill><T2>{tr('Shares', 'عدد الحصص')}</T2><S>{tr('Including yours', 'مع حصتك')}</S></Fill><Stepper label={tr('Shares', 'عدد الحصص')} v={k} set={setK} min={2} max={8} /></Row>
    {p === 0 ? <OneOf now wrap gap={8} items={FLAVOURS.map(b)} value={f} onChange={setF} /> : null}
    <Line icon="pin" arrow={false} h={66} t={tr('Pickup: gym reception', 'الاستلام: استقبال النادي')} sub={tr('Thursday after 6 pm. Only people at your gym can join.', 'الخميس بعد ٦ م. بس ناس ناديك يقدرون ينضمون.')} />
  </Screen>;
}
/** What the partners offer. `f` is the chosen filter of the perks page. */
export function Deals({ f = 0 }: { f?: number }) {
  const { tr } = useL(); const D: [SportId, string, string, number][] = [['padel', tr('15% off padel', 'خصم ١٥٪ بادل'), tr('Court House, sample. Off-peak.', 'كورت هاوس، تجريبي. خارج الذروة.'), 3], ['running', tr('Free gait test', 'فحص جري مجاني'), tr('Stride Lab, sample. Club members.', 'سترايد لاب، تجريبي. لأعضاء النوادي.'), 4], ['tennis', tr('10% off rackets', 'خصم ١٠٪ على المضارب'), tr('Baseline, sample', 'بيس لاين، تجريبي'), 4]];
  return <>{D.filter((q) => f < 3 || q[3] === f).map(([k, t, s]) => <Who key={t} k={k} size={78} h={96} t={t} sub={s} right={<Next />} onPress={() => go('/deal')} />)}</>;
}
export function Perks() {
  const { tr } = useL(); const [f, setF] = useState(0), hers = useApp((x) => !!x.mySplit || !x.blocked.includes('reem'));
  return <Screen title={tr('Perks', 'المزايا')} gap={14}>
    <Strip gap={6}><OneOf items={[tr('All', 'الكل'), tr('Group buys', 'شراء جماعي'), tr('Partner deals', 'عروض الشركاء'), tr('Courts', 'ملاعب'), tr('Gear', 'أدوات')]} value={f} onChange={setF} /></Strip>
    {f === 0 || f === 2 ? <Press label="20%" onPress={() => go('/deal')} style={{ flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 170 }}><Fill><S>{tr('Peak Nutrition, sample partner', 'بيك نيوترشن، شريك تجريبي')}</S><Num size={68}>{tr('20%', '٢٠٪')}</Num><T>{tr('off, after 4 sessions in a month.', 'خصم، بعد ٤ جلسات بالشهر.')}</T></Fill><Cro k="gym" size={120} still /></Press> : null}
    {f < 2 ? <View><S>{tr('Split it with your gym', 'تقاسمها مع ناديك')}</S>{hers ? <Press label={tr('Split a tub', 'قسّم علبة')} onPress={() => go('/split')} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 104 }}><Tub w={62} level={0.75} /><Fill><T2>{tr('Whey Isolate, 2 kg', 'واي آيزوليت، ٢ كجم')}</T2><S>{tr('70 SAR a share, 1 share left', '٧٠ ريال للحصة، باقي حصة')}</S></Fill><Next /></Press> : null}<Chip icon="plus" label={tr('Start a group buy', 'ابدأ شراء جماعي')} onPress={() => go('/newsplit')} style={{ alignSelf: 'flex-start', marginTop: 4 }} /></View> : null}
    {f !== 1 ? <View><S>{tr('Partner deals', 'عروض الشركاء')}</S><Deals f={f} /></View> : null}
  </Screen>;
}
export function Deal() {
  const { tr, n } = useL(); const [o, setO] = useState(false), now = new Date(), got = Math.min(4, useApp((s) => s.past).filter((x) => { const d = new Date(x.at); return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear(); }).length), { size, end, maxWidth } = useAside(200, 176), four = useCell(4, 80);
  return <Screen footer={<Go k="gym" label={got > 3 ? tr('Find a game', 'دوّر لعبة') : tr('Find a session to unlock', 'دوّر جلسة عشان تفتحه')} onPress={() => router.dismissTo('/home' as any)} />}>
    <View style={{ minHeight: 178 }}><Cro k="gym" size={size} style={{ position: 'absolute', end, top: -14 }} /><View style={{ maxWidth }}><S>{tr('Peak Nutrition, sample partner', 'بيك نيوترشن، شريك تجريبي')}</S><Num size={86}>{tr('20%', '٢٠٪')}</Num><T size={20}>{tr('off everything', 'خصم على كل شي')}</T></View></View>
    <T size={17}>{tr('For cro members who show up. Train 4 times this month and the code opens.', 'لأعضاء كرو الملتزمين. تمرّن ٤ مرات هالشهر وينفتح الكود.')}</T>
    <Row gap={0} style={four.row}>{(['padel', 'gym', 'running', 'padel'] as SportId[]).map((k, i) => <View key={i} style={{ flex: 1, alignItems: 'center', height: 84, justifyContent: 'center' }}>{i < got || o ? <Pop><Cro k={k} size={four.size} still /></Pop> : <Seat size={four.size * 0.88} />}</View>)}</Row>
    <T2 size={16}>{got > 3 ? tr('4 of 4 this month, so it’s open', '٤ من ٤ هالشهر، وانفتح لك') : o ? tr('This is how it looks at 4 of 4', 'كذا يصير لما توصل ٤ من ٤') : tr(`You have ${got} of 4 this month`, got ? `عندك ${n(got)} من ٤ هالشهر` : 'لسّا ما لعبت هالشهر')}</T2>
    <Row between>{o || got > 3 ? <Pop><Num size={42} ltr>CRO20</Num></Pop> : <Row gap={8}><Num size={42} ltr>•••••</Num></Row>}{got > 3 ? null : <Chip label={o ? tr('Hide it', 'أخفِه') : tr('Locked, preview', 'مقفل، شوفه')} onPress={() => setO(!o)} />}</Row>
    {PREVIEW ? <S>{tr('A sample offer: the code doesn’t work anywhere yet.', 'عرض تجريبي، والكود ما يشتغل في أي مكان للحين.')}</S> : null}
    <S>{tr('Online and in 6 stores in Riyadh. Once a month, not with other offers.', 'أونلاين وفي ٦ فروع بالرياض. مرة بالشهر، وما ينجمع مع عروض ثانية.')}</S>
  </Screen>;
}
void back; void Icon;
