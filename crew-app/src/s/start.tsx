import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Animated, Easing, Image, PanResponder, Pressable, useWindowDimensions, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { router, useLocalSearchParams } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ahead, B, fits, hostAr, ONLY, GYMS, LEVELS, MAIN, Me, MORE, SHORT, SPORT, SportId, WEEK, yours } from '@/data';
import { Icon } from '@/icons';
import { dropPhoto, dropPhotos, photoAt, PREVIEW, Slot, useApp, useL } from '@/store';
import { LIGHT, useTheme } from '@/theme';
import { Seen } from '@/cro';
import { back, buzz, Chip, Cro, Dot, Field, Fill, Foot, Glide, Glow, Go, go, Grow, Grid, H, Line, Logo, Num, OneOf, Pick, Pop, Press, Row, S, Screen, Seat, Seg, SwRow, T, T2, Sheet, TextBtn, useCell, useLoop, usePad, useRoom, useStage, useType } from '@/kit';
import { Text } from 'react-native';

const L = (a: string, b: string): B => [a, b];
export function Steps({ i }: { i: number }) { const { c } = useTheme(); return <Row gap={6}>{[1, 2, 3, 4].map((k) => <View key={k} style={{ width: k === i ? 28 : 8, height: 8, borderRadius: 4, backgroundColor: k <= i ? c.ink : c.dot }} />)}</Row>; }

