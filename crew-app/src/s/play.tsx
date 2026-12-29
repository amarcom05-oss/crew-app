import { useEffect, useState } from 'react';
import { Linking, Platform, Share, useWindowDimensions, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { router, useLocalSearchParams } from 'expo-router';
import { B, DAYS, LEVELS, MAIN, MORE, NAME, openById, openFor, SHORT, SPECS, SPORT, SportId, TIMES, VENUES } from '@/data';
import { Icon } from '@/icons';
import { PREVIEW, useApp, useL } from '@/store';
import { LIGHT, useTheme } from '@/theme';
import { back, Chip, Cro, Dot, Fact, Field, Fill, Foot, Glide, Go, go, Grid, H, Line, Num, Pick, Pop, Press, Pulse, Radio, Round, Row, S, Screen, Seat, Seg, Sheet, Stepper, Strip, SwRow, T, T2, useStage, Next } from '@/kit';

const has = (k: string) => MAIN.includes(k as SportId);
const look = (k: string) => (has(k) ? k : 'gym');

/* ================= pick a game ================= */
export function Sports() {
  const { tr, b, n } = useL(); const open = (k: SportId) => go('/sportlist', { sport: k });
  return <Screen gap={12}>
    <H size={35}>{tr('What are we playing tonight?', 'وش نلعب الليلة؟')}</H>
    <Press label={b(SPORT.padel)} onPress={() => open('padel')} style={{ flexDirection: 'row', alignItems: 'center', minHeight: 180 }}><Fill><Num size={46}>{b(SPORT.padel)}</Num><T sub>{`${n(openFor('padel').length)} ${tr('sessions tonight', 'جلسات الليلة')}`}</T></Fill><Cro k="padel" size={172} still style={{ marginEnd: -10 }} /></Press>
    <Grid cols={4} gap={10} style={{ marginHorizontal: -8 }}>{MAIN.slice(1).map((k) => <Press key={k} label={b(SPORT[k])} onPress={() => open(k)} style={{ alignItems: 'center' }}><Cro k={k} size={86} still /><T2 size={15} align="center" lines={1}>{b(SHORT[k] ?? SPORT[k])}</T2><S align="center">{n(openFor(k).length)}</S></Press>)}</Grid>
    <View style={{ gap: 8 }}><S>{tr('More sports', 'رياضات أكثر')}</S><Row wrap>{MORE.map((k) => <Chip key={k} size={15} label={b(SHORT[k] ?? SPORT[k])} onPress={() => open(k)} />)}</Row></View>
  </Screen>;
}
export function SportList() {
  const { tr, b, n } = useL(); const { sport } = useLocalSearchParams<{ sport?: SportId }>(); const k: SportId = sport && SPORT[sport] ? sport : 'padel'; const { setDraft, joined, level } = useApp();
  const all = openFor(k); const [day, setDay] = useState(all[0]?.day ?? 0); const [mine, setMine] = useState(false);
  const list = all.filter((x) => x.day === day && (!mine || typeof x.level === 'string' || x.level[0] !== 'Strong' || level === 2));
  return <Screen gap={14} footer={<Go k={look(k)} label={tr('Start your own session', 'سوّ جلستك')} onPress={() => { setDraft({ sport: k }); go('/create'); }} />}>
    <Row between style={{ minHeight: 150 }}><Fill><H size={40}>{b(SPORT[k])}</H><T sub>{list.length === 1 ? tr('1 session near you', 'جلسة وحدة قريبة منك') : `${n(list.length)} ${tr('sessions near you', 'جلسات قريبة منك')}`}</T></Fill>{has(k) ? <Cro k={k} size={156} style={{ marginEnd: -14 }} /> : null}</Row>
    <Strip gap={6}>{[tr('Tonight', 'الليلة'), tr('Tomorrow', 'بكرة'), tr('Weekend', 'الويكند')].map((x, i) => <Chip key={i} size={15} label={x} on={day === i} onPress={() => setDay(i)} />)}<Chip size={15} label={tr('My level', 'مستواي')} on={mine} onPress={() => setMine(!mine)} /></Strip>
    {list.map((x) => { const isIn = joined.includes(x.id), got = Math.min(x.size, x.filled + (isIn ? 1 : 0)), left = x.size - got; return (
      <Press key={x.id} label={b(x.time)} onPress={() => go('/session', { id: x.id })} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 116 }}>
        <Fill><Num size={38}>{b(x.time)}</Num><T>{b(x.where)}</T><S>{`${b(x.about)}${tr(', ', '، ')}${b(x.level)}`}</S></Fill>
        <View style={{ alignItems: 'center', gap: 6 }}><Chip label={isIn ? tr('You’re in', 'أنت معهم') : left === 1 ? tr('1 left', 'باقي ١') : tr('Join', 'انضم')} on={!isIn && left !== 1} light={!isIn && left === 1 ? look(k) : undefined} /><S align="center">{`${n(got)} ${tr('of', 'من')} ${n(x.size)}`}</S></View>
      </Press>); })}
    {!list.length ? <View style={{ alignItems: 'center', paddingTop: 20, gap: 4 }}><Cro k="padel" face mood="thinking" size={150} /><T2 size={19} align="center">{tr('Nothing here yet', 'ما فيه شي للحين')}</T2><T sub align="center">{tr('Start one, people will come.', 'سوّ وحدة وبيجونك.')}</T></View> : null}
  </Screen>;
}

