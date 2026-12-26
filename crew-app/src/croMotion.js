/* The living characters as native vector animations (Lottie), written by hand as keyframes.
 * The phone plays these by itself at its own screen speed: no app code runs while they move.
 * Drawn on a 120 x 120 square whose middle is 0,0 for the face or sign. 60 frames a second. */
import { BODY } from './croBody';

const D = Math.PI / 180;
/* ---------- keyframes ---------- */
const E = { io: [0.42, 0, 0.58, 1], out: [0.16, 0.8, 0.3, 1], in: [0.6, 0, 0.9, 0.4], lin: [0, 0, 1, 1], soft: [0.35, 0, 0.25, 1] };
const st = (v) => ({ a: 0, k: v });
const arr = (v) => (Array.isArray(v) ? v : [v]);
/** [[frame, value, ease to the next], ...] */
const kf = (keys, d = 'io') => ({ a: 1, k: keys.map(([t, v, e], i) => { const s = Array.isArray(v) || typeof v === 'number' ? arr(v) : [v]; if (i === keys.length - 1) return { t, s }; const b = E[e || d]; return { t, s, o: { x: b[0], y: b[1] }, i: { x: b[2], y: b[3] } }; }) });
const val = (v) => (v && typeof v === 'object' && !Array.isArray(v) && 'a' in v ? v : st(v));

/* ---------- drawing ---------- */
const g = (it, t = {}) => ({ ty: 'gr', it: [...it, { ty: 'tr', p: val(t.p ?? [0, 0]), a: val(t.c ?? [0, 0]), s: val(t.s ?? [100, 100]), r: val(t.r ?? 0), o: val(t.o ?? 100), sk: st(0), sa: st(0) }] });
const P = (v, c = false, i, o) => ({ v, i: i || v.map(() => [0, 0]), o: o || v.map(() => [0, 0]), c });
/** A smooth bend: each piece of the arc is a proper curve, never a row of dots. */
const arcP = (cx, cy, rx, a0, a1, ry = rx) => {
  const full = Math.abs(a1 - a0) >= 359.9, n = Math.max(1, Math.ceil(Math.abs(a1 - a0) / 90)), step = ((a1 - a0) / n) * D, k = (4 / 3) * Math.tan(step / 4), v = [], i = [], o = [];
  for (let j = 0; j <= (full ? n - 1 : n); j++) { const a = a0 * D + step * j, c = Math.cos(a), s = Math.sin(a); v.push([cx + rx * c, cy + ry * s]); o.push([-rx * s * k, ry * c * k]); i.push([rx * s * k, -ry * c * k]); }
  if (!full) { i[0] = [0, 0]; o[n] = [0, 0]; }
  return P(v, full, i, o);
};
const waveP = (w, y, amp, ph) => { const n = 9, v = [], i = [], o = [], h = (2 * w) / (n - 1); for (let j = 0; j < n; j++) { const u = j / (n - 1), q = u * Math.PI * 3 + ph, m = (amp * Math.cos(q) * Math.PI * 3) / (2 * w); v.push([-w + 2 * w * u, y + amp * Math.sin(q)]); o.push([h / 3, (m * h) / 3]); i.push([-h / 3, (-m * h) / 3]); } i[0] = [0, 0]; o[n - 1] = [0, 0]; return P(v, false, i, o); };
let INK = [1, 1, 1, 1];
const W = 6.2;
const pen = (w = W) => ({ ty: 'st', c: st(INK), o: st(100), w: val(w), lc: 2, lj: 2 });
/** One stroke. Give it a path, or keyframes of paths. */
const ln = (p, t, w, extra = []) => g([{ ty: 'sh', ks: p.a === 1 ? p : st(p) }, ...extra, pen(w)], t);
const L = (...v) => P(v);
const ring = (r, t, w) => ln(arcP(0, 0, r, -90, 270), t, w);
const dot = (r, t) => g([{ ty: 'el', p: st([0, 0]), s: st([r * 2, r * 2]) }, { ty: 'fl', c: st(INK), o: st(100), r: 1 }], t);
const waves = (w, y, amp, op, turns = 1, off = 0, dir = -1) => { const n = 8 * turns, k = []; for (let i = 0; i <= n; i++) k.push([(op * i) / n, waveP(w, y, amp, off + dir * (i / 8) * Math.PI * 2), 'lin']); return kf(k); };