/* ================= Welcome: they need one more ================= */
type Game = { k: SportId; l: [string, number?][]; p: [SportId, number, number][]; s: [number, number]; o: [number, number]; h: B; t: B };
const GAMES: Game[] = [
  { k: 'padel', l: [['M10 92H332M10 282H332M171 92V282'], ['M56 10H286a46 46 0 0 1 46 46V318a46 46 0 0 1 -46 46H56a46 46 0 0 1 -46 -46V56a46 46 0 0 1 46 -46z', 1], ['M0 187H342', 1]], p: [['tennis', 90, 51], ['basketball', 252, 51], ['cycling', 90, 325]], s: [252, 325], o: [0, -84], h: L('They need one more', 'ناقصهم واحد'), t: L('Padel at Al Malqa, 7:30 tonight. The empty spot is yours.', 'بادل في الملقا، ٧:٣٠ الليلة. والمكان الفاضي لك.') },
  { k: 'football', l: [['M106 364a65 65 0 0 1 130 0'], ['M56 10H286a46 46 0 0 1 46 46V318a46 46 0 0 1 -46 46H56a46 46 0 0 1 -46 -46V56a46 46 0 0 1 46 -46z', 1], ['M96 10V70a14 14 0 0 0 14 14H232a14 14 0 0 0 14-14V10', 1]], p: [['football', 171, 62], ['running', 70, 152], ['gym', 272, 152], ['tennis', 105, 268]], s: [237, 268], o: [-6, 96], h: L('Five a side, four came', 'خماسي، وجو أربعة'), t: L('Al Nakheel, 9:00 tonight. Someone has to take the left.', 'النخيل، ٩:٠٠ الليلة. نبي أحد يمسك اليسار.') },
  { k: 'running', l: [['M40 350C40 270 300 290 300 200S60 150 60 30', 1]], p: [['running', 82, 72], ['basketball', 150, 158], ['cycling', 98, 296]], s: [272, 232], o: [-84, 14], h: L('Room for one more', 'فيه مكان بين العدّائين'), t: L('Wadi Hanifa, 5:45 am. Five easy kilometres together.', 'وادي حنيفة، ٥:٤٥ الصبح. خمسة كيلو على هونكم.') },
  { k: 'basketball', l: [['M116 10V130H226V10M116 130a55 55 0 0 0 110 0M36 14V80a135 150 0 0 0 270 0V14'], ['M56 10H286a46 46 0 0 1 46 46V318a46 46 0 0 1 -46 46H56a46 46 0 0 1 -46 -46V56a46 46 0 0 1 46 -46z', 1], ['M157 54a14 14 0 1 0 28 0a14 14 0 1 0 -28 0', 1]], p: [['basketball', 171, 312], ['football', 70, 236]], s: [272, 236], o: [-10, 92], h: L('They’re one short', 'ثلاثة ضد ثلاثة، تقريبًا'), t: L('King Fahd Sports City, 8:30. Winners stay on.', 'مدينة الملك فهد الرياضية، ٨:٣٠. والفايز يكمّل.') },
  { k: 'gym', l: [['M36 118V256M306 118V256M8 187H36M306 187H334'], ['M66 187H276', 1], ['M66 80V294M276 80V294', 1]], p: [['gym', 118, 176]], s: [226, 176], o: [0, 118], h: L('Reem needs a spotter', 'ريم تبي أحد يسندها'), t: L('Fitness Time, 8:00 tonight. It’s leg day.', 'فتنس تايم، ٨:٠٠ الليلة. اليوم تمرين أرجل.') },
];
/** Court lines that draw themselves in. */
export function Lines({ l, k, w, h, sc, id }: { l: [string, number?][]; k: string; w: number; h: number; sc: number; id: string | number }) {
  const { c } = useTheme(); const a = useRef(new Animated.Value(0)).current;
  useEffect(() => { a.setValue(0); Animated.timing(a, { toValue: 1, duration: 480, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start(); }, [id]);
  return <Animated.View pointerEvents="none" style={{ position: 'absolute', left: 0, top: 0, opacity: a, transform: [{ scale: a.interpolate({ inputRange: [0, 1], outputRange: [0.96, 1] }) }] }}><Svg width={w * sc} height={h * sc} viewBox={`0 0 ${w} ${h}`}>{l.map((p, i) => <Path key={i} d={p[0]} fill="none" stroke={p[1] ? LIGHT[k][0] : c.dot} strokeWidth={p[1] ? 3 : 2.5} strokeLinecap="round" strokeLinejoin="round" />)}</Svg></Animated.View>;
}
export function Welcome() {
  const { tr, rtl, b } = useL(); const set = useApp((s) => s.set); const { height } = useWindowDimensions(), ins = useSafeAreaInsets(), pad = usePad(), room = height - ins.top - ins.bottom, low = room < 600; /* the smallest phones have no room for the last line */
  const sc = Math.min(useStage(), Math.max(0.42, (room - (low ? 410 : 452)) / 374));
  const [i, setI] = useState(2); /* a walk first: this is not only for padel */ const [inn, setInn] = useState(false); const [drag, setDrag] = useState(false);
  const q = GAMES[i], t = useRef<any>(null), st = useRef({ i, inn, sc }); st.current = { i, inn, sc };
  const next = () => { setInn(false); setI((v) => (v + 1) % GAMES.length); };
  const wait = (ms: number) => { clearTimeout(t.current); t.current = setTimeout(() => (st.current.inn ? next() : (setInn(true), undefined)), ms); };
  const seen = useContext(Seen); /* the story waits for the logo's opening */
  useEffect(() => { if (!seen) return; wait(inn ? 1900 : 2700); return () => clearTimeout(t.current); }, [i, inn, seen]);
  const at = (g: Game, k: boolean): [number, number] => (k ? g.s : [g.s[0] + g.o[0], g.s[1] + g.o[1]]);
  const F = 84 * sc, px = (p: [number, number]) => ({ x: p[0] * sc - F / 2, y: p[1] * sc - F * 0.55 });
  const pos = useRef(new Animated.ValueXY(px(at(q, inn)))).current, held = useRef(false);
  const home = (k: boolean) => { const g = GAMES[st.current.i], z = st.current.sc, p = at(g, k), f = 84 * z; Animated.spring(pos, { toValue: { x: p[0] * z - f / 2, y: p[1] * z - f * 0.55 }, damping: 13, stiffness: 190, mass: 0.8, useNativeDriver: true }).start(); };
  useEffect(() => { if (!held.current) home(inn); }, [i, inn, sc]);
  const join = () => { buzz(); if (st.current.inn) next(); else setInn(true); };
  const from = useRef<[number, number]>([0, 0]);
  const pan = useMemo(() => PanResponder.create({
    onStartShouldSetPanResponder: () => true, onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: () => { clearTimeout(t.current); const g = GAMES[st.current.i]; from.current = st.current.inn ? g.s : [g.s[0] + g.o[0], g.s[1] + g.o[1]]; },
    onPanResponderMove: (_, g) => { if (st.current.inn || Math.hypot(g.dx, g.dy) < 5) return; if (!held.current) { held.current = true; setDrag(true); } const z = st.current.sc, f = 84 * z; pos.setValue({ x: Math.max(36, Math.min(306, from.current[0] + g.dx / z)) * z - f / 2, y: Math.max(30, Math.min(350, from.current[1] + g.dy / z)) * z - f * 0.55 }); },
    onPanResponderRelease: (_, g) => {
      const s = GAMES[st.current.i].s, x = from.current[0] + g.dx / st.current.sc, y = from.current[1] + g.dy / st.current.sc; held.current = false; setDrag(false);
      if (Math.hypot(g.dx, g.dy) < 6 || Math.hypot(x - s[0], y - s[1]) < 74) join(); else { home(false); wait(2500); };
    },
  }), []);
  const slots = [0, 1, 2, 3];
  return (
    <Screen bare scroll={false} footer={<Foot sub={tr('I already have an account', 'عندي حساب من قبل')} onSub={() => go('/phone')}><Go k={q.k} label={tr('Start', 'ابدأ')} onPress={() => go('/games')} /></Foot>}>
      <Row between style={{ paddingHorizontal: pad, paddingTop: 10, minHeight: 64 }}><Logo w={88} /><View style={{ width: 176 }}><Seg page items={['English', 'العربية']} value={rtl ? 1 : 0} onChange={(v) => set({ lang: v ? 'ar' : 'en' })} /></View></Row>
      <View style={{ paddingHorizontal: pad, marginTop: 8 }}><H size={33}>{tr('Play with people nearby', 'العب مع ناس قريبين منك')}</H><T sub style={{ marginTop: 4 }}>{tr('Football, walking, padel, swimming and more. Find a game and join it.', 'كورة، مشي، بادل، سباحة وغيرها. اختر لعبة وانضم لها.')}</T></View>
      <Pressable onPress={join} accessibilityLabel={tr('Take the empty spot', 'خذ المكان الفاضي')} style={{ width: 342 * sc, height: 374 * sc, alignSelf: 'center', marginTop: 14, direction: 'ltr' }}>
        <Lines l={q.l} k={q.k} w={342} h={374} sc={sc} id={i} />
        <Glide x={q.s[0] * sc - F / 2} y={q.s[1] * sc - F / 2} o={inn ? 0 : 1} style={{ width: F, height: F }}><Beat><Seat size={F} strong /></Beat></Glide>
        {slots.map((j) => { const p = q.p[j] ?? (['gym', q.s[0], q.s[1]] as const); return <Glide key={j} x={p[1] * sc - F / 2} y={p[2] * sc - F * 0.55} o={q.p[j] ? 1 : 0} s={q.p[j] ? 1 : 0.3}><Cro k={p[0]} size={F} face mood={inn ? 'happy' : 'auto'} still /></Glide>; })}
        <Animated.View style={{ position: 'absolute', left: 0, top: 0, transform: [{ translateX: pos.x }, { translateY: pos.y }] }}><Grow to={drag ? 1.12 : 1}><View {...pan.panHandlers} accessible accessibilityLabel={tr('You', 'أنت')}><Cro k="padel" size={F} face mood={inn ? 'happy' : 'listening'} still /></View></Grow></Animated.View>
      </Pressable>
      <View style={{ paddingHorizontal: pad, marginTop: 12, minHeight: low ? 28 : 66 }}><Pop k={`${i}${inn}`} from="up"><T2 size={19} align="center">{inn ? tr('And now you’re in', 'والحين أنت معهم') : b(q.h)}</T2>{low ? null : <S align="center" style={{ marginTop: 2 }}>{inn ? tr('One tap, and everyone knows you’re coming.', 'ضغطة وحدة، والكل عرف إنك جاي.') : b(q.t)}</S>}</Pop></View>
    </Screen>
  );
}
function Beat({ children }: any) { const a = useLoop(900, 0, true); return <Animated.View style={{ transform: [{ scale: a.interpolate({ inputRange: [0, 1], outputRange: [0.9, 1] }) }] }}>{children}</Animated.View>; }

/* ================= the questions ================= */
/* The pages the first launch no longer passes through (pains, vibe, finding, reveal and schedule) are kept here until the owner decides about them. */
const Skip = ({ to = '/reveal' }: { to?: string }) => { const { tr } = useL(); return <TextBtn sub label={tr('Skip', 'تخطّي')} onPress={() => go(to)} />; };
const PAINS: [SportId, any, B][] = [['tennis', 'sleep', L('No one to play with', 'ما عندي أحد ألعب معه')], ['basketball', 'confused', L('Friends cancel last minute', 'خوياي يعتذرون آخر لحظة')], ['football', 'thinking', L('Never enough players', 'دايم ناقصنا لاعبين')], ['cycling', 'confused', L('Strangers feel unsafe', 'ما أرتاح مع أغراب')], ['gym', 'sleep', L('Training alone is boring', 'التمرين لحالي ممل')], ['running', 'listening', L('New in town', 'جديد بالمدينة')]];
export function Pains() {
  const { tr, b } = useL(); const { pains, toggle } = useApp();
  return <Screen right={<Skip />} footer={<Go off={!pains.length} label={tr('Next', 'التالي')} onPress={() => go('/games')} />}>
    <View><H>{tr('What’s been stopping you?', 'وش اللي موقفك؟')}</H><T sub style={{ marginTop: 4 }}>{tr('Pick all that sound like you.', 'اختر كل اللي يشبهك.')}</T></View>
    <Grid cols={2} gap={10}>{PAINS.map(([k, m, t], i) => <Pick key={i} k={k} face mood={m} size={102} on={pains.includes(i)} label={b(t)} onPress={() => toggle('pains', i)} style={{ minHeight: 154 }} />)}</Grid>
  </Screen>;
}
export function Games() {
  const { tr, b, n } = useL(); const { sports, toggle } = useApp(); const [sug, setSug] = useState(false);
  return <Screen title={<Steps i={1} />} right={<Skip to="/phone" />} footer={<Go k={sports.find((k) => MAIN.includes(k)) ?? 'padel'} off={!sports.length} label={tr('Next', 'التالي')} onPress={() => go('/phone')} />}>
    <View><H>{tr('What do you play?', 'وش تبي تلعب؟')}</H><T sub style={{ marginTop: 4 }}>{sports.length ? `${n(sports.length)} ${tr('picked. Tap as many as you like.', 'مختارة. اختر كم ما تبي.')}` : tr('Tap as many as you like.', 'اختر كم ما تبي.')}</T></View>
    <Grid cols={3} gap={6}>{[...MAIN.map((k) => <Pick key={k} k={k} size={98} on={sports.includes(k)} label={b(SPORT[k])} onPress={() => toggle('sports', k)} style={{ minHeight: 132 }} />), <Pick key="add" k="add" size={98} on={sug} tick={false} label={sug ? tr('Noted, thanks', 'وصلنا، مشكور') : tr('Suggest a sport', 'اقترح رياضة')} onPress={() => setSug(true)} />]}</Grid>
    <Row wrap style={{ justifyContent: 'center' }}>{MORE.map((k) => <Chip key={k} size={15} label={b(SHORT[k] ?? SPORT[k])} on={sports.includes(k)} onPress={() => toggle('sports', k)} />)}</Row>
  </Screen>;
}
const GOALS: [SportId, boolean, any, B, B][] = [['gym', true, 'happy', L('Stay consistent', 'أكون ملتزم'), L('Someone’s waiting for me', 'أحد ينتظرني')], ['tennis', true, 'listening', L('Make new friends', 'أكوّن صداقات'), L('Same faces every week', 'نفس الوجيه كل أسبوع')], ['football', false, 'auto', L('Compete and win', 'أنافس وأفوز'), L('Scores and rankings', 'نتايج وترتيب')], ['swim', true, 'thinking', L('Learn something new', 'أتعلم شي جديد'), L('Beginner friendly', 'مناسب للمبتدئين')]];
export function Vibe() {
  const { tr, b } = useL(); const { goals, set } = useApp();
  return <Screen right={<Skip />} footer={<Go off={!goals.length} label={tr('Find my crew', 'دوّر شلّتي')} onPress={() => go('/finding')} />}>
    <View><H>{tr('What are you after?', 'وش هدفك؟')}</H><T sub style={{ marginTop: 4 }}>{tr('Pick one or two. Your crew will match it.', 'اختر واحد أو اثنين، وشلّتك بتكون مثلك.')}</T></View>
    {GOALS.map(([k, f, m, t, d], i) => { const on = goals.includes(i), tap = () => set({ goals: on ? goals.filter((x) => x !== i) : [...goals, i].slice(-2) }); return <Row key={i} gap={14} style={{ minHeight: 104 }}><Pick k={k} face={f} mood={m} size={104} on={on} onPress={tap} /><Press label={b(t)} onPress={tap} style={{ flex: 1 }}><T2 size={20}>{b(t)}</T2><T sub>{b(d)}</T></Press></Row>; })}
  </Screen>;
}

/* ================= searching ================= */
function Ring({ k, i, r, w, on }: { k: SportId; i: number; r: number; w: number; on: boolean }) { const a = (i / 8) * 2 * Math.PI - Math.PI / 2; return <View style={{ position: 'absolute', left: 170 + r * Math.cos(a) - w / 2, top: 170 + r * Math.sin(a) - w / 2, width: w, height: w }}>{on ? <Pop><Back><Cro k={k} size={w} still /></Back></Pop> : null}</View>; }
const Spin = { v: null as Animated.Value | null };
function Back({ children }: any) { return <Animated.View style={{ transform: [{ rotate: Spin.v ? Spin.v.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '-360deg'] }) : '0deg' }] }}>{children}</Animated.View>; }
export function Radar({ size, children }: any) {
  const { c } = useTheme(); const a = [useLoop(2700), useLoop(2700, 900), useLoop(2700, 1800)];
  return <View pointerEvents="none" style={{ position: 'absolute', left: 0, top: 0, width: size, height: size }}>{a.map((v, i) => <Animated.View key={i} style={{ position: 'absolute', width: size, height: size, borderRadius: size / 2, borderWidth: 2.5, borderColor: c.dot, opacity: v.interpolate({ inputRange: [0, 0.02, 1], outputRange: [0, 0.75, 0] }), transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [0.36, 1.1] }) }] }} />)}{children}</View>;
}
export function Finding() {
  const { tr, n } = useL(); const sc = useStage(340); const spin = useLoop(16000); Spin.v = spin;
  const [step, setStep] = useState(0); const found = step > 9; const p = useLoop(1500, 0, true), q = useLoop(2000, 200, true);
  useEffect(() => { if (step > 9) return; const t = setTimeout(() => setStep((s) => s + 1), step < 9 ? 310 : 350); return () => clearTimeout(t); }, [step]);
  const facts = [tr('Players across Riyadh', 'لاعبين من كل الرياض'), tr('Near your gym', 'قريبين من ناديك'), tr('Your sports, your level', 'رياضاتك وبمستواك'), tr('Free on your evenings', 'فاضيين بالمسا مثلك')];
  return (
    <Screen bare footer={found ? <Foot sub={tr('Look again', 'دوّر مرة ثانية')} onSub={() => setStep(0)}><Go label={tr('Meet them', 'شوفهم')} onPress={() => router.replace('/reveal' as any)} /></Foot> : <S align="center">{tr('Takes a few seconds', 'ياخذ كم ثانية')}</S>}>
      <View style={{ width: 340 * sc, height: 340 * sc, alignSelf: 'center', marginTop: 46, direction: 'ltr' }}><View style={{ width: 340, height: 340, transformOrigin: 'top left', transform: [{ scale: sc }] }}>
        <Radar size={340} />
        <Animated.View style={{ position: 'absolute', left: 20, top: 20, transform: [{ scale: p.interpolate({ inputRange: [0, 1], outputRange: [0.86, 1.05] }) }] }}><Glow color="#A47BFF" w={300} h={300} o={0.75} /></Animated.View>
        <Animated.View style={{ position: 'absolute', left: 74, top: 76, transform: [{ translateX: q.interpolate({ inputRange: [0, 1], outputRange: [-26, 18] }) }, { scale: q.interpolate({ inputRange: [0, 1], outputRange: [1.08, 0.88] }) }] }}><Glow color="#FF62D2" w={190} h={190} /></Animated.View>
        <Animated.View style={{ position: 'absolute', left: 84, top: 84, transform: [{ translateX: p.interpolate({ inputRange: [0, 1], outputRange: [28, -20] }) }, { translateY: q.interpolate({ inputRange: [0, 1], outputRange: [22, -14] }) }] }}><Glow color="#45D6C4" w={170} h={170} o={0.85} /></Animated.View>
        <Animated.View style={{ position: 'absolute', left: 120, top: 120, transform: [{ scale: q.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1.15] }) }] }}><Glow color="#FFFFFF" w={100} h={100} o={0.95} /></Animated.View>
        <Animated.View style={{ position: 'absolute', width: 340, height: 340, transform: [{ rotate: spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) }] }}>{MAIN.map((k, i) => <Ring key={k} k={k} i={i} r={138} w={66} on={step > i} />)}</Animated.View>
      </View></View>
      {found ? <Pop style={{ marginTop: 12 }}><Num size={96} align="center">{n(23)}</Num><H size={27} align="center">{tr('people match you', 'شخص يناسبونك')}</H></Pop>
        : <View style={{ gap: 14, marginTop: 16 }}><H align="center">{tr('Finding your crew', 'ندوّر شلّتك')}</H><View style={{ alignSelf: 'center', gap: 10, minHeight: 130 }}>{facts.map((f, i) => step > i * 2 + 1 ? <Pop key={i} from="up"><Row gap={10}><Icon name="ok" size={20} w={3} /><T size={17}>{f}</T></Row></Pop> : null)}</View></View>}
    </Screen>
  );
}
export function Reveal() {
  const { tr } = useL(), room = useRoom();
  const Q: [string, any, SportId, boolean, string, string, string][] = [
    ['/session', { id: 'padel-0' }, 'padel', false, tr('Tonight, 7:30 pm', 'الليلة، ٧:٣٠ م'), tr('Padel, and they need 1 more', 'بادل، وناقصهم واحد'), tr('Al Malqa Courts, level B2', 'ملاعب الملقا، مستوى B2')],
    ['/club', { id: 'c1' }, 'running', false, tr('Club, Thursday 5:45 am', 'نادي، الخميس ٥:٤٥ ص'), tr('Wadi Runners, an easy 5 km', 'عدّائين الوادي، ٥ كم خفيف'), tr('38 members near you', '٣٨ عضو قريبين منك')],
    ['/buddy', { id: 'reem' }, 'gym', true, tr('Same gym, shows up 98%', 'نفس النادي، تلتزم ٩٨٪'), tr('Reem trains legs on Tuesday', 'ريم تتمرّن أرجل الثلاثاء'), tr('8:00 pm, Fitness Time', '٨:٠٠ م، فتنس تايم')]];
  return <Screen onBack={() => router.replace('/vibe' as any)} footer={<Go label={tr('Join them', 'انضم لهم')} side={tr('30 seconds', '٣٠ ثانية')} onPress={() => go('/phone')} />}>
    <Row gap={0} style={{ justifyContent: 'center', direction: 'ltr' }}>{(['tennis', 'basketball', 'cycling', 'gym', 'football', 'running'] as SportId[]).map((k, i) => <Pop key={k} delay={i * 55}><Cro k={k} face mood="happy" size={56 * Math.min(1, room / 324)} still /></Pop>)}</Row>
    <View><H size={31}>{tr('23 people match you. They’ve been waiting.', '٢٣ شخص يناسبونك، وكانوا ينتظرونك.')}</H>{PREVIEW ? <S style={{ marginTop: 4 }}>{tr('Preview: these people and games are examples.', 'نسخة تجريبية: الأشخاص والألعاب هنا أمثلة.')}</S> : null}</View>
    {Q.map(([to, p, k, f, a, t, d], i) => <Pop key={i} from="up" delay={220 + i * 80}><Row gap={14} style={{ minHeight: 122 }}><Cro k={k} face={f} size={108} style={{ marginStart: -10 }} /><Fill><S>{a}</S><T2 size={20}>{t}</T2><S>{d}</S></Fill></Row></Pop>)}
  </Screen>;
}

