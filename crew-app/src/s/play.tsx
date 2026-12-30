import { useEffect, useRef, useState } from 'react';
import { Linking, Share, useWindowDimensions, View } from 'react-native';
import Moving from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { router, useLocalSearchParams } from 'expo-router';
import { B, beforeIftar, hostAr, isWoman, NAMED, veiled, clock, dayInFull, dayName, daysPlayed, daysTo, DAYS, dueOf, FROM_MORNING, inIt, isOver, joinedIt, lasts, leavesOut, momentOf, ONLY, pinned, started, mapLink, fits, For, LEVELS, MAIN, MORE, NAME, openById, openFor, OpenSession, OUT, PEOPLE, Place, SEES, SHORT, specOf, SPECS, SPORT, SportId, spotOf, STAND, TIMES, placeAt, placeOf, VENUES, WHEN, WHOM, yours } from '@/data';
import { Icon } from '@/icons';
import { Draft, MySession, PREVIEW, useApp, useL, useThis } from '@/store';
import { LIGHT, useTheme } from '@/theme';
import { aloud, back, Chip, Cro, Dot, Fact, Field, Fill, Foot, Glide, Go, go, Grid, H, HIDDEN, Line, Mark, Num, OneOf, Pick, Pop, Press, Pulse, Radio, Round, Row, S, Screen, Seat, Seg, Sheet, Stepper, Strip, Swap, SwRow, T, T2, TextBtn, useCell, useRoom, useStage, Next, COLUMN } from '@/kit';

const has = (k: string) => MAIN.includes(k as SportId);
const look = (k: string) => (has(k) ? k : 'gym');
/** What to say under a place's name: where people meet, if it has such a spot. */
const under = (p: Place): B => (p.meet ? [`Meet at: ${p.meet[0]}`, `التجمّع: ${p.meet[1]}`] : p.sub);

/** A number stays on the line of its unit. */
export const firm = (t: string) => t.replace(/([0-9٠-٩]) (?=كم|متر|km|m\b)/g, '$1\u00a0');
/** How many places are left, in words. */
export const useLeft = () => { const { tr, n } = useL(); return (x: number) => (x < 1 ? tr('Full', 'اكتملت') : tr(`${x} ${x > 1 ? 'places' : 'place'} left`, x === 1 ? 'باقي مكان' : x === 2 ? 'باقي مكانين' : `باقي ${n(x)} ${x < 11 ? 'أماكن' : 'مكان'}`)); };
/** A small word on a session that is not for everyone. */
export const Tag = ({ who, on, mid }: { who?: For; /** on a grey card */ on?: boolean; mid?: boolean }) => { const { b } = useL(); const { c } = useTheme(); return !who || who === 'all' ? null : <View style={{ alignSelf: mid ? 'center' : 'flex-start', borderRadius: 13, backgroundColor: on ? c.bg : c.card, paddingHorizontal: 11, paddingVertical: 1, marginVertical: 1 }}><T2 size={14}>{b(ONLY[who])}</T2></View>; };
/** Shows only the sessions for people like you. Before you have said who you are, it asks. */
export function JustChip() { const { tr, b } = useL(); const { me, just, set, setDraft } = useApp(); return me ? <Chip size={15} label={b(ONLY[yours(me)])} on={just} onPress={() => { set({ just: !just }); if (just) setDraft({ who: undefined }); }} /> : <Chip size={15} icon="lock" label={tr('For women or men only', 'للنساء بس أو للرجال بس')} onPress={() => go('/iam', { then: 'list' })} />; }
/** One open game in a list: what and when, where, how long and how much, and how many places are left. A sport without its own character shows who hosts it. */
/** Who to show for a sport that has no character of its own. */
export const hostOf = (x: OpenSession) => (has(x.sport) ? null : PEOPLE.find((p) => p.name[0] === specOf(x).by[0]) ?? null);
export function GameRow({ x, pane }: { x: OpenSession; /** on a grey panel */ pane?: boolean }) {
  const { tr, b } = useL(); const { c } = useTheme(); const tight = useRoom() < 300, isIn = useApp((s) => joinedIt(x, s.joined, s.due)), places = useLeft()(x.size - Math.min(x.size, x.filled + (isIn ? 1 : 0))), host = hostOf(x);
  const what = `${b(SPORT[x.sport])}${tr(', ', '، ')}${b(x.time).replace(' ', '\u00a0')}`, act = isIn ? tr('You’re in', 'أنت معهم') : tr('Join', 'انضم');
  return (
    <Press label={[what.replace('\u00a0', ' '), x.who === 'all' ? '' : b(ONLY[x.who]), b(WHEN[x.day]), b(x.where), b(x.about), b(x.level), places, act].filter(Boolean).join(tr(', ', '، '))} onPress={() => go('/session', { id: x.id })} style={{ flexDirection: 'row', alignItems: 'center', gap: pane ? 8 : 10, minHeight: 112, paddingVertical: pane ? 9 : x.who === 'all' ? 0 : 7 }}>
      <Cro k={host ? host.k : x.sport} face={!!host} size={tight ? 54 : pane ? 66 : 74} still style={{ marginStart: -8 }} />
      <Fill gap={1}><T2 size={tight ? 18 : pane ? 19 : 20}>{what}</T2><Tag who={x.who} on={pane} /><T size={16}>{firm(b(x.where))}</T><S>{`${b(x.about)}${tr(', ', '، ')}${b(x.level).replace(/ /g, '\u00a0')}`}</S></Fill>
      <View style={{ alignItems: 'center', gap: 5 }}><Chip size={15} label={act} on={!isIn} style={pane && isIn ? { backgroundColor: c.bg } : null} /><S size={14} align="center">{places}</S></View>
    </Press>
  );
}

/* ================= pick a game ================= */
export function Sports() {
  const { tr, b, n } = useL(), four = useCell(4, 86), me = useApp((s) => s.me), room = useRoom(); const open = (k: SportId) => go('/sportlist', { sport: k });
  return <Screen gap={12}>
    <H size={35}>{tr('What are we playing tonight?', 'وش نلعب الليلة؟')}</H>
    <Press label={b(SPORT.padel)} onPress={() => open('padel')} style={{ flexDirection: 'row', alignItems: 'center', minHeight: 180 }}><Fill><Num size={46}>{b(SPORT.padel)}</Num><T sub>{`${n(openFor('padel', me).length)} ${tr('sessions near you', 'جلسات قريبة منك')}`}</T></Fill><Cro k="padel" size={Math.min(172, room * 0.44)} still style={{ marginEnd: -10 }} /></Press>
    <Grid cols={4} gap={10} style={four.row}>{MAIN.slice(1).map((k) => <Press key={k} label={b(SPORT[k])} onPress={() => open(k)} style={{ alignItems: 'center' }}><Cro k={k} size={four.size} still /><T2 size={15} align="center" lines={1}>{b(SHORT[k] ?? SPORT[k])}</T2><S align="center">{n(openFor(k, me).length)}</S></Press>)}</Grid>
    <View style={{ gap: 8 }}><S>{tr('More sports', 'رياضات أكثر')}</S><Row wrap>{MORE.map((k) => <Chip key={k} size={15} label={b(SHORT[k] ?? SPORT[k])} onPress={() => open(k)} />)}</Row></View>
  </Screen>;
}
export function SportList() {
  const { tr, b, n } = useL(); const { sport } = useLocalSearchParams<{ sport?: SportId }>(); const k: SportId = sport && SPORT[sport] ? sport : 'padel'; const { setDraft, level, me, just } = useApp(), own = just && !!me, room = useRoom();
  const all = openFor(k, me).filter((x) => !own || x.who !== 'all'); const [day, setDay] = useState(all[0]?.day ?? 0); const [mine, setMine] = useState(false);
  useEffect(() => { if (own && all.length && !all.some((x) => x.day === day)) setDay(all[0].day); }, [own]); /* there may be some, only on another day */
  const list = all.filter((x) => x.day === day && (!mine || typeof x.level === 'string' || x.level[0] !== 'Strong' || level === 2));
  return <Screen gap={14} footer={<Go k={look(k)} label={tr('Start your own session', 'سوّ جلستك')} onPress={() => { setDraft({ sport: k, ...(own ? { who: yours(me) } : null) }); go('/create'); }} />}>
    <Row between style={{ minHeight: 150 }}><Fill><H size={room < 300 ? 32 : 40}>{b(SPORT[k])}</H><T sub>{list.length === 1 ? tr('1 session near you', 'جلسة وحدة قريبة منك') : list.length === 2 ? tr('2 sessions near you', 'جلستين قريبة منك') : `${n(list.length)} ${tr('sessions near you', 'جلسات قريبة منك')}`}</T></Fill>{has(k) ? <Cro k={k} size={Math.min(156, room * 0.36)} style={{ marginEnd: -14 }} /> : null}</Row>
    <Strip gap={6}><OneOf items={WHEN.map(b)} value={day} onChange={setDay} /></Strip><Row wrap gap={6}><Chip size={15} label={tr('My level', 'مستواي')} on={mine} onPress={() => setMine(!mine)} /><JustChip /></Row>
    {list.map((x) => <GameRow key={x.id} x={x} />)}
    {!list.length ? <View style={{ alignItems: 'center', paddingTop: 20, gap: 4 }}><Cro k={look(k)} face mood="thinking" size={150} /><T2 size={19} align="center">{tr('Nothing here yet', 'ما فيه شي للحين')}</T2><T sub align="center">{tr('Start one, people will come.', 'سوّ وحدة وبيجونك.')}</T></View> : null}
  </Screen>;
}