/* ---------- the body: weight, hits and tilt ---------- */
const hit = (t, a) => [[t, [100, 100], 'out'], [t + 5, [100 + 72 * a, 100 - 100 * a], 'soft'], [t + 15, [100 - 42 * a, 100 + 58 * a], 'io'], [t + 26, [100 + 18 * a, 100 - 22 * a], 'io'], [t + 38, [100, 100], 'io']];
/** Breathes whenever nothing else is happening. */
const weight = (op, hits = [], deep = 1.7) => { const ks = [[0, [100, 100]]]; const fill = (from, to) => { const n = Math.floor((to - from) / 46); if (n < 2) return; const e = n - (n % 2), s = (to - from) / e; for (let i = 1; i < e; i++) ks.push([from + s * i, i % 2 ? [100 - deep * 0.7, 100 + deep] : [100, 100]]); }; let at = 0; for (const h of hits) { fill(at, h[0][0]); for (const k of h) if (k[0] > ks[ks.length - 1][0]) ks.push(k); at = h[h.length - 1][0]; } fill(at, op); if (ks[ks.length - 1][0] < op) ks.push([op, [100, 100]]); return kf(ks); };

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const grad = (h, x, y, r, o) => { const c = rgb(h); return { ty: 'gf', o: st(100), r: 1, g: { p: 3, k: st([0, ...c, 0.45, ...c, 1, ...c, 0, o, 0.45, o * 0.45, 1, 0]) }, s: st([x, y]), e: st([x + r, y]), t: 2, h: st(0), a: st(0) }; };
const bodyP = (() => { const n = BODY.match(/-?[\d.]+/g).map(Number), v = [[n[0], n[1]]], i = [[0, 0]], o = []; for (let k = 2; k < n.length; k += 4) { const [x0, y0] = v[v.length - 1], [cx, cy, x, y] = n.slice(k, k + 4); o.push([((cx - x0) * 2) / 3, ((cy - y0) * 2) / 3]); i.push([((cx - x) * 2) / 3, ((cy - y) * 2) / 3]); v.push([x, y]); } i[0] = i.pop(); v.pop(); return P(v, true, i, o); })();
export const BOX = { x: -24, y: -24, w: 168, h: 168 };
function whole({ op, art, body, tilt = 0, light, dark, lit, o = 100 }) {
  const c = dark ? [242 / 255, 242 / 255, 244 / 255, 1] : [14 / 255, 14 / 255, 17 / 255, 1], shape = { ty: 'sh', ks: st(bodyP) }, [a, b] = light;
  const inside = [g([{ ...art }], { p: [60, 60], o })];
  if (lit) inside.push(g([shape, grad(b, 86, 114, 54, 0.92)]), g([shape, grad(a, 42, 111, 59, 0.97)]));
  inside.push(g([shape, { ty: 'fl', c: st(c), o: st(100), r: 1 }]));
  const it = [g(inside, { p: [60, 106], c: [60, 106], s: body, r: tilt })];
  if (lit) it.push(g([g([{ ty: 'el', p: st([0, 0]), s: st([80, 80]) }, grad(a, 0, 0, 40, 0.55)], { p: [43, 111], s: [100, 38] }), g([{ ty: 'el', p: st([0, 0]), s: st([80, 80]) }, grad(b, 0, 0, 40, 0.52)], { p: [80, 111], s: [100, 38] })]));
  return { v: '5.7.4', fr: 60, ip: 0, op, w: BOX.w, h: BOX.h, nm: 'cro', ddd: 0, assets: [], layers: [{ ddd: 0, ind: 1, ty: 4, nm: 'c', sr: 1, ks: { o: st(100), r: st(0), p: st([-BOX.x, -BOX.y, 0]), a: st([0, 0, 0]), s: st([100, 100, 100]) }, ao: 0, shapes: it, ip: 0, op, st: 0, bm: 0 }] };
}