/* ================= number, code, terms ================= */
export function Phone() {
  const { tr } = useL(); const { c } = useTheme(); const type = useType(); const { phone, set } = useApp(); const [num, setNum] = useState(phone); const ok = /^5\d{8}$/.test(num);
  const pretty = num.replace(/^(\d{2})(\d{0,3})(\d{0,4}).*/, (_, a, b, d) => [a, b, d].filter(Boolean).join(' '));
  return <Screen title={<Steps i={2} />} footer={<Go off={!ok} label={PREVIEW ? tr('Continue', 'التالي') : tr('Send code', 'أرسل الكود')} onPress={() => { set({ phone: num }); go('/otp'); }} />}>
    <Cro k="padel" face mood={ok ? 'happy' : 'listening'} size={118} style={{ marginStart: -10 }} />
    <View><H>{tr('What’s your number?', 'وش رقم جوالك؟')}</H><S style={{ marginTop: 4 }}>{PREVIEW ? tr('This preview doesn’t send text messages. Nobody ever sees your number.', 'النسخة التجريبية ما ترسل رسائل، ورقمك ما يطلع لأحد.') : tr('We’ll text you a 4-digit code. Nobody ever sees your number.', 'بنرسل لك كود من ٤ أرقام، ورقمك ما يطلع لأحد.')}</S></View>
    {/* phone numbers always read left to right */}
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, direction: 'ltr' }}><T size={31} w={600} sub ltr>+966</T><Field accessibilityLabel={tr('Mobile number', 'رقم الجوال')} value={pretty} onChangeText={(v) => setNum(v.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/\D/g, '').replace(/^0+/, '').slice(0, 9))} placeholder="5X XXX XXXX" placeholderTextColor={c.dot} keyboardType="number-pad" autoFocus autoComplete="tel" big style={[type(31, 600), { flex: 1, minWidth: 0, textAlign: 'left', writingDirection: 'ltr', lineHeight: undefined }] as any} /></View>
    <Press label={tr('Terms and Privacy', 'الشروط والخصوصية')} onPress={() => go('/legal')} style={{ paddingVertical: 10 }}><S>{tr('By continuing you agree to our ', 'بالمتابعة توافق على ')}<Text style={[type(15, 600), { color: c.ink, textDecorationLine: 'underline' }]}>{tr('Terms and Privacy', 'الشروط والخصوصية')}</Text></S></Press>
  </Screen>;
}
export function Otp() {
  const { tr, n } = useL(); const { c } = useTheme(); const phone = useApp((s) => s.phone); const [code, setCode] = useState(''); const [left, setLeft] = useState(30); const ok = code.length === 4;
  useEffect(() => { const id = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000); return () => clearInterval(id); }, []);
  return <Screen title={<Steps i={3} />} footer={<Go off={!ok} label={tr('Verify', 'تحقّق')} onPress={() => go('/setup')} />}>
    <Cro k="padel" face mood={ok ? 'happy' : 'listening'} size={118} style={{ marginStart: -10 }} />
    <View><H>{tr('Enter the code', 'دخّل الكود')}</H>{PREVIEW ? <S style={{ marginTop: 4 }}>{tr('Any 4 digits work in this preview.', 'أي ٤ أرقام تمشي في النسخة التجريبية.')}</S> : <Row gap={6} style={{ marginTop: 4 }}><S>{tr('Sent to', 'أرسلناه على')}</S><T size={15} sub ltr>{`+966 ${phone.slice(0, 2)} ${phone.slice(2, 5)} ${phone.slice(5)}`}</T></Row>}</View>
    <View style={{ direction: 'ltr' }}><Row gap={16}>{[0, 1, 2, 3].map((i) => <View key={i} style={{ flex: 1, height: 72, borderBottomWidth: 5, borderColor: i < code.length ? LIGHT.padel[0] : c.trk, justifyContent: 'center' }}>{code[i] ? <Pop k={code[i]}><Num size={48} align="center">{n(code[i])}</Num></Pop> : null}</View>)}</Row>
      <Field accessibilityLabel={tr('Code', 'الكود')} value={code} onChangeText={(v) => setCode(v.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/\D/g, '').slice(0, 4))} keyboardType="number-pad" autoFocus caretHidden textContentType="oneTimeCode" autoComplete="sms-otp" big style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 72, opacity: 0.02, color: 'transparent' /* its own digits must not show through */ }} /></View>
    {PREVIEW ? null : <Row between><S>{tr('Didn’t get it?', 'ما وصلك؟')}</S><TextBtn size={15} sub={left > 0} label={left ? `${tr('Resend in', 'نرسله بعد')} ${n(`0:${String(left).padStart(2, '0')}`)}` : tr('Resend code', 'أرسل الكود مرة ثانية')} onPress={() => { if (!left) setLeft(30); }} /></Row>}
  </Screen>;
}
export function Legal() {
  const { tr, b } = useL(); const [t, setT] = useState(0);
  const Q: [B, B][][] = [[[L('Respect everyone', 'احترم الكل'), L('Harassing or making anyone uncomfortable ends your account.', 'أي إزعاج أو مضايقة لأي أحد توقف حسابك.')], [L('Respect the crew', 'احترم الشلّة'), L('No-shows, harassment or selling in chats can get you removed.', 'الغياب بدون عذر أو الإزعاج أو البيع في المحادثات ممكن يوقف حسابك.')], [L('Payments', 'الدفع'), L('You pay each other at the venue. cro never holds your money.', 'تدفعون لبعض في المكان، وكرو ما يمسك فلوسك.')]], [[L('Your number stays private', 'رقمك يبقى خاص'), PREVIEW ? L('It stays on your phone, and nobody else ever sees it.', 'يبقى في جوالك، وما يشوفه أحد.') : L('It signs you in, and nobody else ever sees it.', 'نستخدمه عشان تسجّل دخول بس، وما يشوفه أحد.')], [L('Selfie', 'السيلفي'), L('Optional. It stays on your phone, and deleting your account deletes it.', 'اختياري. يبقى في جوالك، وإذا حذفت حسابك ينحذف معه.')], [L('Delete anytime', 'احذف وقت ما تبي'), L('Settings, then Delete account. It removes everything for good.', 'الإعدادات، ثم حذف الحساب، وينحذف كل شي نهائيًا.')]]];
  return <Screen title={tr('Terms & privacy', 'الشروط والخصوصية')} footer={<Go label={tr('Got it', 'تمام')} onPress={back} />}>
    <Seg items={[tr('Terms', 'الشروط'), tr('Privacy', 'الخصوصية')]} value={t} onChange={setT} page /><Cro k={t ? 'swim' : 'gym'} face mood={t ? 'happy' : 'thinking'} size={132} style={{ marginStart: -10 }} />
    {Q[t].map(([h, p], i) => <View key={i} style={{ gap: 4 }}><T2 size={19}>{b(h)}</T2><T sub size={17}>{b(p)}</T></View>)}
  </Screen>;
}