/* ================= the session: the court, and your place on it ================= */
export function Session() {
  const { tr, b, n } = useL(); const { c } = useTheme(); const sc = useStage(); const { id } = useLocalSearchParams<{ id?: string }>(); const { joined, toggle, hosted, set, spots, name } = useApp();
  const host = hosted.find((h) => h.id === id), s = openById(id) ?? openById('padel-0')!; const k = host ? host.sport : s.sport, q0 = SPECS[k];
  const isIn = !!host || joined.includes(s.id), size = host ? host.players : s.size;
  // small games: only as many people on the court as have really joined
  let taken = 0; const cap = host ? 0 : s.size <= 4 ? s.filled : 99;
  let pins = q0.p.map((p) => { if (p[0] !== 't') return p; if (++taken <= cap) return p; return ['s', p[1], p[2], '' as any, -1] as any; });
  const first = pins.findIndex((p) => p[0] === 's'); const [sel, setSel] = useState<number>(spots[host ? host.id : s.id] ?? first); const at = pins[sel]?.[0] === 's' ? sel : first;
  const roleAt = (i: number) => { const r = pins[i]?.[0] === 's' ? (pins[i] as any)[4] : -1; return r >= 0 ? r : q0.r?.[3] ?? 0; };
  const [role, setRole] = useState<number>(roleAt(at)); const fixed = ['football', 'basketball', 'volleyball', 'stretch'].includes(k); const free = (r: number) => pins.some((p) => p[0] === 's' && (p as any)[4] === r);
  if (k === 'padel' && !host && s.id === 'padel-0' && role === 1) pins = pins.map((p, i) => (i === 0 ? [p[0], p[1], 150, p[3], (p as any)[4]] : i === 1 ? [p[0], p[1], 58, p[3], (p as any)[4]] : p)) as any;
  const got = host ? 1 : Math.min(size, s.filled + (isIn ? 1 : 0)), full = !isIn && s.filled >= s.size, crowd = pins.filter((p) => p[0] !== 'm').length > 7, W = (crowd ? 54 : 66) * sc;
  const time: B = host ? TIMES[host.time] : s.time, day: B | string = host ? DAYS[host.day] : s.id.endsWith('-0') ? q0.t : [tr('Tonight', 'Tonight'), 'x'] as any, dd = host || s.id.endsWith('-0') ? b(day as B) : [tr('Tonight', 'الليلة'), tr('Tomorrow', 'بكرة'), tr('Weekend', 'الويكند')][s.day];
  const share = () => Share.share({ message: tr(`${SPORT[k][0]}, ${time[0]}. Join me on cro`, `${SPORT[k][1]}، ${time[1]}. انضم لي في كرو`) + (PREVIEW ? tr(' (Just an example, not a real game)', ' (مثال بس، مو لعبة حقيقية)') : '') }).catch(() => {});
  const pickRole = (r: number) => { if (host || isIn || (fixed && !free(r))) return; setRole(r); const i = pins.findIndex((p) => p[0] === 's' && (p as any)[4] === r); if (i >= 0) setSel(i); };
  const footer = host ? <Foot red sub={tr('Cancel session', 'ألغِ الجلسة')} onSub={() => { set({ hosted: hosted.filter((h) => h.id !== host.id) }); router.navigate('/home' as any); }}><Go k={look(k)} label={tr('Invite your crew', 'ادعُ شلّتك')} onPress={share} /></Foot>
    : isIn ? <Foot sub={tr('Session over? Rate it', 'خلصت الجلسة؟ قيّمها')} onSub={() => go('/done', { id: s.id })}><Chip label={tr('Leave session', 'انسحب من الجلسة')} onPress={() => toggle('joined', s.id)} style={{ minHeight: 58, borderRadius: 29 }} /></Foot>
      : <Go k={look(k)} off={full} label={full ? tr('Session is full', 'الجلسة مكتملة') : s.size - s.filled === 1 ? b(q0.cta) : k === 'padel' ? tr('Take this spot', 'خذ هالمكان') : b(q0.cta)} onPress={() => { set({ spots: { ...spots, [s.id]: at } }); router.push({ pathname: '/booked', params: { id: s.id } } as any); }} />;
  return (
    <Screen gap={16} right={<Round icon="share" label={tr('Share', 'مشاركة')} onPress={share} />} footer={footer}>
      <Row between style={{ minHeight: 92 }}><Fill><H size={37}>{b(SPORT[k])}</H><S>{host ? b(VENUES[host.venue].name) : s.id.endsWith('-0') ? b(q0.w) : b(s.where)}</S></Fill>{has(k) ? <Cro k={k} size={102} style={{ marginEnd: -8 }} /> : null}</Row>
      <View style={{ width: 342 * sc, height: q0.H * sc, alignSelf: 'center', direction: 'ltr' }}>
        <Svg width={342 * sc} height={q0.H * sc} viewBox={`0 0 342 ${q0.H}`} style={{ position: 'absolute', overflow: 'visible' } as any}>{[...q0.g].sort((x, y) => (x[1] ?? 0) - (y[1] ?? 0)).map((g, i) => <Path key={i} d={g[0]} fill="none" stroke={g[1] ? LIGHT[look(k)][0] : c.dot} strokeWidth={g[1] ? 3 : 2.5} strokeLinecap="round" strokeLinejoin="round" />)}</Svg>
        {pins.map((p, i) => {
          const x = p[1] * sc, y = p[2] * sc;
          if (p[0] === 'o') return host ? null : <View key={i} style={{ position: 'absolute', left: x - 9, top: y - 9, width: 18, height: 18, borderRadius: 9, backgroundColor: c.dot }} />;
          if (p[0] === 'm') return <View key={i} style={{ position: 'absolute', left: x - 65, top: y - 11, width: 130 }}><S size={14} align="center">{b(p[3] as B)}</S></View>;
          if (p[0] === 's' && i !== at) return <Press key={i} label={p[3] ? b(p[3] as B) : tr('Free spot', 'مكان فاضي')} disabled={isIn} onPress={() => { setSel(i); setRole(roleAt(i)); }} style={{ position: 'absolute', left: x - 45, top: y - W * 0.5, width: 90, alignItems: 'center', opacity: 1 }}><Pulse><Seat size={W * 0.86} strong><Icon name="plus" size={18} w={3} /></Seat></Pulse>{p[3] ? <T2 size={14} align="center">{b(p[3] as B)}</T2> : null}</Press>;
          if (p[0] === 's') return null;
          return <Glide key={i} x={x - 45} y={y - W * 0.58} style={{ width: 90, alignItems: 'center' }}><Cro k={(p as any)[4]} face size={W} />{p[3] ? <T2 size={14} align="center" style={{ marginTop: -3 }}>{b(p[3] as any)}</T2> : null}</Glide>;
        })}
        {pins[at]?.[0] === 's' && !full ? <Glide x={pins[at][1] * sc - 45} y={pins[at][2] * sc - W * 0.58} style={{ width: 90, alignItems: 'center' }}><Cro k="padel" face mood="happy" size={W} /><T2 size={14} align="center" style={{ marginTop: -3 }}>{name || b(NAME.you)}</T2></Glide> : null}
      </View>
      {!isIn && pins.filter((p) => p[0] === 's').length > 1 ? <S align="center">{tr('Tap a free spot to take it', 'اضغط على مكان فاضي عشان تاخذه')}</S> : null}
      <Row between><Fill><T2 size={24}>{`${dd}${tr(', ', '، ')}${b(time)}`}</T2><S>{host ? tr('Pay at the desk', 'الدفع عند الاستقبال') : s.id.endsWith('-0') ? b(q0.du) : b(s.about)}</S></Fill><Round icon="pin" label={tr('Location', 'الموقع')} onPress={() => go('/venue', { look: 1 })} /></Row>
      {q0.r ? <View style={{ gap: 8 }}><View><S>{b(q0.r[0])}</S><T2 size={24}>{b(q0.r[2][role] ?? q0.r[2][0])}</T2></View><Seg items={q0.r[1].map((x) => b(x as any))} value={role} onChange={pickRole} /></View> : null}
      <Row wrap gap={26}><Row gap={8} style={{ alignItems: 'baseline' }}><Num size={38} ltr style={{ top: 0 }}>{`${n(got)}/${n(size)}`}</Num><S>{tr('in', 'منضم')}</S></Row>{q0.x.map(([v, t], i) => <Row key={i} gap={8} style={{ alignItems: 'baseline' }}><Num size={30} style={{ top: 0 }}>{b(v as any)}</Num><S>{b(t)}</S></Row>)}</Row>
      <Row wrap>{[host ? b(LEVELS[host.level]) : b(s.level), ...q0.c.map((x) => b(x as any))].map((x, i) => <Chip key={i} size={15} label={x} />)}</Row>
      <View><Row between><T2>{tr('Good to know', 'معلومات مهمة')}</T2><S>{host ? tr('from you', 'منك') : `${tr('from', 'من')} ${b(q0.by)}`}</S></Row>{(host ? [host.note || tr('Pay at the desk.', 'الدفع عند الاستقبال.')] : q0.no.map(b)).map((x, i) => <T key={i} style={{ marginTop: 6 }}>{x}</T>)}</View>
    </Screen>
  );
}