/* ================= the session: the court, and your place on it ================= */
/** Whether a page about this session stays shut: it is not for you, and you are not in it already. */
export function useShut(id = ''): For | null {
  const { me, joined, due } = useApp(), s = openById(id), [sid, on] = useThis(id); useState(() => { skipped = ''; });
  /* the very one you are in, not the same one on another day */
  const plain = s?.id ?? '', yes = joined.includes(sid) || skipped === sid || (joined.includes(plain) && due[plain] === on); return s && !fits(s.who, me) && !yes ? s.who : null;
}
/** One you just said you did not go to: its page stays as it is while it closes. */
let skipped = '';
/** For a page that takes you out of the session as it closes: open once, it stays open. */
function useShutFirst(id?: string) { const now = useShut(id), [was] = useState(now); return was && now; }
/** Whether someone's page stays shut: they only show themselves to others, and you are not in touch already. */
export function useHidden(id = ''): For | null { const { me, crew, chats } = useApp(); return veiled(id, me, crew, chats); }
/** Instead of a session, or a person, that is for others, for example from a link. It says nothing about where and when, or who. */
export function Shut({ who, person }: { who: For; person?: boolean }) {
  const { tr } = useL(), me = useApp((s) => s.me);
  if (person) return <Screen footer={me ? <Go label={tr('See other players', 'شف لاعبين ثانيين')} onPress={() => router.dismissTo('/find' as any)} /> : <Go label={tr('Tell us who you are', 'عرّفنا عليك')} onPress={() => go('/iam', { then: 'see' })} />}>
    <View style={{ alignItems: 'center', paddingTop: 40, gap: 8 }}><Cro k="padel" face mood="listening" size={176} /><H align="center">{who === 'women' ? tr('This profile is for women only', 'هالملف للنساء بس') : tr('This profile is for men only', 'هالملف للرجال بس')}</H><T sub align="center">{me ? tr('Other people play near you too.', 'فيه ناس ثانيين يلعبون قريب منك.') : tr('Tell us if you’re a woman or a man, and we’ll know if you can see it.', 'قل لنا أنت امرأة أو رجل، عشان نعرف إذا يطلع لك.')}</T></View>
  </Screen>;
  return <Screen footer={me ? <Go label={tr('See other games', 'شف الألعاب الثانية')} onPress={() => router.dismissTo('/home' as any)} /> : <Go label={tr('Tell us who you are', 'عرّفنا عليك')} onPress={() => go('/iam')} />}>
    <View style={{ alignItems: 'center', paddingTop: 40, gap: 8 }}><Cro k="padel" face mood="listening" size={176} /><H align="center">{who === 'women' ? tr('This session is for women only', 'هالجلسة للنساء بس') : tr('This session is for men only', 'هالجلسة للرجال بس')}</H><T sub align="center">{me ? tr('There are more games near you.', 'فيه ألعاب ثانية قريبة منك.') : tr('Tell us if you’re a woman or a man, and we’ll know if it’s for you.', 'قل لنا أنت امرأة أو رجل، عشان نعرف إذا هي لك.')}</T></View>
  </Screen>;
}
export function Session() { const { id } = useLocalSearchParams<{ id?: string }>(), shut = useShut(id); return shut ? <Shut who={shut} /> : <OneSession key={id} id={id} />; } /* a link can open another session on the same page: it then starts afresh, at your place there */
/** One of your own sessions, ready to be changed. */
const asDraft = (h: MySession) => ({ sport: h.sport, day: Math.min(DAYS.length - 1, Math.max(0, daysTo(dueOf(h)))), time: h.time, venue: h.venue, meet: h.meet, players: h.players, level: h.level, note: h.note, price: h.price, who: h.who, auto: false });
let kept: Draft | null = null; /* the session you were making before you opened an old one to change it */
const COURT = (k: SportId) => !['gym', 'swim', 'stretch'].includes(k);
function OneSession({ id }: { id?: string }) {
  const { tr, b, n } = useL(); const { c } = useTheme(); const sc = useStage(); const { joined, hosted, set, setDraft, spots, roles, name, blocked, seenBy } = useApp();
  const live = hosted.find((h) => h.id === id), last = useRef(live); if (live) last.current = live; /* a session you call off stays on its page until the page has gone */
  const host = last.current, s = openById(id) ?? openById('padel-0')!, [sid, on] = useThis(openById(id) ? id! : s.id); const k = host ? host.sport : s.sport, q0 = host ? SPECS[k] : specOf(s), who: For = host ? host.who ?? 'all' : s.who;
  const [bye, setBye] = useState(false), isIn = !!host || bye || joined.includes(sid) /* `bye`: on the way out, so the page stays as it is until it has gone */, size = host ? host.players : s.size;
  // small games: only as many people on the court as have really joined
  let taken = 0; const cap = host ? 0 : s.size <= 4 ? s.filled : 99;
  const stand = STAND[k], key = host ? host.id : sid; /* `stand`: here a role is a place on the drawing */
  const pins = q0.p.filter((p) => !host || p[0] !== 'm' || !OUT.includes(k)).map((p, i) => (p[0] !== 't' || ++taken <= cap ? p : ['s', p[1], p[2], stand && k !== 'swim' ? q0.r![1][stand[i]] : '', stand ? stand[i] : -1])) as typeof q0.p;
  const usual = host && stand ? stand.indexOf(q0.r![3]) : -1, first = pins[usual]?.[0] === 's' ? usual : pins.findIndex((p) => p[0] === 's'); const [free, setSel] = useState<number>(spots[key] ?? first), sel = isIn ? spots[key] ?? free : free; /* once you are in, every open page shows the kept spot */ const at = pins[sel]?.[0] === 's' ? sel : first;
  const roleAt = (i: number) => { const r = pins[i]?.[0] === 's' ? (pins[i] as any)[4] : -1; return r >= 0 ? r : q0.r?.[3] ?? 0; };
  const theirs = !host && ['tennis', 'gym', 'cycling'].includes(k); /* here the choice is about the whole session, so it is the host's */
  const [wish, setRole] = useState<number>(roles[key] ?? roleAt(at)), role = theirs ? q0.r![3] : isIn ? roles[key] ?? wish : wish;
  /* padel: when your partner's side is the one you want, the two of you swap */
  const mate = k === 'padel' && at >= 0 ? at ^ 1 : -1, pair = mate >= 0 && pins[mate][0] === 't', swapped = pair && role !== stand![at], down = (i: number) => pins[swapped && (i === at || i === mate) ? at + mate - i : i][2];
  const got = host ? 1 : Math.min(size, s.filled + (isIn ? 1 : 0)), gone = !isIn && on < Date.now(), full = !isIn && (s.filled >= s.size || gone), crowd = pins.filter((p) => p[0] !== 'm').length > 7, W = (crowd ? 54 : 66) * sc;
  const out0 = OUT.includes(k), time: B = host ? TIMES[host.time] : s.time, dd = b(host ? dayName(dueOf(host)) : isIn || sid !== s.id ? dayName(on) : WHEN[s.day]), over = isOver(host ? dueOf(host) : isIn ? on : 0, lasts(k, host ? undefined : s)), comma = tr(', ', '، '), places = useLeft()(size - got), each = host?.price ? Math.ceil(host.price / size) : 0, theirPrice = b(s.about).split(comma).pop()!, price = theirPrice.replace(tr(' each', ' للشخص'), '');
  const costs = host ? (each ? tr(`${each} SAR each`, `${n(each)} ريال للشخص`) : k === 'hiking' ? tr('Share cars', 'مشاركة سيارات') : out0 || q0.du[0].includes('free') ? tr('Free', 'مجاني') : tr('No price set', 'ما حطيت سعر')) : theirPrice;
  const out = out0, place = host ? spotOf(host) : placeOf(s);
  const share = () => Share.share({ message: `${b(SPORT[k])}${comma}${who === 'all' ? '' : `${b(ONLY[who])}${comma}`}${b(dayInFull(host ? dueOf(host) : on))} ${b(time)}${out ? '' : `${comma}${b(place.name)}`}. ${host && !each && !out ? '' : `${costs}${comma}`}${places}. ${tr('Join me on cro', 'انضم لي في كرو')}` + (out ? `\n${tr('We meet at: ', 'نتجمّع عند: ')}${b(place.meet ?? place.name)}${place.meet ? `${tr(', ', '، ')}${b(place.name)}` : ''}${place.link ? `\n${place.link}` : ''}` : '') + (PREVIEW ? tr(' (Just an example, not a real game)', ' (مثال بس، مو لعبة حقيقية)') : '') }).catch(() => {});
  /* You can move whenever there is a free spot, also after you joined, and in your own session. */
  const others = pins.filter((p, i) => p[0] === 's' && i !== at).length, [no, setNo] = useState(false), noFor = useRef<ReturnType<typeof setTimeout> | null>(null); useEffect(() => () => clearTimeout(noFor.current!), []);
  const keep = (i: number, r: number) => { setSel(i); setRole(r); setNo(false); if (isIn) set({ spots: { ...spots, [key]: i }, roles: { ...roles, [key]: r } }); const say = q0.r && (stand || i === at) ? b(q0.r[2][r] ?? q0.r[2][0]) : ''; aloud([i !== at ? tr('You moved', 'انتقلت لمكان ثاني') : '', say].filter(Boolean).join(tr(', ', '، '))); };
  const pickRole = (r: number) => {
    if (full || over) return; if (!stand || pair || r === stand[at] || (host && !stand.includes(r))) return keep(at, r);
    const far = (i: number) => Math.hypot(pins[i][1] - pins[at][1], pins[i][2] - pins[at][2]), near = pins.map((_, i) => i).filter((i) => i !== at && pins[i][0] === 's' && stand[i] === r).sort((x, y) => far(x) - far(y))[0];
    if (near !== undefined) return keep(near, r);
    clearTimeout(noFor.current!); setNo(true); aloud(tr('That spot is taken.', 'هالمكان مأخوذ.')); noFor.current = setTimeout(() => setNo(false), 2600);
  };
  const was = useRef(isIn), ever = useRef(isIn); if (isIn) ever.current = true; const left = ever.current && !isIn; useEffect(() => { if (was.current !== isIn) { if (!isIn) aloud(tr('You’re out, and your spot is free again.', 'انسحبت، ومكانك رجع فاضي.')); } was.current = isIn; }, [isIn]);
  const people = host ? [] : inIt(s).filter((p) => !blocked.includes(p.id)), rest = host ? 0 : got - people.length - (isIn ? 1 : 0);
  const calm = left && !isIn ? tr('You’re out, and your spot is free again.', 'انسحبت، ومكانك رجع فاضي.') : isIn ? (others ? tr('Tap a free spot to move there', 'اضغط على مكان فاضي عشان تنتقل له') : tr('The other spots are taken', 'باقي الأماكن مأخوذة')) : `${tr('This is your spot if you join.', 'هذا مكانك إذا انضميت.')}${others ? tr(' Tap another free one to change it.', ' تبي غيره؟ اضغط على مكان فاضي.') : ''}`, hint = no ? tr('That spot is taken', 'هالمكان مأخوذ') : calm;
  const side = q0.r ? <View style={{ gap: 8 }}><View><S>{b(q0.r[0])}</S><Swap id={role}><T2 size={24}>{b(q0.r[2][role] ?? q0.r[2][0])}</T2></Swap></View>{theirs || over ? null : <Seg items={q0.r[1].map((x) => b(x as any))} value={role} onChange={pickRole} />}</View> : null; /* your place or your pace */
  const high = !!stand && k !== 'swim'; /* a place on the drawing stays near the drawing */
  const again = () => { kept = useApp.getState().draft; setDraft({ ...asDraft(host!), day: 0 }); go('/create', { again: '1' }); };
  const footer = host && over ? <Foot sub={tr('Remove it from my sessions', 'احذفها من جلساتي')} onSub={() => go('/leave', { id: host.id })}><Go k={look(k)} label={tr('Make it again', 'سوّها مرة ثانية')} onPress={again} /></Foot>
    : host ? <Foot red sub={tr('Cancel session', 'ألغِ الجلسة')} onSub={() => go('/leave', { id: host.id })}><Go k={look(k)} label={tr('Send the invite', 'أرسل الدعوة لأصحابك')} onPress={share} /></Foot>
    : isIn && over ? <Foot sub={tr('I didn’t go', 'ما رحت')} onSub={() => { setBye(true); skipped = sid; set({ joined: joined.filter((x) => x !== sid) }); router.dismissTo('/home' as any); }}><Go k={look(k)} label={tr('Rate the session', 'قيّم الجلسة')} onPress={() => go('/done', { id: sid })} /></Foot>
    : isIn ? <Foot red sub={tr('Leave session', 'انسحب من الجلسة')} onSub={() => go('/leave', { id: sid })}><Go k={look(k)} label={tr('Message the group', 'راسل اللي معك')} onPress={() => go('/chat', { who: `g-${sid}` })} /></Foot>
      : <Go k={look(k)} off={full} label={gone ? tr('Already started', 'بدأت خلاص') : full ? tr('Session is full', 'الجلسة مكتملة') : tr('Join', 'انضم')} side={full || k === 'hiking' ? undefined : price} onPress={() => { set({ spots: { ...spots, [key]: at }, roles: { ...roles, [key]: role } }); router.push({ pathname: '/booked', params: { id: sid } } as any); }} />;
  return (
    <Screen gap={16} right={over ? undefined : <Round icon="share" label={tr('Share', 'مشاركة')} onPress={share} />} footer={footer}>
      <Row between style={{ minHeight: 92 }}><Fill><H size={37}>{b(SPORT[k])}</H><S>{host ? (place.own ? tr('You set the meeting point', 'مكان التجمّع من عندك') : b(place.name)) : s.id.endsWith('-0') ? b(q0.w) : b(s.where)}</S></Fill>{has(k) ? <Cro k={k} size={102} style={{ marginEnd: -8 }} /> : null}</Row>
      <View style={{ width: 342 * sc, height: q0.H * sc, alignSelf: 'center', direction: 'ltr' }}>
        <Svg width={342 * sc} height={q0.H * sc} viewBox={`0 0 342 ${q0.H}`} style={{ position: 'absolute', overflow: 'visible' } as any}>{[...q0.g].sort((x, y) => (x[1] ?? 0) - (y[1] ?? 0)).map((g, i) => <Path key={i} d={g[0]} fill="none" stroke={g[1] ? LIGHT[look(k)][0] : c.dot} strokeWidth={g[1] ? 3 : 2.5} strokeLinecap="round" strokeLinejoin="round" />)}</Svg>
        {pins.map((p, i) => {
          const x = p[1] * sc, y = down(i) * sc;
          if (p[0] === 'o') return host ? null : <View key={i} style={{ position: 'absolute', left: x - 9, top: y - 9, width: 18, height: 18, borderRadius: 9, backgroundColor: c.dot }} />;
          if (p[0] === 'm') return host ? null /* a coach or a bench you did not write down */ : <View key={i} style={{ position: 'absolute', left: x - 65, top: y - 11, width: 130, pointerEvents: 'none' }}><S size={14} align="center">{b(p[3] as B)}</S></View>;
          /* the spot you stand on stays under you, unseen, so it is there again when you leave it */
          if (p[0] === 's') return <Glide key={i} x={x - W * 0.43} y={p[2] * sc - W * 0.5} o={i === at ? 0 : 1} s={i === at ? 0.7 : 1} style={{ width: W * 0.86, alignItems: 'center', pointerEvents: i === at ? 'none' : 'auto' /* no wider than the seat, so it never covers the one beside it */ }}><View {...(i === at ? HIDDEN : null)}><Press label={`${tr('Free spot', 'مكان فاضي')}${p[3] ? `${tr(', ', '، ')}${b(p[3] as B)}` : ''}`} disabled={full || over} onPress={() => keep(i, stand ? stand[i] : role)} style={{ alignItems: 'center' }}><Pulse><Seat size={W * 0.86} strong><Icon name="plus" size={18} w={3} /></Seat></Pulse>{/* the word may be wider than the seat, which must not take taps meant for the one beside it */p[3] ? <View style={{ width: 90, marginHorizontal: -45, pointerEvents: 'none' }}><T2 size={14} align="center">{b(p[3] as B)}</T2></View> : null}</Press></View></Glide>;
          return <Glide key={i} slow x={x - 45} y={y - W * 0.58} style={{ width: 90, alignItems: 'center', pointerEvents: 'none' }}><Cro k={(p as any)[4]} face size={W} />{p[3] ? <T2 size={14} align="center" style={{ marginTop: -3 }}>{b(p[3] as any)}</T2> : null}</Glide>;
        })}
        {pins[at]?.[0] === 's' && !full ? <Glide slow x={pins[at][1] * sc - 45} y={down(at) * sc - W * 0.58} style={{ width: 90, alignItems: 'center', pointerEvents: 'none' /* the glow is wider than the body: a tap goes through it to the free spot beside you */ }}><Moving.View style={{ opacity: isIn ? 1 : 0.45, transitionProperty: 'opacity', transitionDuration: 260 }}><Cro k="padel" face mood={isIn ? 'happy' : 'listening'} size={W} /></Moving.View>
          {/* a long name near the edge moves in, so it stays on the page */}
          <View style={{ width: 90, height: 24, marginTop: -3, pointerEvents: 'none' }}><Glide slow x={Math.max(0, 45 - pins[at][1] * sc) - Math.max(0, 45 - (342 - pins[at][1]) * sc)} y={0} style={{ width: 90 }}><T2 size={14} align="center" lines={1}>{isIn ? name || b(NAME.you) : tr('Your spot?', 'مكانك؟')}</T2></Glide></View></Glide> : null}
      </View>
      {!full && !over ? <View><View {...HIDDEN} style={{ opacity: 0 }}><S align="center">{calm}</S></View>{/* a short answer keeps the room of the longer line */}<Swap id={hint} style={{ position: 'absolute', top: 0, start: 0, end: 0 }}><S align="center">{hint}</S></Swap></View> : null}
      <Row between><Fill><T2 size={24}>{`${dd}${comma}${b(time)}`}</T2><S>{host ? (each ? COURT(k) ? tr(`${host.price} SAR for the court, ${costs}`, `الملعب بـ${n(host.price!)} ريال، يعني ${costs}`) : tr(`${host.price} SAR in total, ${costs}`, `المجموع ${n(host.price!)} ريال، يعني ${costs}`) : costs) : s.id.endsWith('-0') ? b(q0.du) : b(s.about)}</S></Fill>{out ? null : <Round icon="pin" label={tr('Location', 'الموقع')} onPress={() => go('/venue', { look: key })} />}</Row>
      {out ? <Line icon="pin" h={66} t={b(place.meet ?? place.name)} sub={`${tr('Meeting point', 'مكان التجمّع')}${place.meet ? `${comma}${b(place.name)}` : ''}`} onPress={() => go('/venue', { look: key })} /> : null}
      {who === 'all' ? null : <Row gap={10} style={{ minHeight: 58 }}><Mark icon="lock" /><Fill><T2>{b(ONLY[who])}</T2><S>{b(SEES[who])}</S>{PREVIEW ? <S>{b(TRUST)}</S> : null}</Fill></Row>}
      {host && !over ? <Line icon="pen" h={66} t={tr('Edit the session', 'عدّل الجلسة')} sub={out ? tr('Day, time, place, people, and who sees it', 'اليوم، الوقت، المكان، العدد، ومين يشوفها') : tr('Day, time, place, people, price, and who sees it', 'اليوم، الوقت، المكان، العدد، السعر، ومين يشوفها')} onPress={() => { kept = useApp.getState().draft; setDraft(asDraft(host)); go('/create', { edit: host.id }); }} /> : null}
      {high ? side : null}
      <View style={{ gap: 6 }}><Row between><T2 size={24}>{isIn ? tr('Who’s with you', 'مين معك') : tr('Who’s in', 'مين فيها')}</T2><S>{`${n(got)} ${tr('of', 'من')} ${n(size)}${comma}${places}`}</S></Row>{who === 'all' ? <S style={{ marginTop: -6 }}>{seenBy === 'all' ? tr('For everyone, men and women', 'للكل، رجال ونساء') : `${tr('For everyone, men and women.', 'للكل، رجال ونساء.')} ${b(NAMED[seenBy])}`}</S> : null}
        <Strip gap={2}>
          {people.map((p) => <Press key={p.id} label={`${b(p.name)}${p.name[0] === q0.by[0] ? `${comma}${tr('host', hostAr(isWoman(p.id)))}` : ''}`} onPress={() => go('/buddy', { id: p.id })} style={FACE}><Cro k={p.k} face size={62} still /><T2 size={14} align="center" lines={1}>{b(p.name)}</T2><S size={13} align="center">{p.name[0] === q0.by[0] ? tr('Host', hostAr(isWoman(p.id))) : ' '}</S></Press>)}
          {isIn || !full ? <View style={FACE}><Moving.View style={{ opacity: isIn ? 1 : 0.45, transitionProperty: 'opacity', transitionDuration: 260 }}><Cro k="padel" face mood={isIn ? 'happy' : 'listening'} size={62} still /></Moving.View><T2 size={14} align="center" lines={1}>{isIn ? name || b(NAME.you) : tr('You?', 'مكانك؟')}</T2><S size={13} align="center">{host ? tr('Host', hostAr(useApp.getState().me === 'woman')) : isIn ? tr('You', 'أنت') : ' '}</S></View> : null}
          {rest > 0 ? <View style={FACE}><View style={{ width: 52, height: 62, alignItems: 'center', justifyContent: 'center' }}><T2 size={22} align="center">{`+${n(rest)}`}</T2></View><T2 size={14} align="center" lines={1}>{tr('more', 'غيرهم')}</T2><S size={13}>{' '}</S></View> : null}</Strip></View>
      {high ? null : side}
      {!host && q0.x.length ? <Row wrap gap={26}>{q0.x.map(([v, t], i) => <Row key={i} gap={8} style={{ alignItems: 'baseline' }}><Num size={30} style={{ top: 0 }}>{b(v as any)}</Num><S>{b(t)}</S></Row>)}</Row> : null}
      <Row wrap>{(host ? [b(LEVELS[host.level])] : [b(s.level), ...q0.c.map((x) => b(x as any))]).map((x, i) => <Chip key={i} size={15} label={x} />)}</Row>
      {host && !host.note ? null : <View><Row between><T2>{tr('Good to know', 'معلومات مهمة')}</T2><S>{host ? tr('from you', 'منك') : `${tr('from', 'من')} ${b(q0.by)}`}</S></Row>{(host ? [host.note] : q0.no.map(b)).map((x, i) => <T key={i} style={{ marginTop: 6 }}>{x}</T>)}</View>}
    </Screen>
  );
}