/* ================= selfie ================= */
export function Corners({ size, color, children }: any) { const { c } = useTheme(); return <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}><Svg width={size} height={size} viewBox="0 0 250 250" style={{ position: 'absolute' }}><Path d="M4 54V34A30 30 0 0 1 34 4H54M196 4h20a30 30 0 0 1 30 30V54M246 196v20a30 30 0 0 1-30 30H196M54 246H34A30 30 0 0 1 4 216V196" fill="none" stroke={color ?? c.ink} strokeWidth={5} strokeLinecap="round" /></Svg>{children}</View>; }
export function Safety() {
  const { tr } = useL(); const { selfie, onlyVerified, onboarded, set } = useApp(); const [busy, setBusy] = useState(false);
  // also opened later from Me, and then it goes back there
  const next = () => (onboarded ? back() : go('/setup')), drop = () => { dropPhotos(); set({ selfie: null }); };
  const snap = async () => {
    try {
      const perm = await ImagePicker.requestCameraPermissionsAsync();
      if (!perm.granted) { Alert.alert(tr('Camera needed', 'نحتاج الكاميرا'), tr('Allow the camera in Settings to take your safety selfie.', 'فعّل الكاميرا من الإعدادات عشان تلتقط سيلفي الأمان.')); return; }
      setBusy(true); const r = await ImagePicker.launchCameraAsync({ cameraType: ImagePicker.CameraType.front, quality: 0.6, allowsEditing: true, aspect: [1, 1] });
      if (!r.canceled && r.assets?.[0]) { dropPhoto(selfie); set({ selfie: r.assets[0].uri }); }
    } catch { Alert.alert(tr('Camera not available', 'الكاميرا مو متاحة'), tr('Try again on your phone.', 'جرّب مرة ثانية من جوالك.')); } finally { setBusy(false); }
  };
  return <Screen title={onboarded ? tr('Your selfie', 'السيلفي') : <Steps i={2} />} footer={<Foot sub={selfie ? (onboarded ? tr('Delete my selfie', 'احذف السيلفي') : tr('Take it again', 'صوّر مرة ثانية')) : onboarded ? undefined : tr('Skip for now', 'تخطّ الحين')} onSub={!selfie ? next : onboarded ? drop : snap}><Go label={selfie ? tr('Continue', 'التالي') : tr('Take selfie', 'التقط سيلفي')} onPress={() => (selfie ? next() : snap())} /></Foot>}>
    <View><H>{tr('Safety first', 'الأمان أولًا')}</H><T sub style={{ marginTop: 4 }}>{PREVIEW ? tr('Later on, a selfie helps people trust who they’re playing with. It’s optional, and you can add it any time.', 'بعدين، السيلفي بيطمّن الناس مع مين يلعبون. اختياري، وتقدر تضيفه متى ما تبي.') : tr('A selfie helps people trust who they’re playing with. It’s optional, and you can add it any time.', 'السيلفي يطمّن الناس مع مين يلعبون. اختياري، وتقدر تضيفه متى ما تبي.')}</T></View>
    <Press label={tr('Take selfie', 'التقط سيلفي')} onPress={snap} style={{ alignSelf: 'center' }}><Corners size={236} color={selfie ? LIGHT.padel[0] : undefined}>{selfie ? <Pop><Image source={{ uri: photoAt(selfie) }} style={{ width: 178, height: 178, borderRadius: 62 }} /></Pop> : <Cro k="padel" face mood={busy ? 'thinking' : 'listening'} size={190} still />}</Corners></Press>
    <View><T2 size={21} align="center">{selfie ? tr('Selfie done', 'تم السيلفي') : tr('Quick selfie', 'سيلفي سريع')}</T2><S align="center" style={{ marginTop: 2 }}>{tr('It stays on your phone and is never on your profile.', 'يبقى في جوالك، وما يطلع في ملفك أبد.')}</S></View>
    {PREVIEW ? null : <View style={{ gap: 8 }}><S align="center">{tr('Who do you want to play with?', 'مين تبي تلعب معه؟')}</S><Seg items={[tr('Everyone', 'الكل'), tr('With a selfie', 'اللي عندهم سيلفي')]} value={onlyVerified ? 1 : 0} onChange={(i) => set({ onlyVerified: !!i })} /></View>}
  </Screen>;
}

