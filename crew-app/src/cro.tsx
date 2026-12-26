import { createContext, memo, useContext, useEffect, useId, useMemo, useRef, useState } from 'react';
import { AccessibilityInfo, Pressable, StyleProp, View, ViewStyle } from 'react-native';
import Svg, { ClipPath, Defs, Ellipse, G, Path, RadialGradient, Stop } from 'react-native-svg';
import * as Haptics from 'expo-haptics';
import { BODY } from './croBody';
import { Ctx, dot, FACE, M, MOVE, N, P, REST, SIGN, stroke } from './croShapes';
import { croInk, LIGHT, useTheme } from './theme';

export type Mood = 'auto' | 'listening' | 'thinking' | 'happy' | 'confused' | 'sleep';
/** False while a screen or section is out of sight, so its characters stop costing anything. */
export const Seen = createContext(true);

/* ---------- one clock for every character on screen ---------- */
const live = new Set<Engine>();
let raf = 0, last = 0, turn = 0, calm = false;
AccessibilityInfo.isReduceMotionEnabled().then((v) => { calm = !!v; }).catch(() => {});
function tick(now: number) {
  raf = 0;
  const dt = Math.min(0.05, (now - last) / 1000);
  turn++;
  // about 30 drawings a second; when a screen is crowded they take turns
  if (dt >= 0.024) {
    last = now;
    const crowd = live.size > 9 ? 2 : 1;
    let i = 0;
    live.forEach((e) => { if ((i++ + turn) % crowd === 0) e.step(Math.min(0.06, dt * crowd)); else e.late += dt; });
  }
  if (live.size) raf = requestAnimationFrame(tick);
}
const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };

class Spring {
  x: number; to: number; v = 0; k: number; c: number;
  constructor(v: number, k = 170, c = 20) { this.x = v; this.to = v; this.k = k; this.c = c; }
  step(dt: number) { for (let i = 0; i < 3; i++) { const h = dt / 3; this.v += ((this.to - this.x) * this.k - this.v * this.c) * h; this.x += this.v * h; } return this.x; }
}
type Frame = { d: string; w: number; op: number; body: any[] };