/* ================= sport signs ================= */
const SIGN = {
  add: (play) => {
    const op = play ? 66 : 300, t = play ? 0 : 200;
    const spin = [[t, 0, 'io'], [t + 12, -28, 'in'], [t + 36, 196, 'soft'], [t + 50, 176, 'io'], [t + 62, 180]];
    return { op, body: weight(op, [hit(t + 28, 0.1)]), tilt: play ? 0 : kf([[0, 0], [70, 3], [150, -3], [200, 0], [op, 0]]), art: g([ln(L([-16, 0], [16, 0])), ln(L([0, -16], [0, 16]))], { r: kf(play ? spin : [[0, 0], ...spin, [op, 180]]), s: play ? 100 : kf([[0, [100, 100]], [50, [112, 112]], [100, [100, 100]], [150, [112, 112]], [200, [100, 100]], [op, [100, 100]]]) }) };
  },
  /* winds up, meets the ball, follows through */
  padel: (play) => {
    const op = play ? 84 : 252, t = play ? 0 : 158;
    const swing = [[t, 38, 'io'], [t + 18, 88, 'in'], [t + 29, -40, 'out'], [t + 46, -54, 'io'], [t + 66, 46, 'io'], [t + 80, 38]];
    const r = kf(play ? swing : [[0, 38], [38, 52], [80, 26], [120, 50], ...swing, [op, 38]]);
    const ball = dot(3.4, { p: kf([[t + 6, [-27, -24], 'in'], [t + 26, [-7, -17], 'out'], [t + 42, [28, -28]]]), o: kf([[t + 5, 0], [t + 7, 100, 'lin'], [t + 36, 100, 'lin'], [t + 42, 0]]) });
    return { op, body: weight(op, [hit(t + 25, 0.09)]), tilt: kf([...(play ? [] : [[0, 0], [60, 2.5], [120, -2]]), [t, 0], [t + 18, 7, 'in'], [t + 32, -8, 'out'], [t + 62, 2], [t + 80, 0], ...(play ? [] : [[op, 0]])]),
      art: g([ball, g([dot(3.1, { p: [-5.6, -22] }), dot(3.1, { p: [5.6, -22] }), dot(3.1, { p: [0, -12] }), ln(arcP(0, -18, 16, -90, 270, 18)), ln(L([0, 1], [0, 19]))], { p: [0, 8], r })]) };
  },
  /* rolls; when played it is struck into the top corner */
  football: (play) => {
    const v = (k, r) => [Math.sin(k * 72 * D) * r, -Math.cos(k * 72 * D) * r];
    const pent = ln(P([0, 1, 2, 3, 4].map((k) => v(k, 7)), true)), seams = [0, 1, 2, 3, 4].map((k) => ln(L([-4.5, -20.5], [4.5, -20.5]), { r: k * 72 }));
    const inner = (t) => g([pent, ...seams], t);
    if (!play) return { op: 280, body: weight(280, [hit(196, 0.07)]), tilt: kf([[0, 0], [60, 4], [140, -5], [180, 3], [215, 0], [280, 0]]), art: g([inner({ r: kf([[0, 0], [60, 62], [140, -58], [180, -30, 'in'], [225, 372, 'out'], [280, 360]]) }), ring(26)]) };
    const op = 112;
    return { op, body: weight(op, [hit(46, 0.13)]), tilt: kf([[0, 0], [20, 6], [34, -9, 'out'], [60, 3], [84, 0], [op, 0]]), art: g([
      g([inner({ r: kf([[0, 0], [20, -40, 'in'], [50, 620, 'out'], [84, 700], [108, 720]]), o: kf([[8, 100], [16, 0, 'lin'], [80, 0], [92, 100]]) }), ring(26, {}, kf([[0, W], [18, W / 0.33], [40, W / 0.27], [76, W / 0.27, 'io'], [96, W / 1.07], [108, W]]))], { p: kf([[0, [0, 0]], [18, [0, 17], 'in'], [40, [13, -5], 'out'], [50, [14, -3]], [76, [14, -3]], [98, [0, 0]]]), s: kf([[0, [100, 100]], [18, [33, 33]], [40, [26, 26]], [76, [26, 26], 'io'], [96, [107, 107]], [108, [100, 100]]]) }),
      ln(kf([[12, L([-28, 24], [-28, -20], [28, -20], [28, 24])], [42, L([-28, 24], [-28, -20], [28, -20], [28, 24]), 'out'], [47, L([-28, 24], [-27, -24], [31, -24], [28, 24])], [55, L([-28, 24], [-28, -18], [27, -18], [28, 24])], [64, L([-28, 24], [-28, -20], [28, -20], [28, 24])]]), { o: kf([[8, 0, 'lin'], [12, 100], [78, 100, 'lin'], [84, 0]]) }, W, [{ ty: 'tm', s: st(0), e: kf([[8, 0, 'out'], [30, 100]]), o: st(0), m: 1 }]),
    ]) };
  },
  /* the ball bounces on the rim; when played it drops through and the net swings */
  basketball: (play) => {
    const net = (w) => L([-17, 5], [-11 + w, 25], [0, 25 + Math.abs(w) * 0.5], [11 + w, 25], [17, 5]), rim = ln(L([-25, -3], [25, -3]));
    const squish = (t) => [[t - 5, [100, 100], 'in'], [t, [118, 80], 'out'], [t + 8, [94, 107]], [t + 18, [100, 100]]];
    if (!play) { const op = 216, B = [0, 44, 80, 108, 128]; const p = [], s = [], n = [[0, net(0)]]; B.forEach((t, i) => { p.push([t, [14, -15], 'out']); const h = B[i + 1]; if (h) p.push([(t + h) / 2, [14, -15 - [17, 12, 8, 4][i]], 'in']); if (i) { s.push([t - 4, [100, 100]], [t, [114, 84], 'out'], [t + 7, [100, 100]]); n.push([t, net(0), 'out'], [t + 6, net(i % 2 ? 3 : -3)], [t + 15, net(0)]); } });
      p.push([150, [14, -15], 'out'], [183, [14, -31], 'in'], [op, [14, -15]]); return { op, body: weight(op, [hit(43, 0.05), hit(107, 0.03)]), tilt: kf([[0, 0], [60, -3], [130, 3], [op, 0]]), art: g([ring(8.5, { p: kf(p), s: kf(s) }), rim, ln(kf(n))]) }; }
    const op = 108;
    return { op, body: weight(op, [hit(45, 0.15)]), tilt: kf([[0, 0], [16, -5], [40, 4], [70, 0], [op, 0]]), art: g([ring(8.5, { p: kf([[0, [14, -15], 'out'], [20, [2, -31], 'in'], [40, [0, 2], 'lin'], [50, [0, 28]], [51, [14, -32], 'in'], [82, [14, -15], 'out'], [91, [14, -21], 'in'], [100, [14, -15]]]), s: kf([[0, [100, 100]], [40, [92, 112]], [51, [100, 100]], ...squish(82)]), o: kf([[44, 100, 'lin'], [50, 0, 'lin'], [55, 0, 'lin'], [62, 100]]) }), rim, ln(kf([[36, net(0), 'out'], [44, L([-17, 5], [-8, 30], [0, 33], [8, 30], [17, 5])], [54, net(6)], [66, net(-4.5)], [78, net(2.5)], [92, net(0)]]))]) };
  },
  /* the seams turn; when played it is a rally over the net */
  tennis: (play) => {
    const seams = (t) => g([ln(arcP(-31, 0, 18, -48, 48)), ln(arcP(31, 0, 18, 132, 228))], t);
    if (!play) return { op: 264, body: weight(264, [hit(170, 0.08)]), tilt: kf([[0, 0], [70, -4], [140, 4], [190, 0], [264, 0]]), art: g([seams({ r: kf([[0, -28], [70, 26], [140, -40, 'in'], [196, 346, 'out'], [264, 332]]) }), ring(25)]) };
    const op = 128, X = [-21, 21, -21, 21, -21], p = [[0, [0, 0]], [16, [-21, 8], 'out']], s = [[0, [100, 100]], [16, [30, 30]]], sq = [];
    for (let i = 0; i < 4; i++) { const t = 16 + i * 20, m = (X[i] + X[i + 1]) / 2; p.push([t + 10, [m, -20 + i * 1.5], 'in'], [t + 20, [X[i + 1], 8], 'out']); }
    p.push([118, [0, 0]]); [36, 56, 76].forEach((t) => sq.push(hit(t - 4, 0.05).slice(0, 4))); s.push([96, [30, 30], 'io'], [114, [108, 108]], [124, [100, 100]]);
    const lines = { s: kf([[10, [0, 100], 'out'], [24, [100, 100]], [94, [100, 100], 'io'], [104, [0, 100]]]), o: kf([[8, 0, 'lin'], [11, 100], [100, 100, 'lin'], [104, 0]]) };
    return { op, body: weight(op, sq), tilt: kf([[0, 0], [16, 5], [36, -6], [56, 6], [76, -6], [96, 5], [116, 0], [op, 0]]), art: g([g([seams({ r: kf([[0, -28], [118, 332]]), o: kf([[8, 100, 'lin'], [14, 0], [98, 0, 'lin'], [108, 100]]) }), ring(25, {}, kf([[0, W], [16, W / 0.31], [96, W / 0.31, 'io'], [114, W / 1.08], [124, W]]))], { p: kf(p), s: kf(s) }), ln(L([0, 9], [0, 26]), lines), ln(L([-27, 26], [27, 26]), lines)]) };
  },
  /* a real stride: hip and knee, opposite arm */
  running: (play) => {
    const cyc = play ? 26 : 44, reps = play ? 4 : 1, op = cyc * reps, N = 12 * reps, F = Array.from({ length: N + 1 }, (_, i) => i), ph = (i) => (i / 12) * Math.PI * 2 + 1.35, tk = (fn) => kf(F.map((i) => [(op * i) / N, fn(ph(i)), 'lin'])), amp = play ? 1.12 : 1;
    const leg = (o) => g([g([ln(L([0, 0], [0, 13]))], { p: [0, 13], r: tk((f) => 52 + 14 * Math.sin(f + o) + 36 * Math.cos(f + o)) }), ln(L([0, 0], [0, 13]))], { p: [-2, 5], r: tk((f) => -(12 + 52 * amp * Math.sin(f + o))) });
    const arm = (o) => g([g([ln(L([0, 0], [0, 9]))], { p: [0, 10], r: -88 }), ln(L([0, 0], [0, 10]))], { p: [4, -11], r: tk((f) => 6 - 54 * amp * Math.sin(f + o)) });
    const bob = (f) => [0, 1 - Math.abs(Math.cos(f)) * 4.5];
    return { op, body: kf(F.map((i) => { const b = Math.abs(Math.cos(ph(i))); return [(op * i) / N, [101.5 - b * 3, 98 + b * 4.5], 'lin']; })), tilt: play ? kf([[0, 0], [18, -6, 'out'], [36, 10], [op - 26, 10], [op - 8, -3], [op, 0]]) : kf([[0, 3], [op / 2, 5], [op, 3]]), art: g([arm(0), dot(5.6, { p: [9, -24] }), ln(L([4, -11], [-2, 5])), leg(0), leg(Math.PI), arm(Math.PI)], { p: tk(bob) }) };
  },
  /* lifts with effort: the bar bends, the body takes the weight */
  gym: (play) => {
    const bar = (b) => P([[-28, b], [0, 0], [28, b]], false, [[0, 0], [-14, -b * 0.35], [-10, -b * 0.4]], [[10, -b * 0.4], [14, -b * 0.35], [0, 0]]);
    const T = play ? [[0, 0, 0], [12, 9, 1.5], [26, -17, 6], [36, -19, -3], [50, 7, -5], [56, 9, 3], [70, -19, 6.5], [82, -21, -3], [98, 6, -5], [106, 1, 2], [114, 0, 0]] : [[0, 0, 0], [40, 6, 1.5], [76, -8, 4], [96, -9, -2], [140, 5, -3], [160, 6, 1.5], [196, -9, 4], [214, -9, -2], [250, 1, -2], [264, 0, 0]], op = T[T.length - 1][0];
    const pl = (x, h, m) => ln(L([0, -h], [0, h]), { p: kf(T.map(([t, y, b]) => [t, [x, y + b * m]])), r: kf(T.map(([t, , b]) => [t, Math.sign(x) * b * 1.5])) });
    return { op, body: play ? weight(op, [hit(8, 0.1), hit(50, 0.13), hit(96, 0.07)].map((h, i, a) => (a[i + 1] ? h.filter((k) => k[0] < a[i + 1][0][0]) : h.filter((k) => k[0] < op)))) : kf(T.map(([t, y]) => [t, [100 + y * 0.28, 100 - y * 0.42]])), tilt: play ? kf([[0, 0], [26, 2.5], [36, -2.5], [56, 0], [70, -3], [82, 3], [106, 0], [op, 0]]) : 0,
      art: g([ln(kf(T.map(([t, , b]) => [t, bar(b)])), { p: kf(T.map(([t, y]) => [t, [0, y]])) }), pl(-16, 17, 0.4), pl(16, 17, 0.4), pl(-28, 9, 1), pl(28, 9, 1)]) };
  },
  /* front crawl: the arm goes over, the water runs past */
  swim: (play) => {
    const op = play ? 120 : 132, turns = play ? 2 : 1, dip = play ? [[0, 0], [30, 2.5], [60, -1], [90, 2.5], [op, 0]] : [[0, 0], [44, -2.2], [92, 2], [op, 0]];
    const one = (a, len) => [[a, 0, 'io'], [a + len * 0.42, 150, 'lin'], [a + len * 0.62, 235, 'lin'], [a + len, 360]], r = play ? [...one(0, 60), ...one(60, 60).slice(1).map(([t, v, e]) => [t, v + 360, e])] : one(16, 104);
    const fade = (a, len) => [[a + len * 0.3, 100, 'lin'], [a + len * 0.38, 0, 'lin'], [a + len * 0.68, 0, 'lin'], [a + len * 0.76, 100, 'lin']];
    return { op, body: weight(op, [], 2.2), tilt: kf(play ? [[0, 0], [15, 7], [45, -6], [75, 7], [105, -6], [op, 0]] : [[0, 0], [40, 4], [92, -4], [op, 0]]), art: g([
      g([dot(5.8, { p: [17, -7] }), ln(L([-23, 5], [-2, -5])), ln(L([0, 0], [-8, -14], [7, -18]), { p: [-2, -5], r: kf(play ? r : [[0, 0], ...r, [op, 360]]), o: kf(play ? [...fade(0, 60), ...fade(60, 60)] : fade(16, 104)) })], { p: kf(dip.map(([t, y]) => [t, [0, y]])) }),
      ln(waves(27, 14, 3, op, turns + 1)), ln(waves(27, 26, 3, op, turns + 1, 0.8))]) };
  },
  /* wheels turn, the frame rides the road; when played, a wheelie */
  cycling: (play) => {
    const op = play ? 116 : 150, wheel = (x) => ln(arcP(0, 0, 11.5, -40, 280), { p: [x, 0], r: play ? kf([[0, 0], [op, 1080]]) : kf([[0, 0, 'lin'], [op, 360]]) });
    const road = play ? 0 : kf([[0, [0, 0]], [18, [0, -1.6]], [36, [0, 0]], [56, [0, -0.8]], [75, [0, 0]], [92, [0, -2]], [112, [0, 0]], [op, [0, 0]]]);
    return { op, body: weight(op, play ? [hit(66, 0.13)] : [], 1.4), tilt: play ? kf([[0, 0], [14, 5, 'in'], [32, -9, 'out'], [58, -7, 'in'], [70, 4], [92, 0], [op, 0]]) : kf([[0, 1], [50, 3], [100, -1], [op, 1]]), art: g([g([ln(P([[0, 0], [11, -19], [28, -19], [36, 0]])), ln(L([28, -19], [25, -32], [34, -32])), ln(L([4, -29], [14, -29])), wheel(0), wheel(36)], { p: [-18, 11], r: play ? kf([[0, 0], [14, 4, 'in'], [32, -27, 'out'], [46, -30], [56, -26, 'in'], [68, 3, 'out'], [78, -2], [90, 0]]) : 0 })], { p: road || [0, 0] }) };
  },
};