const FACE = { width: 74, alignItems: 'center' } as const;
/** As long as nobody's answer is checked, we say so. */
export const TRUST: B = ['For now we take each person’s word for it.', 'للحين نمشي على كلام كل واحد عن نفسه.'];
/** Before you leave a session, or call off your own: what it means, and who to tell. */
export function Leave() { const { id } = useLocalSearchParams<{ id?: string }>(), shut = useShutFirst(id); return shut ? <Shut who={shut} /> : <LeaveIt />; }
function LeaveIt() {
  const { tr, b } = useL(); const { id = '' } = useLocalSearchParams<{ id?: string }>(); const { hosted, joined, set } = useApp(); const [mine] = useState(() => hosted.find((h) => h.id === id)), s = openById(id), [sid, on] = useThis(id), k = mine?.sport ?? s?.sport ?? 'padel', who = s ? PEOPLE.find((p) => p.name[0] === specOf(s).by[0]) : undefined, comma = tr(', ', '، '), past = !!mine && isOver(dueOf(mine), lasts(mine.sport)); /* `past`: one of your own that has been played */
  const when = mine ? `${b(dayName(dueOf(mine)))} ${b(TIMES[mine.time])}` : s ? `${b(dayName(on))} ${b(s.time)}` : '';
  const yes = () => { if (mine) { set({ hosted: hosted.filter((h) => h.id !== id) }); router.dismissTo('/home' as any); } else { set({ joined: joined.filter((x) => x !== sid) }); back(); } };
  return <Sheet><H size={29}>{past ? tr('Remove this session?', 'تحذف الجلسة؟') : mine ? tr('Call off your session?', 'تلغي جلستك؟') : tr('Leave this session?', 'تنسحب من الجلسة؟')}</H>
    <T sub style={{ marginTop: 6 }}>{`${b(SPORT[k])}${comma}${when}. ${past ? tr('It only leaves your own list.', 'تنحذف من قائمتك أنت بس.') : PREVIEW ? tr('This is a preview, so nobody is told.', 'هذي نسخة تجريبية، فما يوصل خبر لأحد.') : mine ? tr('Everyone who joined will be told.', 'كل اللي انضموا بيوصلهم خبر.') : tr('Your spot goes to someone else, and the group is told.', 'مكانك يروح لغيرك، واللي معك يوصلهم خبر.')}`}</T>
    {who && !mine ? <Line icon="chat" h={74} t={tr(`Tell ${who.name[0]} yourself`, `راسل ${who.name[1]}`)} sub={tr('The host, if you want to say why', `${hostAr(isWoman(who.id))}، إذا تبي تعتذر أو بتتأخر`)} onPress={() => { back(); setTimeout(() => go('/chat', { who: who.id }), 80); }} /> : null}
    <Press label={past ? tr('Remove it', 'احذفها') : mine ? tr('Call it off', 'ألغِ الجلسة') : tr('Yes, leave', 'نعم، انسحب')} onPress={yes} style={{ height: 60, borderRadius: 30, marginTop: 14, backgroundColor: '#D9342B', alignItems: 'center', justifyContent: 'center' }}><T2 size={17} color="#FFFFFF" align="center">{past ? tr('Remove it', 'احذفها') : mine ? tr('Call it off', 'ألغِ الجلسة') : tr('Yes, leave', 'نعم، انسحب')}</T2></Press>
    <TextBtn label={mine ? tr('Keep it', 'خلّها') : tr('Stay in', 'خلّني معهم')} onPress={back} /></Sheet>;
}