/* ================= make one ================= */
export function SportStrip({ v, set }: { v: SportId; set: (k: SportId) => void }) { const { b } = useL(); return <Strip gap={4}>{MAIN.map((k) => <Pick key={k} k={k} size={76} ts={14} on={v === k} label={b(SHORT[k] ?? SPORT[k])} onPress={() => set(k)} style={{ width: 80 }} />)}{MORE.map((k) => <Chip key={k} size={15} on={v === k} label={b(SHORT[k] ?? SPORT[k])} onPress={() => set(k)} />)}</Strip>; }
export function Create() {
  const { tr, b } = useL(); const { draft, setDraft, hosted, set } = useApp(); const v = VENUES[draft.venue];
  const post = () => { const id = `h${Date.now()}`; set({ hosted: [...hosted, { id, ...draft }], draft: { ...draft, note: '' } }); router.replace({ pathname: '/session', params: { id } } as any); };
  const Half = ({ t, x }: { t: string; x: string }) => <Press label={t} onPress={() => go('/time')} style={{ flex: 1, minHeight: 70, justifyContent: 'center' }}><S>{t}</S><Num size={32}>{x}</Num></Press>;
  return <Screen x title={tr('New session', 'جلسة جديدة')} gap={14} footer={<Go k={look(draft.sport)} label={tr('Post session', 'انشر الجلسة')} onPress={post} />}>
    <SportStrip v={draft.sport} set={(k) => setDraft({ sport: k })} />
    <Row gap={12}><Half t={tr('Day', 'اليوم')} x={b(DAYS[draft.day])} /><Half t={tr('Time', 'الوقت')} x={b(TIMES[draft.time])} /><Next /></Row>
    <Line icon="pin" h={66} t={b(v.name)} sub={b(v.sub)} onPress={() => go('/venue')} />
    <Row between><Fill><T2>{tr('Players', 'اللاعبين')}</T2><S>{tr('Including you', 'وأنت منهم')}</S></Fill><Stepper v={draft.players} set={(x) => setDraft({ players: x })} min={2} max={22} /></Row>
    <View style={{ gap: 8 }}><S>{tr('Level', 'المستوى')}</S><Seg items={LEVELS.map(b)} value={draft.level} onChange={(i) => setDraft({ level: i as any })} /></View>
    <View style={{ gap: 8 }}><S>{tr('Note for everyone', 'ملاحظة للجميع')}</S><Field value={draft.note} onChangeText={(t) => setDraft({ note: t })} placeholder={tr('If it rains we move indoors.', 'إذا مطرت نروح للملعب الداخلي.')} accessibilityLabel={tr('Note for everyone', 'ملاحظة للجميع')} /></View>
    <Row gap={8}><Dot /><S>{PREVIEW ? tr('Only you see it in this preview', 'ما يشوفها غيرك في النسخة التجريبية') : tr('Everyone nearby will see it', 'يطلع لكل اللي قريبين')}</S></Row>
  </Screen>;
}
export function Time() {
  const { tr, b } = useL(); const { c } = useTheme(); const { draft, setDraft, ramadan, set } = useApp();
  return <Sheet><H size={27}>{tr('Pick a time', 'اختر الوقت')}</H>
    <Row wrap gap={6} style={{ marginTop: 14 }}>{DAYS.map((d, i) => <Chip key={i} size={15} label={b(d)} on={draft.day === i} onPress={() => setDraft({ day: i })} style={{ paddingHorizontal: 14 }} />)}</Row>
    <Grid cols={3} gap={8} style={{ marginTop: 18, marginHorizontal: -4 }}>{TIMES.map((x, i) => { const on = draft.time === i; return <Press key={i} label={b(x)} on={on} onPress={() => setDraft({ time: i })} style={{ marginHorizontal: 4, height: 62, borderRadius: 28, backgroundColor: on ? c.ink : c.card, alignItems: 'center', justifyContent: 'center' }}><T2 align="center" color={on ? c.bg : c.ink}>{b(x)}</T2></Press>; })}</Grid>
    <View style={{ marginVertical: 14 }}><SwRow t={tr('After iftar', 'بعد الفطور')} sub={ramadan ? tr('Ramadan mode is on', 'وضع رمضان شغّال') : tr('Ramadan mode is off', 'وضع رمضان طافي')} on={ramadan} onChange={(v) => set({ ramadan: v })} /></View>
    <View style={{ marginHorizontal: -4 }}><Go k={look(draft.sport)} label={tr('Set time', 'اعتمد الوقت')} onPress={() => (router.canGoBack() ? back() : router.replace('/create' as any))} /></View>
  </Sheet>;
}
export function Venue() {
  const { tr, b } = useL(); const { c } = useTheme(); const { width } = useWindowDimensions(); const { look: only } = useLocalSearchParams<{ look?: string }>(); const { draft, setDraft } = useApp(); const [v, setV] = useState(only ? 0 : draft.venue); const sc = width / 390;
  return <Screen title={only ? tr('Location', 'الموقع') : tr('Pick a place', 'اختر المكان')} gap={4} footer={<Go label={only ? tr('Directions', 'الاتجاهات') : tr('Use this place', 'اعتمد المكان')} onPress={() => { if (only) maps(VENUES[v].name[0]); else { setDraft({ venue: v }); back(); } }} />}>
    <View style={{ width, height: 400 * sc, marginHorizontal: -24, marginTop: -30, direction: 'ltr', overflow: 'hidden' }}>
      <Svg width={width} height={400 * sc} viewBox="0 0 390 400" style={{ position: 'absolute' }}><Path d="M-10 140C90 110 170 190 400 150M70 -10C90 130 40 260 100 420M225 -10L255 420M-10 330C130 300 260 360 400 310M300 160L400 20" stroke={c.trk} strokeWidth={13} strokeLinecap="round" fill="none" /></Svg>
      <View style={{ position: 'absolute', left: 155 * sc, top: 262 * sc, width: 40, height: 40, borderRadius: 20, backgroundColor: c.trk, alignItems: 'center', justifyContent: 'center' }}><View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: c.ink }} /></View><View style={{ position: 'absolute', left: 105 * sc, top: 262 * sc + 44, width: 140 * sc }}><T2 size={15} align="center">{tr('You, Al Malqa', 'أنت، الملقا')}</T2></View>
      {VENUES.map((q, i) => <Glide key={i} x={q.x * sc} y={q.y * sc} s={i === v ? 1 : 0.6}><Press label={b(q.name)} on={i === v} onPress={() => setV(i)}><Cro k="padel" size={110} still playKey={i === v} /></Press></Glide>)}
    </View>
    {VENUES.map((q, i) => <Press key={i} label={b(q.name)} on={i === v} onPress={() => setV(i)} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 74 }}><Radio on={i === v} /><Fill><T2>{b(q.name)}</T2><S>{b(q.sub)}</S></Fill></Press>)}
  </Screen>;
}
export function maps(place: string) { const q = encodeURIComponent(`${place}, Riyadh`); Linking.openURL(Platform.OS === 'ios' ? `http://maps.apple.com/?q=${q}` : `geo:0,0?q=${q}`).catch(() => Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${q}`).catch(() => {})); }

/* ================= after booking, after playing ================= */
export function Booked() {
  const { tr, b, n } = useL(); const { id } = useLocalSearchParams<{ id?: string }>(); const s = openById(id) ?? openById('padel-0')!, q = SPECS[s.sport];
  useEffect(() => { const st = useApp.getState(); if (!st.joined.includes(s.id)) st.set({ joined: [...st.joined, s.id] }); }, []);
  const ppl = q.p.filter((p) => p[0] === 't').slice(0, 3).map((p) => (p as any)[4] as string), all = [...ppl.slice(0, 1), 'padel', ...ppl.slice(1)], got = Math.min(s.size, s.filled + 1);
  return <Screen noBack right={<Round icon="close" label={tr('Close', 'إغلاق')} onPress={() => router.navigate('/home' as any)} />} footer={<Go k={look(s.sport)} label={tr('Open crew chat', 'افتح محادثة الشلّة')} onPress={() => router.replace({ pathname: '/chat', params: { who: 'g-padel', title: s.sport === 'padel' ? '' : s.sport } } as any)} />}>
    <Row gap={0} style={{ justifyContent: 'center', alignItems: 'flex-end', direction: 'ltr', marginTop: 8 }}>{all.map((k, i) => <Pop key={i} delay={i * 130}><Cro k={k} face mood="happy" size={i === 1 || all.length === 1 ? 126 : 78} /></Pop>)}</Row>
    <View><H size={48} align="center">{tr('You’re in!', PREVIEW ? 'أنت معهم!' : 'تم الحجز!')}</H><T sub size={17} align="center" style={{ marginTop: 2 }}>{PREVIEW ? tr('This is an example game. No court is booked and nobody was told.', 'هذي لعبة تجريبية، ما انحجز ملعب ولا وصل خبر لأحد.') : tr(`${q.by[0]} and the crew know you’re coming.`, `${q.by[1]} والشلّة عرفوا إنك جاي.`)}</T></View>
    <Row gap={12}>{has(s.sport) ? <Cro k={s.sport} size={118} style={{ marginStart: -8 }} /> : null}<Fill><T sub>{b(SPORT[s.sport])}</T><Num size={42}>{b(s.time)}</Num><T>{got === s.size ? tr('Everyone is in', 'اكتملتوا') : `${n(got)} ${tr('of', 'من')} ${n(s.size)} ${tr('are in', 'منضم')}`}</T></Fill></Row>
    <View><Line icon="pin" t={tr('Directions', 'الاتجاهات')} onPress={() => maps(s.where[0].split(',')[0])} /><Line icon="cal" t={tr('My sessions', 'جلساتي')} onPress={() => go('/mysessions')} /></View>
    <S align="center">{tr('Can’t make it? Cancel 3 hours before.', 'ما تقدر تجي؟ اعتذر قبلها بـ٣ ساعات.')}</S>
  </Screen>;
}
const FEEL: [SportId, any, B][] = [['swim', 'sleep', ['Rough', 'تعبان']], ['gym', 'thinking', ['OK', 'عادي']], ['cycling', 'auto', ['Good', 'حلو']], ['padel', 'happy', ['Great', 'ممتاز']], ['football', 'happy', ['On fire', 'نار']]];
const TAGS: B[] = [['On time', 'ملتزم بالوقت'], ['Good spotter', 'سبوتر ممتاز'], ['Motivating', 'يحمّس'], ['Knows the moves', 'فاهم التمارين'], ['Fair player', 'لعبه نظيف'], ['Fun', 'رايق']];
export function Done() {
  const { tr, b, n } = useL(); const { id } = useLocalSearchParams<{ id?: string }>(); const s = openById(id) ?? openById('padel-0')!, q = SPECS[s.sport]; const by = Object.entries(NAME).find(([, v]) => v[0] === q.by[0])?.[0] ?? 'saud', bk = { saud: 'tennis', mishal: 'basketball', turki: 'cycling', faisal: 'football', noura: 'running', reem: 'gym', you: 'padel' }[by] as SportId;
  const { crew, toggle, streak, set, joined } = useApp(); const [p, setP] = useState(0), [f, setF] = useState(3), [tags, setTags] = useState<number[]>([0]), [add, setAdd] = useState(true);
  const end = () => { if (add && !crew.includes(by)) toggle('crew', by); set({ streak: streak + 1, joined: joined.filter((x) => x !== s.id) }); router.navigate('/home' as any); };
  return <Screen x footer={p ? <Go k={bk} label={tr('Done', 'تم')} onPress={end} /> : <Go k={FEEL[f][0]} label={tr('Next', 'التالي')} onPress={() => setP(1)} />}>
    <Pop k={`${p}${f}`} style={{ alignItems: 'center', marginTop: -14 }}><Cro key={p} k={p ? bk : FEEL[f][0]} face mood={p ? (tags.length > 1 ? 'happy' : 'listening') : FEEL[f][1]} size={184} /></Pop>
    {p === 0 ? <><View><H size={36} align="center">{tr('How did it feel?', 'كيف كانت؟')}</H><T sub align="center">{`${b(SPORT[s.sport])} ${tr('with', 'مع')} ${b(q.by)} ${tr('and the crew', 'والشلّة')}`}</T></View>
      <Row gap={0} between style={{ marginHorizontal: -10, direction: 'ltr', alignItems: 'flex-start' }}>{FEEL.map(([k, m, t], i) => <Pick key={i} k={k} face mood={m} size={70} ts={14} tick={false} on={f === i} label={b(t)} onPress={() => setF(i)} style={{ flex: 1 }} />)}</Row>
      <Row gap={4} style={{ marginTop: 10 }}><Fact align="center" size={42} v={n(90)} t={tr('minutes', 'دقيقة')} /><Fact align="center" size={42} v={n(streak + 1)} t={tr('day streak', 'يوم متتالي')} /><Fact align="center" size={42} v={`+${n(40)}`} t={tr('points', 'نقطة')} /></Row>
      <S align="center">{tr('1 more session unlocks 20% off at partners', 'جلسة وحدة وينفتح خصم ٢٠٪ عند الشركاء')}</S></>
      : <Pop from="up" style={{ gap: 22 }}><H size={36} align="center">{tr(`How was ${q.by[0]}?`, `كيف كان ${q.by[1]}؟`)}</H><Row wrap style={{ justifyContent: 'center' }}>{TAGS.map((x, i) => <Chip key={i} label={b(x)} on={tags.includes(i)} onPress={() => setTags(tags.includes(i) ? tags.filter((t) => t !== i) : [...tags, i])} />)}</Row><SwRow t={tr(`Add ${q.by[0]} to your crew`, `أضف ${q.by[1]} لشلّتك`)} on={add} onChange={setAdd} /></Pop>}
  </Screen>;
}
