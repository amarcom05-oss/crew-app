import { ReactNode, useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import Svg, { Circle } from 'react-native-svg';
import * as Haptics from 'expo-haptics';
import { C } from '@/theme/tokens';
import { SPORTS } from '@/theme/sports';
import { Screen } from '@/components/Screen';
import { PillButton, T } from '@/components/ui';
import { DotDigits } from '@/components/motion';
import { personById, useApp } from '@/store/useApp';
import type { Person, Session } from '@/data/types';
import { useT } from '@/i18n';

const tap = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
const clock = (secs: number) => `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
const DIM = 'rgba(255,255,255,0.6)';

function Box({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ flex: 1, backgroundColor: '#1A1C22', borderRadius: 18, padding: 12 }}>
      <T v="tiny" color={DIM}>{label}</T>
      <T v="label" color={C.white} numberOfLines={1}>{value}</T>
    </View>
  );
}
function Big({ label, onPress, light }: { label: string; onPress: () => void; light?: boolean }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => ({ flex: 1, height: 58, borderRadius: 999, backgroundColor: light ? C.white : C.lime, alignItems: 'center', justifyContent: 'center', transform: [{ scale: pressed ? 0.96 : 1 }] })}>
      <T v="label" style={{ fontSize: 16, textAlign: 'center' }}>{label}</T>
    </Pressable>
  );
}

/* ---------- Gym: sets and rest ---------- */
function Sets({ s, buddy, finish }: { s: Session; buddy: Person | null; finish: (r?: string) => void }) {
  const { t } = useT();
  const REST = 60, RING = 2 * Math.PI * 50, total = 4;
  const [rest, setRest] = useState(0);
  const [move, setMove] = useState(0);
  const [set, setSet] = useState(1);
  useEffect(() => { const iv = setInterval(() => setRest((r) => Math.max(0, r - 1)), 1000); return () => clearInterval(iv); }, []);
  const moves = s.plan;
  const last = move === moves.length - 1 && set === total;
  const next = () => {
    tap();
    if (set < total) { setSet(set + 1); setRest(REST); }
    else if (move < moves.length - 1) { setMove(move + 1); setSet(1); setRest(REST); }
    else finish(t('{n} moves', { n: moves.length }));
  };
  return (
    <>
      <T v="h2" color={C.white} numberOfLines={1}>{t('{move} · set {a} of {b}', { move: t(moves[move]?.name ?? ''), a: set, b: total })}</T>
      <View style={{ flexDirection: 'row', gap: 14, marginTop: 18, alignItems: 'center' }}>
        <View style={{ width: 124, height: 124, alignItems: 'center', justifyContent: 'center' }}>
          <Svg width={124} height={124} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
            <Circle cx={62} cy={62} r={50} stroke="#22242B" strokeWidth={10} fill="none" />
            <Circle cx={62} cy={62} r={50} stroke={C.lime} strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray={`${RING}`} strokeDashoffset={RING * (1 - rest / REST)} />
          </Svg>
          <T v="h2" color={C.white} style={{ textAlign: 'center' }}>{rest ? clock(rest) : t('Go')}</T>
          <T v="tiny" color={DIM} style={{ textAlign: 'center' }}>{rest ? t('rest') : t('lift')}</T>
        </View>
        <View style={{ flex: 1, gap: 10 }}>
          <Box label={t('You')} value={t(moves[move]?.detail ?? '')} />
          <Box label={buddy ? t(buddy.name) : t('Crew')} value={buddy ? (rest ? t('Resting · in sync') : t('Training now')) : t('Waiting to join')} />
        </View>
      </View>
      <View style={{ flexDirection: 'row', marginTop: 18 }}><Big label={last ? t('Finish workout') : rest ? t('Skip rest') : t('Set done')} light={!!rest} onPress={next} /></View>
    </>
  );
}

/* ---------- Padel and tennis: points, games, sets ---------- */
function Racket({ s, finish }: { s: Session; finish: (r?: string) => void }) {
  const { t } = useT();
  const padel = s.sport === 'padel';
  const [pts, setPts] = useState<[number, number]>([0, 0]);
  const [games, setGames] = useState<[number, number]>([0, 0]);
  const [sets, setSets] = useState<[number, number][]>([]);
  const tie = games[0] === 6 && games[1] === 6;
  const won = sets.filter((x) => x[0] > x[1]).length, lost = sets.length - won;
  const over = won === 2 || lost === 2;
  const name = (i: 0 | 1) => {
    if (tie) return String(pts[i]);
    const a = pts[i], b = pts[1 - i];
    if (a >= 3 && b >= 3) return !padel && a > b ? 'AD' : '40';
    return ['0', '15', '30', '40'][Math.min(a, 3)];
  };
  const point = (i: 0 | 1) => {
    if (over) return;
    tap();
    const p: [number, number] = [...pts] as [number, number]; p[i]++;
    const a = p[i], b = p[1 - i];
    // Padel golden point: at 40–40 the next point wins the game.
    const golden = padel && !tie && pts[0] === 3 && pts[1] === 3;
    const gameWon = tie ? a >= 7 && a - b >= 2 : golden || (a >= 4 && a - b >= 2);
    if (gameWon) {
      const g: [number, number] = [...games] as [number, number]; g[i]++;
      const setWon = (g[i] >= 6 && g[i] - g[1 - i] >= 2) || g[i] === 7;
      if (setWon) { setSets([...sets, g]); setGames([0, 0]); }
      else setGames(g);
      setPts([0, 0]);
    } else setPts(p);
  };
  const result = [...sets, ...(games[0] + games[1] ? [games] : [])].map((x) => `${x[0]}–${x[1]}`).join(' ');
  return (
    <>
      <T v="h2" color={C.white}>{over ? (won === 2 ? t('You won the match') : t('Good match')) : tie ? t('Tiebreak') : t('Set {n}', { n: sets.length + 1 })}</T>
      <View style={{ marginTop: 14, gap: 8 }}>
        {([0, 1] as const).map((i) => (
          <View key={i} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#1A1C22', borderRadius: 18, padding: 12, gap: 10 }}>
            <T v="label" color={C.white} style={{ flex: 1 }}>{i === 0 ? t('Your team') : t('Opponents')}</T>
            {sets.map((x, k) => <T key={k} v="label" color={DIM} style={{ width: 18, textAlign: 'center' }}>{x[i]}</T>)}
            <T v="label" color={C.white} style={{ width: 22, textAlign: 'center' }}>{games[i]}</T>
            <View style={{ width: 54, height: 40, borderRadius: 12, backgroundColor: i === 0 ? C.lime : '#2A2C33', alignItems: 'center', justifyContent: 'center' }}>
              <T v="h3" color={i === 0 ? C.ink : C.white} style={{ textAlign: 'center' }}>{name(i)}</T>
            </View>
          </View>
        ))}
      </View>
      <T v="tiny" color={DIM} style={{ marginTop: 8, textAlign: 'center' }}>{padel ? t('Golden point at 40–40 · tiebreak at 6–6') : t('Advantage at deuce · tiebreak at 6–6')}</T>
      <View style={{ flexDirection: 'row', gap: 10, marginTop: 14 }}>
        {over ? <Big label={t('Finish match')} onPress={() => finish(result)} /> : <>
          <Big label={t('Point us')} onPress={() => point(0)} />
          <Big label={t('Point them')} light onPress={() => point(1)} />
        </>}
      </View>
      {!over ? <Pressable accessibilityRole="button" onPress={() => finish(result || undefined)} style={{ marginTop: 10, alignSelf: 'center' }}><T v="small" color={DIM}>{t('End early')}</T></Pressable> : null}
    </>
  );
}

/* ---------- Ping pong: games to 11, best of 5 ---------- */
function Table({ finish }: { finish: (r?: string) => void }) {
  const { t } = useT();
  const [pts, setPts] = useState<[number, number]>([0, 0]);
  const [games, setGames] = useState<[number, number][]>([]);
  const w = games.filter((g) => g[0] > g[1]).length, l = games.length - w;
  const over = w === 3 || l === 3;
  const serveMe = Math.floor((pts[0] + pts[1]) / (pts[0] >= 10 && pts[1] >= 10 ? 1 : 2)) % 2 === 0;
  const point = (i: 0 | 1) => {
    if (over) return;
    tap();
    const p: [number, number] = [...pts] as [number, number]; p[i]++;
    if (p[i] >= 11 && p[i] - p[1 - i] >= 2) { setGames([...games, p]); setPts([0, 0]); } else setPts(p);
  };
  return (
    <>
      <T v="h2" color={C.white}>{over ? (w === 3 ? t('You won the match') : t('Good match')) : t('Game {n} of 5', { n: games.length + 1 })}</T>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', marginTop: 16 }}>
        {([0, 1] as const).map((i) => (
          <View key={i} style={{ alignItems: 'center', gap: 8 }}>
            <DotDigits value={String(pts[i]).padStart(2, '0')} dot={6} gap={2.4} on={i === 0 ? C.lime : C.white} off="rgba(255,255,255,0.1)" />
            <T v="tiny" color={DIM}>{i === 0 ? t('You') : t('Opponent')}{(i === 0) === serveMe ? ' · ' + t('serve') : ''}</T>
          </View>
        ))}
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 12 }}>
        {[0, 1, 2, 3, 4].map((k) => <View key={k} style={{ width: 22, height: 8, borderRadius: 4, backgroundColor: games[k] ? (games[k][0] > games[k][1] ? C.lime : '#5A5D66') : '#2A2C33' }} />)}
      </View>
      <View style={{ flexDirection: 'row', gap: 10, marginTop: 16 }}>
        {over ? <Big label={t('Finish match')} onPress={() => finish(`${w}–${l}`)} /> : <>
          <Big label={t('Point me')} onPress={() => point(0)} />
          <Big label={t('Point them')} light onPress={() => point(1)} />
        </>}
      </View>
    </>
  );
}

/* ---------- Football: score and match clock ---------- */
function Match({ secs, finish }: { secs: number; finish: (r?: string) => void }) {
  const { t } = useT();
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const half = secs < 20 * 60 ? 1 : 2;
  const goal = (i: 0 | 1) => { tap(); const s: [number, number] = [...score] as [number, number]; s[i]++; setScore(s); };
  return (
    <>
      <T v="h2" color={C.white}>{t('Half {n} · {time}', { n: half, time: clock(secs % (20 * 60)) })}</T>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 18, marginTop: 16 }}>
        <View style={{ alignItems: 'center', gap: 6 }}><DotDigits value={String(score[0])} dot={8} gap={3} on={C.lime} off="rgba(255,255,255,0.1)" /><T v="tiny" color={DIM}>{t('Bibs')}</T></View>
        <DotDigits value="-" dot={8} gap={3} on={DIM} off="transparent" />
        <View style={{ alignItems: 'center', gap: 6 }}><DotDigits value={String(score[1])} dot={8} gap={3} on={C.white} off="rgba(255,255,255,0.1)" /><T v="tiny" color={DIM}>{t('Shirts')}</T></View>
      </View>
      <View style={{ flexDirection: 'row', gap: 10, marginTop: 16 }}>
        <Big label={t('Goal bibs')} onPress={() => goal(0)} />
        <Big label={t('Goal shirts')} light onPress={() => goal(1)} />
      </View>
      <Pressable accessibilityRole="button" onPress={() => finish(`${score[0]}–${score[1]}`)} style={{ marginTop: 12, alignSelf: 'center' }}><T v="label" color={C.lime}>{t('Full time')}</T></Pressable>
    </>
  );
}

/* ---------- Run: distance and pace ---------- */
function Run({ secs, finish }: { secs: number; finish: (r?: string) => void }) {
  const { t } = useT();
  const [paused, setPaused] = useState(false);
  const [moving, setMoving] = useState(0);
  useEffect(() => { if (!paused) setMoving((m) => m + 1); }, [secs]);
  const km = moving / 345; // about 5:45 per km
  const pace = moving > 0 && km > 0 ? Math.round(moving / km) : 345;
  return (
    <>
      <T v="h2" color={C.white}>{paused ? t('Paused') : t('Running')}</T>
      <View style={{ alignItems: 'center', marginTop: 16, gap: 6 }}>
        <DotDigits value={km.toFixed(2).replace('.', ':')} dot={7} gap={2.8} on={C.lime} off="rgba(255,255,255,0.1)" label={t('{n} km', { n: km.toFixed(2) })} />
        <T v="tiny" color={DIM}>{t('kilometres')}</T>
      </View>
      <View style={{ flexDirection: 'row', gap: 10, marginTop: 14 }}>
        <Box label={t('Time')} value={clock(moving)} />
        <Box label={t('Pace')} value={`${clock(pace)} /km`} />
        <Box label={t('Splits')} value={String(Math.floor(km))} />
      </View>
      <View style={{ flexDirection: 'row', gap: 10, marginTop: 14 }}>
        <Big label={paused ? t('Resume') : t('Pause')} light onPress={() => { tap(); setPaused(!paused); }} />
        <Big label={t('Finish run')} onPress={() => finish(t('{n} km', { n: km.toFixed(2) }))} />
      </View>
    </>
  );
}

/* ---------- Swim: laps ---------- */
function Laps({ secs, finish }: { secs: number; finish: (r?: string) => void }) {
  const { t } = useT();
  const [laps, setLaps] = useState<number[]>([]);
  const lastAt = laps.length ? laps[laps.length - 1] : 0;
  return (
    <>
      <T v="h2" color={C.white}>{t('{n} m swum', { n: laps.length * 50 })}</T>
      <View style={{ alignItems: 'center', marginTop: 16, gap: 6 }}>
        <DotDigits value={String(laps.length).padStart(2, '0')} dot={8} gap={3} on={C.lime} off="rgba(255,255,255,0.1)" />
        <T v="tiny" color={DIM}>{t('laps of 50 m')}</T>
      </View>
      <View style={{ flexDirection: 'row', gap: 10, marginTop: 14 }}>
        <Box label={t('This lap')} value={clock(secs - lastAt)} />
        <Box label={t('Last lap')} value={laps.length ? clock(laps.length > 1 ? lastAt - laps[laps.length - 2] : lastAt) : '–'} />
      </View>
      <View style={{ flexDirection: 'row', gap: 10, marginTop: 14 }}>
        <Big label={t('+ Lap')} onPress={() => { tap(); setLaps([...laps, secs]); }} />
        <Big label={t('Finish')} light onPress={() => finish(t('{n} m swum', { n: laps.length * 50 }))} />
      </View>
    </>
  );
}

/* ---------- Yoga: breathing guide through the flow ---------- */
function Flow({ s, finish }: { s: Session; finish: (r?: string) => void }) {
  const { t } = useT();
  const a = useRef(new Animated.Value(0)).current;
  const [inhale, setInhale] = useState(true);
  const [step, setStep] = useState(0);
  useEffect(() => {
    let alive = true;
    const run = (up: boolean) => {
      if (!alive) return;
      setInhale(up);
      Animated.timing(a, { toValue: up ? 1 : 0, duration: up ? 4000 : 6000, easing: Easing.inOut(Easing.sin), useNativeDriver: true }).start(() => run(!up));
    };
    run(true);
    return () => { alive = false; a.stopAnimation(); };
  }, []);
  const last = step >= s.plan.length - 1;
  return (
    <>
      <T v="h2" color={C.white} numberOfLines={1}>{t(s.plan[step]?.name ?? '')} · {t(s.plan[step]?.detail ?? '')}</T>
      <View style={{ height: 170, alignItems: 'center', justifyContent: 'center' }}>
        <Animated.View style={{ position: 'absolute', width: 150, height: 150, borderRadius: 150, backgroundColor: 'rgba(156,139,224,0.35)', transform: [{ scale: a.interpolate({ inputRange: [0, 1], outputRange: [0.65, 1.1] }) }] }} />
        <Animated.View style={{ position: 'absolute', width: 90, height: 90, borderRadius: 90, backgroundColor: '#9C8BE0', transform: [{ scale: a.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1.06] }) }] }} />
        <T v="label" color={C.white} style={{ textAlign: 'center' }}>{inhale ? t('Breathe in') : t('Breathe out')}</T>
      </View>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Big label={last ? t('Finish flow') : t('Next part')} onPress={() => { tap(); last ? finish() : setStep(step + 1); }} />
      </View>
    </>
  );
}

export default function Live() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useT();
  const { sessions, people } = useApp();
  const s = sessions.find((x) => x.id === id) ?? sessions[0];
  const sp = SPORTS[s.sport];
  const buddyId = s.memberIds.find((m) => m !== 'me') ?? (s.hostId !== 'me' ? s.hostId : undefined);
  const buddy = buddyId ? personById(people, buddyId) : null;
  const [secs, setSecs] = useState(0);
  const open = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const iv = setInterval(() => setSecs((v) => v + 1), 1000);
    Animated.timing(open, { toValue: 1, duration: 650, delay: 300, easing: Easing.out(Easing.back(1.3)), useNativeDriver: true }).start();
    return () => clearInterval(iv);
  }, []);

  const finish = (r?: string) => router.replace({ pathname: '/done/[id]', params: { id: s.id, m: String(Math.max(1, Math.round(secs / 60))), ...(r ? { r } : {}) } });

  let body: ReactNode;
  if (sp.mode === 'sets') body = <Sets s={s} buddy={buddy} finish={finish} />;
  else if (sp.mode === 'racket') body = <Racket s={s} finish={finish} />;
  else if (sp.mode === 'table') body = <Table finish={finish} />;
  else if (sp.mode === 'match') body = <Match secs={secs} finish={finish} />;
  else if (sp.mode === 'distance') body = <Run secs={secs} finish={finish} />;
  else if (sp.mode === 'laps') body = <Laps secs={secs} finish={finish} />;
  else body = <Flow s={s} finish={finish} />;

  return (
    <Screen style={{ paddingHorizontal: 14 }}>
      {/* the island: a small pill that springs open into the live card */}
      <Animated.View style={{ backgroundColor: C.ink, borderRadius: 44, padding: 22, opacity: open,
        transform: [{ scale: open.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] }) }, { translateY: open.interpolate({ inputRange: [0, 1], outputRange: [-120, 0] }) }] }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <T v="small" color={DIM} style={{ flex: 1 }} numberOfLines={1}>{t(s.title)} · {buddy ? t('with {name}', { name: t(buddy.name) }) : t('solo')}</T>
          <View style={{ backgroundColor: '#1E2027', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 }}><T v="label" color={C.lime}>{clock(secs)}</T></View>
        </View>
        {body}
      </Animated.View>

      <T v="h3" style={{ marginTop: 22, marginBottom: 10, paddingHorizontal: 6 }}>{t('The plan')}</T>
      <View style={{ backgroundColor: '#F7F7F5', borderRadius: 30, padding: 8 }}>
        {s.plan.map((m, i) => (
          <View key={m.name} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12 }}>
            <View style={{ width: 34, height: 34, borderRadius: 34, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center' }}><T v="tiny" style={{ textAlign: 'center' }}>{i + 1}</T></View>
            <View style={{ flex: 1 }}><T v="label" style={{ fontSize: 15 }}>{t(m.name)}</T><T v="small" color={C.mute}>{t(m.detail)}</T></View>
          </View>
        ))}
      </View>
      <PillButton label={t('End session')} tone="ghost" icon={null} style={{ marginTop: 16 }} onPress={() => finish()} />
    </Screen>
  );
}