class Engine {
  sport = 'padel'; face = false; mood: Mood = 'auto'; late = 0; draw: (f: Frame) => void = () => {};
  now = 0; t = Math.random() * 9; pace = 0.85 + Math.random() * 0.3; move: { at: number } | null = null; joy = 0; blinkAt = 1 + Math.random() * 4; lidFor = 0; gaze = 0; easy = 0; next = 2.2; sign = false;
  lookX = new Spring(0, 130, 17); lookY = new Spring(0, 130, 17); squash = new Spring(0, 330, 15); lean = new Spring(0, 150, 15); lid = new Spring(1, 700, 44); big = new Spring(1.1, 150, 20); dim = new Spring(1, 60, 14);
  pts: number[][][] | null = null;
  c: Ctx = { sport: 'padel', t: 0, it: 0, wave: 0, lean: 0, beat: -1, push: (s) => { this.squash.v += s * 34; }, glow: () => {} };
  play() { this.move = { at: this.now }; this.c.beat = -1; this.joy = 0; }
  want(): (P[] | null)[] {
    const c = this.c; c.lean = 0; c.tight = false; this.sign = false;
    if (this.move) {
      const own = !this.face, m = own ? SIGN[c.sport] : MOVE[c.sport], p = (this.now - this.move.at) / m.time;
      if (p < 1) { this.sign = own || !!(m as any).sign; c.tight = this.sign && p > 0.12 && p < 0.9; return m.run(p, c); }
      this.move = null; this.joy = this.now + 1;
    }
    if (this.mood !== 'auto' && (this.face || this.mood !== 'sleep')) return FACE[this.mood](c);
    if (this.joy > this.now) return FACE.happy(c);
    if (!this.face) { this.sign = true; return SIGN[c.sport].run(null, c); }
    return REST[c.sport](c);
  }
  step(dt0: number) {
    const dt = Math.min(0.07, dt0), c = this.c; c.sport = this.sport; this.late = 0;
    if (this.sport === 'add' && !this.face && !calm && !this.move && this.now > this.next) { this.next = this.now + 7.5; this.play(); }
    this.now += dt; this.t += dt; c.t = calm ? 0 : this.t; if (calm) c.it = 0; else if (!this.move) c.it += dt * this.pace;
    const g = this.want();
    if (this.face && !calm && this.mood !== 'thinking') { this.gaze -= dt; if (this.gaze <= 0) { this.gaze = 1.3 + Math.random() * 2.4; const up = Math.random() < 0.3; this.lookX.to = up ? 0 : (Math.random() * 2 - 1) * 7; this.lookY.to = up ? 0 : (Math.random() * 2 - 1) * 4; } } else { this.lookX.to = 0; this.lookY.to = 0; }
    this.easy = this.sign && !this.move ? this.easy + dt : 0;
    this.big.to = this.sign ? 1.1 : 1; this.dim.to = this.mood === 'sleep' && this.face ? 0.45 : 1; this.lean.to = c.lean;
    this.blinkAt -= dt; if (this.blinkAt < 0) { this.blinkAt = 2.4 + Math.random() * 4.5; if (!calm && this.face && (this.mood === 'auto' || this.mood === 'listening')) this.lidFor = 0.12; }
    if (this.lidFor > 0) { this.lidFor -= dt; this.lid.to = 0.08; } else this.lid.to = 1;
    [this.lookX, this.lookY, this.squash, this.lean, this.lid, this.big, this.dim].forEach((s) => { if (calm) { s.x = s.to; s.v = 0; } else s.step(dt); });
    if (!this.pts) this.pts = Array.from({ length: M }, (_, j) => (g[j] || dot(0, 0)).map(([x, y]) => [x, y, 0, 0, g[j] ? 1 : 0]));
    const lid = Math.max(0.06, this.lid.x); let d = '';
    const h = dt / 4;
    for (let j = 0; j < M; j++) {
      const goal = g[j], q = this.pts[j];
      if (!goal) { q[0][4] = 0; continue; }
      const fresh = !q[0][4]; q[0][4] = 1; const snap = fresh || calm || this.easy > 0.7;
      const kk = c.tight ? 1500 : 620, z = c.tight ? 74 : 38;
      for (let i = 0; i < N; i++) {
        const p = q[i], gx = goal[i][0], gy = goal[i][1];
        if (snap) { p[0] = gx; p[1] = gy; p[2] = p[3] = 0; continue; }
        const k = c.tight ? kk : kk * (1 - (0.62 * i) / N);
        for (let r = 0; r < 4; r++) { p[2] += ((gx - p[0]) * k - p[2] * z) * h; p[3] += ((gy - p[1]) * k - p[3] * z) * h; p[0] += p[2] * h; p[1] += p[3] * h; }
      }
      if (j > 1 || this.sign || lid > 0.985) d += stroke(q);
      else { let m = 0; for (const p of q) m += p[1]; m /= N; d += stroke(q.map((p) => [p[0], m + (p[1] - m) * lid])); }
    }
    const sq = Math.max(-0.22, Math.min(0.3, this.squash.x)), gz = this.sign ? 0.3 : 1;
    this.draw({ d: d || 'M0 0', w: 6.2, op: this.dim.x, body: [Math.round((60 + this.lookX.x * gz) * 100) / 100, Math.round((60 + this.lookY.x * gz) * 100) / 100, Math.round(this.big.x * 1000) / 1000, Math.round(this.lean.x * 100) / 100, Math.round(sq * 1000) / 1000] });
  }
}