/* ================= make one ================= */
export function SportStrip({ v, set }: { v: SportId; set: (k: SportId) => void }) { const { b } = useL(), [first] = useState(v) /* the one already chosen comes first, so it is in sight */, all = [first, ...MAIN, ...MORE].filter((k, i, l) => l.indexOf(k) === i); return <Strip gap={4}>{all.map((k) => MORE.includes(k) ? <Chip key={k} size={15} on={v === k} label={b(SHORT[k] ?? SPORT[k])} onPress={() => set(k)} /> : <Pick key={k} k={k} size={76} ts={14} on={v === k} label={b(SHORT[k] ?? SPORT[k])} onPress={() => set(k)} style={{ width: 80 }} />)}</Strip>; }
/** This time of today is already over. */
const passed = (t: number) => { const now = new Date(); return clock(TIMES[t]) <= now.getHours() * 60 + now.getMinutes(); };
/** In Ramadan mode a session that would start too early goes to the first time after iftar that is still to come. */
const late = ({ day, time }: { day: number; time: number }) => { if (!beforeIftar(time)) return time; const all = FROM_MORNING.filter((i) => !beforeIftar(i)); return all.find((i) => day || !passed(i)) ?? all[0]; };
export function Create() {
  const { tr, b, n } = useL(); const { draft, setDraft, hosted, set, level, me, just, seenBy, ramadan } = useApp(); const v = spotOf(draft), out = OUT.includes(draft.sport); const { edit, again, guest } = useLocalSearchParams<{ edit?: string; again?: string; guest?: string }>(), mine = hosted.find((h) => h.id === edit); /* `edit` and `again`: one of your own, already in the draft */
  useEffect(() => { const time = ramadan ? late(draft) : draft.time; if (!mine) setDraft({ ...(again ? null : { level }), time, ...(!draft.day && passed(time) ? { day: 1 } : null), ...(guest && leavesOut(guest, me) ? { who: 'all' as For } /* so that the one you have in mind can join */ : (just || seenBy !== 'all') && me && !again ? { who: yours(me), auto: true } /* you asked to see only these, or to be seen only by them, so yours starts as one too */ : fits(draft.who, me) && !draft.auto ? null : { who: 'all' as For, auto: false } /* and stops when you stop */) }); return () => { if (mine || again) set({ draft: kept ?? { ...draft, note: '', price: 0 } }); kept = null; }; }, []);
  const each = draft.price ? Math.ceil(draft.price / draft.players) : 0;
  const own = yours(me), whos: For[] = me ? ['all', own] : ['all', 'women', 'men'], who = whos.includes(draft.who ?? 'all') ? draft.who ?? 'all' : 'all'; /* you are in your own session, so it is for everyone or for people like you */
  const post = () => { const one = { ...draft, auto: undefined, who, meet: draft.venue < 0 ? draft.meet : undefined, due: momentOf(draft.day, TIMES[draft.time]) }; if (mine) { set({ hosted: hosted.map((h) => (h.id === mine.id ? { ...h, ...one } : h)) }); return back(); }
    const id = `h${Date.now()}`; set({ hosted: [...hosted, { id, ...one }], draft: { ...draft, note: '', price: 0, who: undefined, auto: undefined } }); router.replace({ pathname: '/session', params: { id } } as any); };
  const narrow = useRoom() < 300;
  const Half = ({ t, x }: { t: string; x: string }) => <Press label={t} onPress={() => go('/time')} style={{ flex: 1, minHeight: 70, justifyContent: 'center' }}><S>{t}</S><Num size={narrow ? 23 : 32}>{x}</Num></Press>;
  return <Screen x title={mine ? tr('Edit session', 'تعديل الجلسة') : tr('New session', 'جلسة جديدة')} gap={14} footer={<Go k={look(draft.sport)} label={mine ? tr('Save changes', 'احفظ التعديل') : tr('Post session', 'انشر الجلسة')} onPress={post} />}>
    {mine ? <H size={34}>{b(SPORT[draft.sport])}</H> : <SportStrip v={draft.sport} set={(k) => setDraft({ sport: k })} />}
    <Row gap={12}><Half t={tr('Which day', 'أي يوم')} x={b(DAYS[draft.day])} /><Half t={tr('What time', 'الساعة كم')} x={b(TIMES[draft.time])} /><Next /></Row>
    <Line icon="pin" h={66} t={b(v.name)} sub={b(under(v))} onPress={() => go('/venue')} />
    <Row between><Fill><T2>{tr('How many people?', 'كم شخص؟')}</T2><S>{tr('Including you', 'وأنت منهم')}</S></Fill><Stepper label={tr('How many people?', 'كم شخص؟')} v={draft.players} set={(x) => setDraft({ players: x })} min={2} max={22} /></Row>
    <View style={{ gap: 8 }}><T2>{tr('Who sees it and can join?', 'مين يشوفها وينضم لها؟')}</T2><Seg key={whos.length} items={whos.map((x) => b(WHOM[x]))} value={whos.indexOf(who)} onChange={(i) => (me || !i ? setDraft({ who: whos[i], auto: false }) : go('/iam', { then: whos[i] }))} onSame={() => setDraft({ who, auto: false })} /><Swap id={who}><S>{who === 'all' && seenBy !== 'all' ? `${b(SEES.all)} ${b(NAMED[seenBy])}` : b(SEES[who])}</S></Swap></View>
    {out ? null : <Row between gap={14}><Fill><T2>{COURT(draft.sport) ? tr('Price of the court', 'سعر الملعب') : tr('Price in total', 'السعر كامل')}</T2><Swap id={each}><S>{each ? tr(`${each} SAR each`, `${n(each)} ريال على كل واحد`) : tr('Optional. We split it for you', 'اختياري، ونقسمه عليكم')}</S></Swap></Fill><Field value={draft.price ? n(draft.price) : ''} onChangeText={(t) => setDraft({ price: +t.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/\D/g, '').slice(0, 5) })} keyboardType="number-pad" placeholder={tr('SAR', 'ريال')} accessibilityLabel={COURT(draft.sport) ? tr('Price of the court in riyals', 'سعر الملعب بالريال') : tr('Price in total, in riyals', 'السعر كامل بالريال')} style={{ width: 124, textAlign: 'center' }} /></Row>}
    <View style={{ gap: 8 }}><S>{tr('Level', 'المستوى')}</S><Seg items={LEVELS.map(b)} value={draft.level} onChange={(i) => setDraft({ level: i as any })} /></View>
    <View style={{ gap: 8 }}><S>{tr('Note for everyone', 'ملاحظة للجميع')}</S><Field value={draft.note} onChangeText={(t) => setDraft({ note: t })} placeholder={out ? tr('Bring water with you.', 'جيبوا موية معكم.') : tr('If it rains we move indoors.', 'إذا مطرت نروح للملعب الداخلي.')} accessibilityLabel={tr('Note for everyone', 'ملاحظة للجميع')} /></View>
    <Row gap={8}><Dot /><S>{PREVIEW ? tr('Preview: for now only you and the people you invite see it', 'نسخة تجريبية: الحين ما يشوفها إلا أنت واللي تدعوهم') : tr('Everyone nearby will see it', 'يطلع لكل اللي قريبين')}</S></Row>
  </Screen>;
}
export function Time() {
  const { tr, b } = useL(); const { draft, setDraft, ramadan, set } = useApp(); const { height } = useWindowDimensions(); const from = FROM_MORNING.some((i) => !passed(i)) ? 0 : 1; /* late at night today is over */
  /* a time that is over today means tomorrow, and today means a time that is still to come */
  const day = (d: number) => setDraft({ day: d, ...(!d && passed(draft.time) ? { time: FROM_MORNING.find((i) => !passed(i) && !(ramadan && beforeIftar(i)))! } : null) }), time = (t: number) => setDraft({ time: t, ...(!draft.day && passed(t) ? { day: 1 } : null) });
  const moon = (v: boolean) => { set({ ramadan: v }); if (v && beforeIftar(draft.time)) time(late(draft)); };
  return <Sheet><H size={27}>{tr('Pick a time', 'اختر الوقت')}</H>
    <OneOf wrap items={DAYS.slice(from).map(b)} value={Math.max(0, draft.day - from)} onChange={(i) => day(i + from)} pad={14} style={{ marginTop: 14 }} />
    <OneOf cols={3} gap={8} size={18} h={height < 700 ? 46 : 54} r={27} items={FROM_MORNING.map((i) => b(TIMES[i]))} value={FROM_MORNING.indexOf(draft.time)} onChange={(i) => time(FROM_MORNING[i])} off={(i) => ramadan && beforeIftar(FROM_MORNING[i])} style={{ marginTop: 18, marginHorizontal: -4 }} />
    <View style={{ marginVertical: height < 700 ? 6 : 14 }}><SwRow t={tr('After iftar', 'بعد الفطور')} sub={ramadan ? tr('Ramadan mode is on', 'وضع رمضان شغّال') : tr('Ramadan mode is off', 'وضع رمضان طافي')} on={ramadan} onChange={moon} /></View>
    <View style={{ marginHorizontal: -4 }}><Go k={look(draft.sport)} label={tr('Set time', 'اعتمد الوقت')} onPress={() => (router.canGoBack() ? back() : router.replace('/create' as any))} /></View>
  </Sheet>;
}
/* where the places stand on the little map */
const SPOTS = [[60, 150], [222, 64], [262, 260]];
export function Venue() { const { look: only } = useLocalSearchParams<{ look?: string }>(), shut = useShut(only); return shut ? <Shut who={shut} /> : <Places />; }
function Places() {
  const { tr, b } = useL(); const { c } = useTheme(); const all = useWindowDimensions().width, side = all > COLUMN + 48 ? 0 : 24, width = Math.min(all, COLUMN + side * 2); const { look: only, sport: s, at } = useLocalSearchParams<{ look?: string; sport?: SportId; at?: string }>(); /* `sport` and `at`: that place, from the search */ const { draft, setDraft, hosted } = useApp(); const sc = width / 390;
  /* `look` is the session whose place is shown; without it a place is picked for the draft */
  const mine = hosted.find((h) => h.id === only), open = openById(only), sport = only ? (mine ?? open)?.sport ?? (s && SPORT[s] ? s : 'padel') : draft.sport;
  const out = OUT.includes(sport), own = !only && out && draft.meet; /* your own meeting point is the last one, and is saved as -1 */
  const list = !only ? [...VENUES[sport], ...(own ? [spotOf({ sport, venue: -1, meet: own })] : [])] : [mine ? spotOf(mine) : open ? placeOf(open) : placeAt(sport, Number(at) || 0)], last = own ? list.length - 1 : -1;
  const [picked, setV] = useState(only ? 0 : own && draft.venue < 0 ? last : draft.venue), v = list[picked] ? picked : 0;
  const was = useRef(draft.meet); useEffect(() => { if (was.current !== draft.meet) { was.current = draft.meet; if (own) setV(last); } }, [draft.meet]); /* back from typing one in */
  return <Screen title={out ? tr('Meeting point', 'مكان التجمّع') : only ? tr('Location', 'الموقع') : tr('Pick a place', 'اختر المكان')} gap={4} footer={<Go k={look(sport)} label={only ? tr('Directions', 'الاتجاهات') : tr('Use this place', 'اعتمد المكان')} onPress={() => { if (only) maps(list[v]); else { setDraft({ venue: v === last ? -1 : v }); back(); } }} />}>
    <View style={{ width, height: 400 * sc, marginHorizontal: -side, marginTop: -30, direction: 'ltr', overflow: 'hidden' }}>
      <Svg width={width} height={400 * sc} viewBox="0 0 390 400" style={{ position: 'absolute' }}><Path d="M-10 140C90 110 170 190 400 150M70 -10C90 130 40 260 100 420M225 -10L255 420M-10 330C130 300 260 360 400 310M300 160L400 20" stroke={c.trk} strokeWidth={13} strokeLinecap="round" fill="none" /></Svg>
      <View style={{ position: 'absolute', left: 155 * sc, top: 262 * sc, width: 40, height: 40, borderRadius: 20, backgroundColor: c.trk, alignItems: 'center', justifyContent: 'center' }}><View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: c.ink }} /></View><View style={{ position: 'absolute', left: 105 * sc, top: 262 * sc + 44, width: 140 * sc }}><T2 size={15} align="center">{tr('You, Al Malqa', 'أنت، الملقا')}</T2></View>
      {list.map((q, i) => <Glide key={i} x={SPOTS[i][0] * sc} y={SPOTS[i][1] * sc} s={i === v ? 1 : 0.6}><Press label={b(q.name)} on={i === v} onPress={() => setV(i)}>{has(sport) ? <Cro k={sport} size={110} still playKey={i === v} /> : <View style={{ width: 110, height: 110, alignItems: 'center', justifyContent: 'center' }}><View style={{ width: 74, height: 74, borderRadius: 37, backgroundColor: c.ink, alignItems: 'center', justifyContent: 'center' }}><Icon name="pin" size={32} color={c.bg} w={2.6} /></View></View>}</Press></Glide>)}
    </View>
    {list.map((q, i) => <Press key={i} label={b(q.name)} on={i === v} onPress={() => setV(i)} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 74 }}><Radio on={i === v} /><Fill><T2>{b(q.name)}</T2><S>{b(under(q))}</S></Fill></Press>)}
    {only && out && !list[v].link && list[v].meet ? <S style={{ marginTop: 6 }}>{tr(`Maps takes you to ${list[v].name[0]}. The group waits at: ${list[v].meet![0]}.`, `الخرائط توصلك إلى ${list[v].name[1]}، وتلقاهم عند ${list[v].meet![1]}.`)}</S> : null}
    {out && !only ? <Line icon={own ? 'pen' : 'plus'} h={66} t={own ? tr('Change your meeting point', 'عدّل مكان التجمّع') : tr('Add your own meeting point', 'أضف مكان تجمّع من عندك')} sub={tr('Any spot, with its Maps link', 'أي مكان، ومعه رابطه في الخرائط')} onPress={() => go('/meet')} /> : null}
  </Screen>;
}
/** Directions on Google Maps: in its own app if the phone has it, or else in the browser. A typed name without a link is looked up instead. */
export const maps = (p: Place) => { const q = encodeURIComponent(`${p.name[0]}, Riyadh`); Linking.openURL(p.link ?? (p.own ? `https://www.google.com/maps/search/?api=1&query=${q}` : `https://www.google.com/maps/dir/?api=1&destination=${q}`)).catch(() => {}); };
/** Your own meeting point: a name people know it by, and its pin on the map if you have it. */
export function MeetAt() {
  const { tr } = useL(); const { draft, setDraft } = useApp(); const [name, setName] = useState(draft.meet?.name ?? ''), [text, setText] = useState(draft.meet?.link ?? ''); const link = mapLink(text), wrong = !!text.trim() && !link;
  const find = () => Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name.trim() || VENUES[draft.sport][0].name[0]}, Riyadh`)}`).catch(() => {});
  const save = () => { setDraft({ venue: -1, meet: { name: name.trim(), link } }); if (router.canGoBack()) back(); else router.replace('/create' as any); };
  return <Sheet><H size={27}>{tr('Where do you meet?', 'وين نتجمّع؟')}</H>
    <Field value={name} onChangeText={setName} maxLength={40} placeholder={tr('Gate 3, by the parking', 'بوابة ٣، عند المواقف')} accessibilityLabel={tr('Name of the meeting point', 'اسم مكان التجمّع')} style={{ marginTop: 14 }} />
    <Field value={text} onChangeText={setText} autoCapitalize="none" autoCorrect={false} keyboardType="url" placeholder={tr('Maps link, if you have it', 'رابط الخرائط، إذا عندك')} accessibilityLabel={tr('Maps link', 'رابط الخرائط')} style={{ marginTop: 10 }} />
    <Swap id={wrong} style={{ marginTop: 8, marginHorizontal: 8 }}><S>{wrong ? tr('This is not a Maps link', 'هذا مو رابط من الخرائط') : tr('In Maps tap Share, then Copy link', 'في الخرائط اضغط مشاركة، ثم انسخ الرابط')}</S></Swap>
    <Line icon="pin" h={62} t={tr('Find it in Maps', 'دوّره في الخرائط')} onPress={find} />
    <View style={{ marginTop: 8, marginHorizontal: -4 }}><Go k={look(draft.sport)} off={!name.trim() || wrong} label={tr('Meet here', 'نتجمّع هنا')} onPress={save} /></View>
  </Sheet>;
}