/* ================= faces ================= */
const lidP = (p, k) => { const y = ([a, b]) => [a, b * k]; return P(p.v.map(y), p.c, p.i.map(y), p.o.map(y)); };
/** An eye that shuts now and then. The line keeps its thickness. */
const eye = (p, x, y, at) => { if (p.a === 1 || !at) return ln(p, { p: [x, y] }); const k = [[0, p]]; at.forEach((t) => k.push([t, p, 'in'], [t + 4, lidP(p, 0.06), 'out'], [t + 12, lidP(p, 1.1)], [t + 18, p])); k.push([300, p]); return ln(kf(k), { p: [x, y] }); };
const O = (r) => arcP(0, 0, r, -90, 270);
/** Looks around: the face slides across the body and the body follows a little. */
const LOOK = [[0, 0, 0], [54, 0, 0], [66, 8, -2], [128, 8, -1], [142, -8, 1], [206, -8, 0], [220, 1, -5], [262, 1, -4], [276, 0, 0], [300, 0, 0]];
let MIRROR = 1;
const look = (q0 = 1, q = q0 * MIRROR) => ({ op: 300, gaze: kf(LOOK.map(([t, x, y]) => [t, [x * q, y * q0], 'soft'])), tilt: kf(LOOK.map(([t, x]) => [t, x * 0.55 * q, 'soft'])), bl: [44, 133, 209, 266] });
const face = (l, r, m, extra = []) => ({ q = 1, hits = [], tilt } = {}) => { const k = look(q); return { op: 300, body: weight(300, hits), tilt: tilt || k.tilt, art: g([l(k.bl), r(k.bl), m, ...extra].filter(Boolean), { p: k.gaze }) }; };
const smile = (x, y, rx, a, b, ry, up = 1.3, at = 220) => ln(kf([[0, arcP(x, y, rx, a, b, ry)], [at, arcP(x, y, rx, a, b, ry)], [at + 14, arcP(x, y - 1, rx * 1.12, a, b, ry * up)], [at + 44, arcP(x, y - 1, rx * 1.12, a, b, ry * up)], [at + 58, arcP(x, y, rx, a, b, ry)], [300, arcP(x, y, rx, a, b, ry)]]));
const FACE = {
  add: (o) => face((s) => eye(L([0, -5], [0, 5]), -14, -9, s), (s) => eye(L([0, -5], [0, 5]), 14, -9, s), smile(0, 7, 11, 160, 20, 9))(o),
  /* the ball rolls from one cheek to the other */
  padel: (o) => face((s) => eye(L([-6, -1], [6, 1]), -14, -12, s), (s) => eye(L([-6, 1], [6, -1]), 14, -12, s), smile(-2, 6, 12, 130, 15, 10), [dot(3.3, { p: kf([[0, [20, 12]], [126, [20, 12], 'io'], [140, [23, 3], 'io'], [156, [20, 12]], [220, [20, 12]], [236, [22, 6]], [252, [20, 12]], [300, [20, 12]]]) })])(o),
};
/* shouts at the goal */
FACE.football = () => face((s) => eye(L([6.5, -6.5], [-6.5, -6.5], [-6.5, 6.5]), -14.5, -10.5, s), (s) => eye(L([-6.5, -6.5], [6.5, -6.5], [6.5, 6.5]), 14.5, -10.5, s), ring(8, { p: [0, 13], s: kf([[0, [100, 100]], [144, [100, 100]], [154, [76, 70]], [164, [128, 134], 'out'], [176, [112, 118]], [190, [126, 132]], [206, [100, 100]], [300, [100, 100]]]) }))({ q: 0.9, hits: [hit(152, 0.09)] });
/* dribbles its own mouth */
FACE.basketball = () => { const y = (t, v, e) => [t, [0, v], e]; return face((s) => eye(L([0, -4.5], [0, 4.5]), -15, -11.5, s), (s) => eye(L([0, -4.5], [0, 4.5]), 15, -11.5, s), ring(9.2, { p: kf([y(0, 13), y(146, 13, 'out'), y(158, 2, 'in'), y(170, 21, 'out'), y(182, 5, 'in'), y(193, 20, 'out'), y(202, 11, 'in'), y(210, 16), y(222, 13), y(300, 13)]), s: kf([[164, [100, 100]], [170, [118, 78], 'out'], [177, [96, 104]], [189, [100, 100]], [193, [112, 86], 'out'], [200, [100, 100]]]) }))({ q: 0.8, hits: [hit(168, 0.11).slice(0, 4), hit(208, 0.04)] }); };
/* screws its eyes up at the hit */
FACE.tennis = () => face((s) => eye(kf([[0, L([-6, -7], [6, 0], [-6, 7])], [150, L([-6, -7], [6, 0], [-6, 7])], [158, L([-7, -4], [7, 0], [-7, 4]), 'out'], [172, L([-6, -8], [6, 0], [-6, 8])], [184, L([-6, -7], [6, 0], [-6, 7])], [300, L([-6, -7], [6, 0], [-6, 7])]]), -15, -8, s), (s) => eye(kf([[0, L([6, -7], [-6, 0], [6, 7])], [150, L([6, -7], [-6, 0], [6, 7])], [158, L([7, -4], [-7, 0], [7, 4]), 'out'], [172, L([6, -8], [-6, 0], [6, 8])], [184, L([6, -7], [-6, 0], [6, 7])], [300, L([6, -7], [-6, 0], [6, 7])]]), 15, -8, s), smile(0, 11, 8, 165, 15, 7, 1.5, 158))({ q: 0.9, hits: [hit(152, 0.12)] });
/* bites the bar and pulls */
FACE.gym = () => { const b = (k) => P([[-22, k], [0, 0], [22, k]], false, [[0, 0], [-11, 0], [-8, -k * 0.4]], [[8, -k * 0.4], [11, 0], [0, 0]]); return face((s) => eye(L([0, -9], [0, 9]), -14, -9, s), (s) => eye(L([0, -9], [0, 9]), 14, -9, s), ln(kf([[0, b(0)], [146, b(0)], [162, b(6), 'io'], [182, b(6)], [194, b(-4)], [206, b(1.5)], [216, b(0)], [300, b(0)]]), { p: kf([[0, [0, 16]], [146, [0, 16]], [162, [0, 11]], [182, [0, 11]], [194, [0, 18]], [208, [0, 16]], [300, [0, 16]]]) }))({ q: 0.8, hits: [hit(186, 0.12)] }); };
/* the rings of its eyes turn like wheels */
FACE.cycling = () => { const w = (s, x, d) => g([ln(arcP(0, 0, 10, 40, 320), { r: kf([[0, 0], [54, 0], [66, 40 * d], [128, 40 * d], [142, -40 * d], [206, -40 * d], [262, 360 * d, 'soft'], [300, 360 * d]]) })], { p: [x, -6] }); return face((s) => w(s, -15, 1), (s) => w(s, 15, 1), ln(L([-10, 0], [10, 0]), { p: [0, 19], s: kf([[0, [100, 100]], [206, [100, 100]], [222, [55, 100]], [262, [120, 100]], [280, [100, 100]], [300, [100, 100]]]) }))({ q: 0.9 }); };
/* brows down, ready to go */
FACE.running = () => { const b = (m, x) => (s) => eye(kf([[0, L([-7 * m, -8], [7 * m, -2], [7 * m, 11])], [150, L([-7 * m, -8], [7 * m, -2], [7 * m, 11])], [162, L([-7 * m, -11], [7 * m, 0], [7 * m, 10])], [192, L([-7 * m, -11], [7 * m, 0], [7 * m, 10])], [206, L([-7 * m, -8], [7 * m, -2], [7 * m, 11])], [300, L([-7 * m, -8], [7 * m, -2], [7 * m, 11])]]), x, -7, s); return face(b(1, -16), b(-1, 16), ln(L([-9, 0], [9, 0]), { p: [0, 19], s: kf([[0, [100, 100]], [150, [100, 100]], [162, [140, 100]], [192, [140, 100]], [206, [100, 100]], [300, [100, 100]]]) }))({ hits: [hit(156, 0.07)] }); };
/* goggles on, water at the chin */
FACE.swim = () => face((s) => eye(O(11), -13, -7, s), (s) => eye(O(11), 13, -7, s), ln(waves(23, 21, 3.4, 300, 3)))({ q: 0.8 });