/** The body, its light inside and the light it leaves on the ground. Drawn once. */
const Shell = memo(function Shell({ sport, size, lit, dark }: { sport: string; size: number; lit: boolean; dark: boolean }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [a, b] = LIGHT[sport] ?? LIGHT.padel;
  const W = (size * 160) / 120, H = (size * 140) / 120; // room for the ground light, so it is never cut
  const grad = (n: string, col: string, o: number) => <RadialGradient id={id + n} cx="50%" cy="50%" rx="50%" ry="50%"><Stop offset="0" stopColor={col} stopOpacity={o} /><Stop offset="0.45" stopColor={col} stopOpacity={o * 0.45} /><Stop offset="1" stopColor={col} stopOpacity={0} /></RadialGradient>;
  return (
    <Svg width={W} height={H} viewBox="-20 -4 160 140" style={{ position: 'absolute', left: (size - W) / 2, top: (-4 * size) / 120 }}>
      <Defs>{grad('a', a, 0.95)}{grad('b', b, 0.9)}<ClipPath id={id + 'c'}><Path d={BODY} /></ClipPath></Defs>
      {lit ? <G opacity={0.55}><Ellipse cx={42} cy={110} rx={40} ry={15} fill={`url(#${id}a)`} /><Ellipse cx={80} cy={110} rx={38} ry={15} fill={`url(#${id}b)`} /></G> : null}
      <Path d={BODY} fill={croInk(dark)} />
      {lit ? <G clipPath={`url(#${id}c)`}><Ellipse cx={42} cy={110} rx={62} ry={52} fill={`url(#${id}a)`} /><Ellipse cx={86} cy={114} rx={56} ry={46} fill={`url(#${id}b)`} /></G> : null}
    </Svg>
  );
});

/**
 * A living character. `k` is its sport. `face` shows the face instead of the sport sign.
 * Tap it to see its move, unless it sits inside something that is a button itself (`still`).
 */
export function Cro({ k, size, face = false, mood = 'auto', lit = true, still = false, playKey, label, style, onTap }: { k: string; size: number; face?: boolean; mood?: Mood; lit?: boolean; still?: boolean; playKey?: any; label?: string; style?: StyleProp<ViewStyle>; onTap?: () => void }) {
  const { dark } = useTheme();
  const seen = useContext(Seen);
  const e = useMemo(() => new Engine(), []);
  const [f, setF] = useState<Frame | null>(null);
  const sport = SIGN[k] ? k : 'gym';
  if (e.sport !== sport) { e.sport = sport; e.easy = 0; }
  e.face = face; e.mood = mood;
  if (!e.pts) { e.big.x = face ? 1 : 1.1; let first: Frame | null = null; e.draw = (x) => { first = x; }; e.step(0.001); (e as any).first = first; }
  useEffect(() => { e.draw = setF; }, []);
  useEffect(() => {
    if (!seen) return;
    live.add(e); wake();
    return () => { live.delete(e); };
  }, [seen]);
  const once = useRef(true);
  useEffect(() => { if (once.current) { once.current = false; return; } e.play(); }, [playKey]);
  const q: Frame = f ?? (e as any).first;
  const [gx, gy, big, lean, sq] = q.body;
  const body = (
    <View style={{ width: size, height: size, transformOrigin: '50% 90%', transform: [{ skewX: `${lean}deg` }, { scaleX: 1 + sq * 0.7 }, { scaleY: 1 - sq }] }}>
      <Shell sport={sport} size={size} lit={lit} dark={dark} />
      <Svg width={size} height={size} viewBox="0 0 120 120" style={{ position: 'absolute', left: 0, top: 0 }}>
        <Path d={q.d} transform={`translate(${gx} ${gy}) scale(${big})`} opacity={q.op} fill="none" stroke={dark ? '#0E0E11' : '#F2F2F4'} strokeWidth={q.w} strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    </View>
  );
  if (still) return <View pointerEvents="none" accessibilityLabel={label} style={style}>{body}</View>;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label ?? k} style={style}
      onPressIn={() => { e.squash.to = 0.1; }} onPressOut={() => { e.squash.to = 0; }}
      onPress={() => { Haptics.selectionAsync().catch(() => {}); e.play(); onTap?.(); }}>{body}</Pressable>
  );
}

/** An empty place: the character's outline, dashed. */
export function Seat({ size, strong, children }: { size: number; strong?: boolean; children?: any }) {
  const { c } = useTheme();
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} viewBox="0 0 120 120" style={{ position: 'absolute' }}><Path d={BODY} fill="none" stroke={strong ? c.ink : c.dot} strokeWidth={5} strokeDasharray="11 9" strokeLinecap="round" /></Svg>
      {children}
    </View>
  );
}