/* ================= about you, also used as Edit profile ================= */
const WHO: Me[] = ['woman', 'man', ''];
/** Asks once, the first time it matters. `then` says what for: the list, or the audience you were about to pick for your own session. */
export function Iam() {
  const { tr } = useL(); const { then } = useLocalSearchParams<{ then?: string }>(); const { set, setDraft } = useApp();
  const say = (me: Me) => { set({ me, ...(then === 'list' ? { just: true } : null) }); if (then === yours(me)) setDraft({ who: yours(me), auto: false }); if (then === `see-${yours(me)}`) set({ seenBy: yours(me) }); back(); };
  const { c } = useTheme(), Big = ({ t, me }: { t: string; me: Me }) => <Press label={t} onPress={() => say(me)} style={{ flex: 1, minHeight: 62, borderRadius: 31, backgroundColor: c.ink, alignItems: 'center', justifyContent: 'center' }}><T2 size={18} color={c.bg} align="center">{t}</T2></Press>;
  return <Sheet><H size={27}>{tr('Are you a woman or a man?', 'أنت امرأة أو رجل؟')}</H><T sub style={{ marginTop: 6 }}>{then?.startsWith('see') ? tr('So we know whose profiles you can see, and who can see yours. Your answer never shows on your profile, and you can change it in Edit profile.', 'عشان نعرف مين يطلع لك ومين تطلع له. جوابك بيننا، ما يطلع في ملفك، وتغيّره متى ما تبي من تعديل الملف.') : tr('So you see the sessions for women only or men only. It never shows on your profile, and you can change it in Edit profile.', 'عشان تطلع لك الجلسات اللي للنساء بس أو للرجال بس. ما يطلع في ملفك، وتقدر تغيّره من تعديل الملف.')}</T>
    <Row gap={10} style={{ marginTop: 18 }}><Big t={tr('A woman', 'امرأة')} me="woman" /><Big t={tr('A man', 'رجل')} me="man" /></Row><TextBtn sub label={tr('Later', 'بعدين')} onPress={back} style={{ marginTop: 6 }} /></Sheet>;
}
export function About({ edit = false }: { edit?: boolean }) {
  const four = useCell(4, 78);
  const { tr, b } = useL(); const st = useApp(); const [name, setName] = useState(st.name); const ok = name.trim().length > 1 && (!edit || st.sports.length > 0);
  const [me, setMe] = useState<Me>(st.me), [said, setSaid] = useState(edit || !!st.me), out = me === st.me ? [] : ahead(st.joined, st.hosted, st.due).filter((x) => !fits(x.who, me)); /* `out`: what is not for you any more after this change */
  const save = () => {
    st.set({ name: name.trim(), me, ...(me ? null : { just: false }), ...(fits(st.seenBy, me) ? null : { seenBy: 'all' as const }) }); if (out.length) st.set({ joined: st.joined.filter((id) => !out.some((x) => x.id === id)), hosted: st.hosted.filter((h) => !out.some((x) => x.id === h.id)) });
    if (edit) return back();
    st.set({ onboarded: true }); if (st.sports[0]) st.setDraft({ sport: st.sports[0] }); /* their own session starts with their own sport */
    if (router.canDismiss?.()) router.dismissAll(); router.replace('/home' as any);
  };
  return <Screen title={edit ? tr('Edit profile', 'تعديل الملف') : <Steps i={4} />} gap={edit ? 18 : 26} footer={<Go off={!ok} label={edit ? tr('Save', 'حفظ') : tr('Show me the games', 'ورّني الألعاب')} onPress={save} />}>
    {edit ? null : <View><H>{tr('What’s your name?', 'وش اسمك؟')}</H><T sub style={{ marginTop: 4 }}>{tr('The people you play with see it.', 'يشوفه اللي تلعب معهم.')}</T></View>}
    <View style={{ gap: 8 }}><S>{tr('First name', 'الاسم الأول')}</S><Field value={name} onChangeText={setName} maxLength={24} placeholder={tr('Your first name', 'اسمك الأول')} accessibilityLabel={tr('First name', 'الاسم الأول')} /></View>
    <View style={{ gap: 8 }}><S>{tr('You are', 'أنت')}</S><OneOf now cols={3} gap={8} h={50} r={25} size={16} items={[tr('A woman', 'امرأة'), tr('A man', 'رجل'), tr(edit ? 'Not set' : 'Skip', 'ما أحدد')]} value={said ? WHO.indexOf(me) : -1} onChange={(i) => { setMe(WHO[i]); setSaid(true); }} style={{ marginHorizontal: -4 }} />
      <S>{tr('So you see the sessions for women only or men only, and can do the same with your profile, from the “Profile” tab. Optional, and your answer never shows on it.', 'عشان تطلع لك جلسات النساء بس أو الرجال بس، وتقدر تخلّي ملفك كذا بعد، من «حسابي». على راحتك، وجوابك بيننا، ما يطلع في ملفك.')}</S>{fits(st.seenBy, me) ? null : <T2 size={16} style={{ marginTop: 4 }}>{st.seenBy === 'women' ? tr('Your profile is for women only now. If you save, everyone sees it.', 'انتبه، ملفك الحين للنساء بس. إذا حفظت، يصير للكل.') : tr('Your profile is for men only now. If you save, everyone sees it.', 'انتبه، ملفك الحين للرجال بس. إذا حفظت، يصير للكل.')}</T2>}{out.length ? <View style={{ marginTop: 4, gap: 2 }}><T2 size={16}>{tr(`If you save, as this is ${ONLY[out[0].who][0].toLowerCase()}:`, `إذا حفظت، لأنها ${ONLY[out[0].who][1]}:`)}</T2>{out.map((x) => <T key={x.id} size={15}>{`${b(SPORT[x.k])}${tr(', ', '، ')}${b(x.when)} ${b(x.time)}: ${x.own ? tr('called off, you’re the host', `تنلغي، لأنك ${hostAr(st.me === 'woman')}`) : tr('you leave it', 'تنسحب منها')}`}</T>)}</View> : null}</View>
    {edit ? <View style={{ gap: 8 }}><S>{tr('Your sports, pick any', 'رياضاتك، اختر اللي تبي')}</S><Grid cols={4} gap={8} style={four.row}>{MAIN.map((k) => <Pick key={k} k={k} size={four.size} ts={14} on={st.sports.includes(k)} label={b(SHORT[k] ?? SPORT[k])} onPress={() => st.toggle('sports', k)} />)}</Grid><Row wrap style={{ marginTop: 6 }}>{MORE.map((k) => <Chip key={k} size={15} label={b(SHORT[k] ?? SPORT[k])} on={st.sports.includes(k)} onPress={() => st.toggle('sports', k)} />)}</Row></View> : null}
    <View style={{ gap: 8 }}><S>{edit ? tr('Your level', 'مستواك') : tr('Your level, you can change it later', 'مستواك، وتقدر تغيّره بعدين')}</S><Seg items={LEVELS.map(b)} value={st.level} onChange={(i) => st.set({ level: i as any })} /></View>
    {edit ? <View style={{ gap: 8 }}><S>{tr('Your gym, if you have one', 'ناديك، إذا عندك')}</S><OneOf wrap gap={8} items={[tr('None', 'ما عندي'), ...GYMS.map(b)]} value={GYMS[st.gym] ? st.gym + 1 : 0} onChange={(i) => st.set({ gym: i - 1 })} /></View> : null}
  </Screen>;
}
export const Setup = () => <About />;
export const Edit = () => <About edit />;
const SLOTS: { id: Slot; k: SportId; n: B; h: B }[] = [{ id: 'morning', k: 'running', n: L('Morning', 'الصباح'), h: L('5 to 9 am', '٥ إلى ٩ ص') }, { id: 'afternoon', k: 'tennis', n: L('Afternoon', 'الظهر'), h: L('12 to 4 pm', '١٢ إلى ٤ م') }, { id: 'evening', k: 'padel', n: L('Evening', 'المساء'), h: L('7 to 10 pm', '٧ إلى ١٠ م') }, { id: 'late', k: 'gym', n: L('Late night', 'آخر الليل'), h: L('10 pm to 1 am', '١٠ م إلى ١ ص') }];
export function Schedule() {
  const { tr, b } = useL(); const { c } = useTheme(); const st = useApp(); const k = SLOTS.find((s) => s.id === st.slot)!.k;
  return <Screen title={<Steps i={4} />} footer={<Go k={k} off={!st.days.length} label={tr('Finish', 'يلا نبدأ')} onPress={() => { st.set({ onboarded: true }); if (router.canDismiss?.()) router.dismissAll(); router.replace('/home' as any); }} />}>
    <Row between><H style={{ maxWidth: 200 }}>{tr('When do you train?', 'متى تتمرّن؟')}</H><Cro k={k} size={126} style={{ marginEnd: -14 }} /></Row>
    <Row between gap={4}>{WEEK.map((d, i) => { const on = st.days.includes(i); return <Press key={i} on={on} label={b(d)} slop={{ top: 6, bottom: 6, left: 2, right: 2 }} onPress={() => st.toggle('days', i)} style={{ flex: 1, maxWidth: 44, aspectRatio: 1, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? c.ink : c.card }}><T2 size={16} align="center" color={on ? c.bg : c.ink}>{b(d)}</T2></Press>; })}</Row>
    <Row wrap>{SLOTS.map((s) => { const on = st.slot === s.id; return <Press key={s.id} on={on} label={b(s.n)} onPress={() => st.set({ slot: s.id })} style={{ flexGrow: 1, flexBasis: 140, height: 74, borderRadius: 30, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? c.ink : c.card }}><T2 size={16} align="center" color={on ? c.bg : c.ink}>{b(s.n)}</T2><T size={15} align="center" color={on ? c.dot : c.sub}>{b(s.h)}</T></Press>; })}</Row>
    <View><Line icon="pin" t={b(GYMS[st.gym] ?? GYMS[0])} sub={tr('Your main gym, tap to change', 'ناديك الأساسي، اضغط للتغيير')} onPress={() => st.set({ gym: (st.gym + 1) % GYMS.length })} h={72} /><SwRow icon="moon" t={tr('Ramadan mode', 'وضع رمضان')} sub={tr('Shift sessions to after iftar', 'نخلّي الجلسات بعد الفطور')} on={st.ramadan} onChange={(v) => st.set({ ramadan: v })} /></View>
  </Screen>;
}
void Dot;