/* ---------- feelings, the same for everyone ---------- */
const MOOD = {
  /* laughs: two quick bounces, eyes closed with joy */
  happy: () => { const op = 132, up = (k) => arcP(0, 4, 8 + k * 0.6, 190, 350, 8 + k * 2), M = (k) => arcP(0, 0, 11 + k, 160, 20, 9 + k * 3), T = [[0, 0], [14, 1], [28, 0.1], [42, 1], [58, 0], [op, 0]]; return { op, body: weight(op, [hit(4, 0.09).slice(0, 4), hit(32, 0.08)]), tilt: kf([[0, 0], [16, -5], [34, 5], [52, -3], [70, 0], [100, 2], [op, 0]]), art: g([ln(kf(T.map(([t, k]) => [t, up(k)])), { p: [-14, -8] }), ln(kf(T.map(([t, k]) => [t, up(k)])), { p: [14, -8] }), ln(kf(T.map(([t, k]) => [t, M(k)])), { p: [0, 8] })], { p: kf([[0, [0, 0]], [14, [0, -3]], [28, [0, 1]], [42, [0, -3]], [60, [0, 0]], [op, [0, 0]]]) }) }; },
  /* leans in and nods */
  listening: () => { const op = 300, bl = [92, 196, 262]; return { op, body: weight(op, [hit(130, 0.05)]), tilt: kf([[0, 0], [34, 7, 'soft'], [112, 7], [140, -6, 'soft'], [212, -6], [op, 0]]), art: g([eye(O(12), -14, -5, bl), eye(O(12), 14, -5, bl), ln(L([-4.5, 0], [4.5, 0]), { p: [0, 23], s: kf([[0, [100, 100]], [50, [170, 100]], [100, [100, 100]], [150, [170, 100]], [op, [100, 100]]]) })], { p: kf([[0, [0, 0]], [34, [4, 1], 'soft'], [54, [4, 5]], [68, [4, 0]], [82, [4, 4]], [98, [4, 1]], [140, [-4, 0], 'soft'], [212, [-4, 1]], [op, [0, 0]]]) }) }; },
  /* eyes sweep while it works something out */
  thinking: () => { const op = 150; return { op, body: weight(op, [], 2.2), tilt: kf([[0, -5], [70, 6], [op, -5]]), art: g([ln(L([-7, 0], [7, 0]), { p: kf([[0, [-15, 0]], [38, [-9, -7]], [75, [-6, 0]], [112, [-10, 5]], [op, [-15, 0]]]) }), ln(L([-7, 0], [7, 0]), { p: kf([[0, [6, 0]], [38, [10, 5]], [75, [15, 0]], [112, [9, -7]], [op, [6, 0]]]) })]) }; },
  confused: () => { const op = 150, x = (d) => ln(L([-12, -12 * d], [12, 12 * d])); return { op, body: weight(op, [hit(4, 0.08)]), tilt: kf([[0, 0], [12, -9, 'out'], [24, 8], [36, -6], [48, 4], [62, 0], [110, 5], [op, 0]]), art: g([x(1), x(-1)], { r: kf([[0, 0], [12, -12, 'out'], [24, 11], [36, -7], [50, 0], [110, 8], [op, 0]]), s: kf([[0, [100, 100]], [14, [116, 116]], [40, [100, 100]], [op, [100, 100]]]) }) }; },
  /* slow, heavy breaths */
  sleep: () => { const op = 210; return { op, o: 50, body: kf([[0, [101.5, 98]], [95, [97.5, 104]], [op, [101.5, 98]]]), tilt: kf([[0, 3], [95, 1], [op, 3]]), art: g([ln(kf([[0, P([[-7, 0], [0, 2.4], [7, 0]], false, [[0, 0], [-3.6, 0], [-2.4, 1.5]], [[2.4, 1.5], [3.6, 0], [0, 0]])], [95, P([[-7, 0], [0, 1], [7, 0]], false, [[0, 0], [-3.6, 0], [-2.4, 0.6]], [[2.4, 0.6], [3.6, 0], [0, 0]])], [op, P([[-7, 0], [0, 2.4], [7, 0]], false, [[0, 0], [-3.6, 0], [-2.4, 1.5]], [[2.4, 1.5], [3.6, 0], [0, 0]])]]), { p: [-14, 1] }), ln(P([[-7, 0], [0, 2], [7, 0]], false, [[0, 0], [-3.6, 0], [-2.4, 1.2]], [[2.4, 1.2], [3.6, 0], [0, 0]]), { p: [14, 1] })], { p: kf([[0, [0, 3]], [95, [0, -2]], [op, [0, 3]]]) }) }; },
};
export const KINDS = Object.keys(SIGN);

const tidy = (x) => (typeof x === 'number' ? Math.round(x * 1000) / 1000 : Array.isArray(x) ? x.map(tidy) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, tidy(v)])) : x);
const cache = {};
/** `what`: 'sign', 'play' (the sign's big move), 'face', or a feeling. Built once, then reused. */
export function motion(sport, what, light, dark, lit) {
  const id = `${sport}|${what}|${dark}|${lit}`; if (cache[id]) return cache[id];
  INK = dark ? [14 / 255, 14 / 255, 17 / 255, 1] : [242 / 255, 242 / 255, 244 / 255, 1];
  MIRROR = ['tennis', 'basketball', 'running', 'swim'].includes(sport) ? -1 : 1;
  const m = what === 'sign' ? SIGN[sport](false) : what === 'play' ? SIGN[sport](true) : what === 'face' ? FACE[sport]() : MOOD[what]();
  if (what === 'sign' || what === 'play') m.art = g([m.art], { s: [110, 110] });
  return (cache[id] = tidy(whole({ ...m, light, dark, lit })));
}