/* ================= after booking, after playing ================= */
export function Booked() { const { id } = useLocalSearchParams<{ id?: string }>(), shut = useShut(id); return shut ? <Shut who={shut} /> : <YoureIn />; }
function YoureIn() {
  const { tr, b, n } = useL(); const { id } = useLocalSearchParams<{ id?: string }>(); const s = openById(id) ?? openById('padel-0')!, [sid, on] = useThis(openById(id) ? id! : s.id), q = specOf(s), at = placeOf(s);
  useEffect(() => { const old = pinned(useApp.getState()); if (old) useApp.getState().set(old); const st = useApp.getState(); if (st.joined.includes(sid)) return; if (started(sid)) return router.replace({ pathname: '/session', params: { id: sid } } as any); st.set({ joined: [...st.joined, sid], due: { ...st.due, [sid]: on } }); }, []);
  const ppl = q.p.filter((p) => p[0] === 't').slice(0, 3).map((p) => (p as any)[4] as string), all = [...ppl.slice(0, 1), 'padel', ...ppl.slice(1)], got = Math.min(s.size, s.filled + 1), fit = Math.min(1, useRoom() / 343);
  return <Screen noBack right={<Round icon="close" label={tr('Close', 'إغلاق')} onPress={() => router.dismissTo('/home' as any)} />} footer={<Go k={look(s.sport)} label={tr('Message the group', 'راسل اللي معك')} onPress={() => router.replace({ pathname: '/chat', params: { who: `g-${sid}` } } as any)} />}>
    <Row gap={0} style={{ justifyContent: 'center', alignItems: 'flex-end', direction: 'ltr', marginTop: 8 }}>{all.map((k, i) => <Pop key={i} delay={i * 130}><Cro k={k} face mood="happy" size={(i === 1 || all.length === 1 ? 126 : 78) * fit} /></Pop>)}</Row>
    <View><H size={48} align="center">{tr('You’re in!', PREVIEW ? 'أنت معهم!' : 'تم الحجز!')}</H><T sub size={17} align="center" style={{ marginTop: 2 }}>{PREVIEW ? tr('Saved on this phone. It’s an example session, so nobody was told.', 'انحفظت في جوالك. هذي جلسة مثال، فما وصل خبر لأحد.') : tr(`${q.by[0]} and the crew know you’re coming.`, `${q.by[1]} والشلّة عرفوا إنك جاي.`)}</T></View>
    <Row gap={12}>{has(s.sport) ? <Cro k={s.sport} size={118} style={{ marginStart: -8 }} /> : null}<Fill><T sub>{`${b(SPORT[s.sport])}${tr(', ', '، ')}${b(dayName(on))}`}</T><Num size={42}>{b(s.time)}</Num><T>{got === s.size ? tr('Everyone is in', 'اكتملتوا') : `${n(got)} ${tr('of', 'من')} ${n(s.size)} ${tr('are in', 'منضم')}`}</T><Tag who={s.who} /></Fill></Row>
    <View><Line icon="pin" h={66} t={tr('Directions', 'الاتجاهات')} sub={at.meet ? tr(`To ${at.name[0]}. We meet at: ${at.meet[0]}`, `إلى ${at.name[1]}، والتجمّع عند ${at.meet[1]}`) : b(at.name)} onPress={() => maps(at)} /><Line icon="cal" t={tr('My sessions', 'جلساتي')} onPress={() => go('/mysessions')} /></View>
    <S align="center">{new Date(on).getHours() < 11 ? tr('Can’t make it? Leave the session the night before.', 'ما تقدر تجي؟ انسحب من الليلة اللي قبلها.') : tr('Can’t make it? Leave the session 3 hours before.', 'ما تقدر تجي؟ انسحب قبلها بـ٣ ساعات.')}</S>
  </Screen>;
}
const FEEL: [SportId, any, B][] = [['swim', 'sleep', ['Rough', 'تعبان']], ['gym', 'thinking', ['OK', 'عادي']], ['cycling', 'auto', ['Good', 'حلو']], ['padel', 'happy', ['Great', 'ممتاز']], ['football', 'happy', ['On fire', 'نار']]];
/** What you say about someone after a game, for him and for her. */
export const tagsOf = (she: boolean): B[] => [['On time', she ? 'ملتزمة بالوقت' : 'ملتزم بالوقت'], ['Good spotter', she ? 'تساعدك بالتمرين' : 'يساعدك بالتمرين'], ['Motivating', she ? 'تحمّس' : 'يحمّس'], ['Knows the moves', she ? 'فاهمة التمارين' : 'فاهم التمارين'], ['Fair player', she ? 'لعبها نظيف' : 'لعبه نظيف'], ['Fun', she ? 'رايقة' : 'رايق']];
export function Done() { const { id } = useLocalSearchParams<{ id?: string }>(), shut = useShutFirst(id); return shut ? <Shut who={shut} /> : <Rate />; }
function Rate() {
  const five = useCell(5, 70);
  const { tr, b, n, of } = useL(); const { id } = useLocalSearchParams<{ id?: string }>(); const s = openById(id) ?? openById('padel-0')!, [sid, on] = useThis(openById(id) ? id! : s.id), q = specOf(s); const by = Object.entries(NAME).find(([, v]) => v[0] === q.by[0])?.[0] ?? 'saud', bk = { saud: 'tennis', mishal: 'basketball', turki: 'cycling', faisal: 'football', noura: 'running', reem: 'gym', you: 'padel' }[by] as SportId;
  const { crew, toggle, set, joined, past } = useApp(), [at] = useState(Math.min(Date.now(), on)) /* it counts on the day it was played */, days = daysPlayed([...past, { at }]); const [p, setP] = useState(0), [f, setF] = useState(3), [tags, setTags] = useState<number[]>([0]), [add, setAdd] = useState(true);
  const end = () => { if (add && !crew.includes(by)) toggle('crew', by); set({ past: [{ id: s.id, at }, ...past].sort((x, y) => y.at - x.at), joined: joined.filter((x) => x !== sid) }); router.dismissTo('/home' as any); };
  return <Screen x footer={p ? <Go k={bk} label={tr('Done', 'تم')} onPress={end} /> : <Go k={FEEL[f][0]} label={tr('Next', 'التالي')} onPress={() => setP(1)} />}>
    <Pop k={`${p}${f}`} style={{ alignItems: 'center', marginTop: -14 }}><Cro key={p} k={p ? bk : FEEL[f][0]} face mood={p ? (tags.length > 1 ? 'happy' : 'listening') : FEEL[f][1]} size={184} /></Pop>
    {p === 0 ? <><View><H size={36} align="center">{tr('How did it feel?', 'كيف كانت؟')}</H><T sub align="center">{`${b(SPORT[s.sport])} ${tr('with', 'مع')} ${b(q.by)} ${tr('and the crew', 'والشلّة')}`}</T></View>
      <Row gap={0} between style={{ ...five.row, direction: 'ltr', alignItems: 'flex-start' }}>{FEEL.map(([k, m, t], i) => <Pick key={i} k={k} face mood={m} size={five.size} ts={14} tick={false} on={f === i} label={b(t)} onPress={() => setF(i)} style={{ flex: 1 }} />)}</Row>
      <Row gap={4} style={{ marginTop: 10 }}><Fact align="center" size={42} v={n(lasts(s.sport, s))} t={tr('minutes', 'دقيقة')} /><Fact align="center" size={42} v={n(days)} t={of(days, ['day played', 'days played'], ['يوم لعب', 'أيام لعب', 'أيام لعب', 'يوم لعب'])} /><Fact align="center" size={42} v={`+${n(40)}`} t={tr('points', 'نقطة')} /></Row>
      <S align="center">{tr('4 sessions in a month unlock 20% off at partners', '٤ جلسات بالشهر تفتح لك خصم ٢٠٪ عند الشركاء')}</S></>
      : <Pop from="up" style={{ gap: 22 }}><H size={36} align="center">{tr(`How was ${q.by[0]}?`, `${isWoman(by) ? 'كيف كانت' : 'كيف كان'} ${q.by[1]}؟`)}</H><Row wrap style={{ justifyContent: 'center' }}>{tagsOf(isWoman(by)).map((x, i) => (i === 1 || i === 3) && s.sport !== 'gym' ? null : <Chip key={i} label={b(x)} on={tags.includes(i)} onPress={() => setTags(tags.includes(i) ? tags.filter((t) => t !== i) : [...tags, i])} />)}</Row><SwRow t={tr(`Add ${q.by[0]} to your crew`, `أضف ${q.by[1]} لشلّتك`)} on={add} onChange={setAdd} /></Pop>}
  </Screen>;
}
