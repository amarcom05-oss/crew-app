/* The living characters' shapes and moves, as drawn in the approved design. Every shape is N points,
 * so any shape can turn into any other. Pure maths, no DOM and no React. */
/* ---------- geometry: every shape is N points, so any shape can become any other ---------- */
const N = 16, M = 8, TAU = Math.PI * 2, D = Math.PI / 180;
const arc = (cx, cy, rx, a0, a1, ry = rx) => Array.from({ length: N }, (_, i) => {
  const a = (a0 + (a1 - a0) * i / (N - 1)) * D;
  return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
});
const poly = (...p) => {
  const len = [0];
  for (let i = 1; i < p.length; i++) len.push(len[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  const all = len[len.length - 1] || 1;
  return Array.from({ length: N }, (_, k) => {
    const d = all * k / (N - 1);
    let i = 1; while (i < p.length - 1 && len[i] < d) i++;
    const t = (d - len[i - 1]) / ((len[i] - len[i - 1]) || 1);
    return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t];
  });
};
const wave = (w, y, amp, ph) => Array.from({ length: N }, (_, i) => {
  const u = i / (N - 1);
  return [-w + 2 * w * u, y + amp * Math.sin(u * TAU * 1.5 + ph)];
});
const dot = (x, y) => arc(x, y, .01, 0, 360);

/* ---------- faces: [left eye, right eye, mouth or null, extra] ---------- */
const REST = {
  // two lines watching a closed ring: the ball
  basketball: () => [poly([-15, -16], [-15, -7]), poly([15, -16], [15, -7]), arc(0, 13, 9.5, -90, 270)],
  // two closed rings side by side are goggles, the line under them is the water
  swim: c => [arc(-13, -7, 11, 0, 360), arc(13, -7, 11, 180, 540), wave(24, 21, c.wave, c.t * 5)],
  // a sideways grin with the ball by its cheek
  add: () => [poly([-14, -14], [-14, -4]), poly([14, -14], [14, -4]), arc(0, 7, 11, 160, 20, 9)],
  padel: () => [poly([-20, -13], [-8, -11]), poly([8, -11], [20, -13]), arc(-2, 6, 12, 130, 15, 10), dot(20, 12)],
  // two goalpost corners, and an open mouth for the shout
  football: () => [poly([-8, -17], [-21, -17], [-21, -4]), poly([8, -17], [21, -17], [21, -4]), arc(0, 13, 8, -90, 270)],
  // eyes shut at the moment of the hit
  tennis: () => [poly([-21, -15], [-9, -8], [-21, -1]), poly([21, -15], [9, -8], [21, -1]), arc(0, 11, 8, 165, 15, 7)],
  // plates for eyes, the bar held between the teeth
  gym: () => [poly([-14, -18], [-14, 0]), poly([14, -18], [14, 0]), poly([-22, 16], [22, 16])],
  // two open rings facing the road
  cycling: () => [arc(-15, -6, 10, 40, 320), arc(15, -6, 10, 40, 320), poly([-10, 19], [10, 19])],
  // the corner of the r, twice: brow and eye in one stroke
  running: () => [poly([-23, -15], [-9, -9], [-9, 4]), poly([23, -15], [9, -9], [9, 4]), poly([-9, 19], [9, 19])]
};
const FACE = {
  rest: c => REST[c.sport](c),
  listening: c => [arc(-14, -5, 12.5, 0, 360), arc(14, -5, 12.5, 180, 540), c.sport === 'swim' ? wave(24, 23, c.wave, c.t * 5) : poly([-4, 23], [4, 23])],
  thinking: c => { const x = Math.sin(c.t * 4.2) * 9; return [poly([x - 17, 0], [x, 0]), poly([x, 0], [x + 17, 0]), null]; },
  happy: () => [arc(-14, -4, 8, 190, 350), arc(14, -4, 8, 190, 350), arc(0, 8, 11, 160, 20, 9)],
  confused: () => [poly([-14, -13], [14, 13]), poly([14, -13], [-14, 13]), null],
  sleep: () => [poly([-21, 2], [-8, 2]), poly([8, 2], [21, 2]), null]
};

/* ---------- each sport's own move. p runs 0 to 1. Returns a face and may push the body ---------- */
const MOVE = {
  basketball: { time: 1.25, run(p, c) {
    // three dribbles, each lower. The ring hits the bottom, the body takes the hit
    const beats = 3, q = p * beats, k = Math.floor(q), f = q - k, h = [1, .75, .5][k] || .4;
    const y = 25 - Math.abs(Math.sin(f * Math.PI)) * 33 * h;
    if (k !== c.beat) { c.beat = k; c.push(.17 * h, 0); c.glow(1); }
    c.tight = p > .08; // the ball stays round while it moves
    const e = y * .28;
    return [poly([-16, -17 + e], [-16, -5 + e]), poly([16, -17 + e], [16, -5 + e]), arc(0, y, 9.5, -90, 270, y > 21 ? 7 : 9.5)];
  } },
  swim: { time: 1.7, run(p, c) {
    // the whole face turns into three lanes of moving water, then comes up for air
    if (p > .82) return REST.swim(c);
    c.tight = p > .25; const up = Math.min(1, p / .2), ph = p * 22;
    c.lean = Math.sin(p * TAU) * 6;
    if (p > .1 && c.beat !== 1) { c.beat = 1; c.glow(1.2); }
    return [wave(25, -17, 4.5 * up, -ph), wave(25, 1, 4.5 * up, -ph + .7), wave(25, 19, 4.5 * up, -ph + 1.4)];
  } },
  running: { time: 1.35, run(p, c) {
    // the face turns into the arrow hidden in the r, and goes
    c.lean = p < .2 ? 12 : p < .8 ? -17 : 0;
    if (p > .2 && c.beat !== 1) { c.beat = 1; c.push(.08, 0); c.glow(1.2); }
    if (p < .2) return [poly([-20, -10], [-9, -7], [-9, 3]), poly([20, -10], [9, -7], [9, 3]), poly([-6, 17], [6, 17])];
    if (p > .85) return REST.running();
    const s = Math.sin(p * 46) * 2;
    return [poly([-10, -18], [6, -18], [14, -17], [18, -10], [18, 10]), poly([15, -14], [-11, 13]), poly([-30 + s, 21], [-6 + s, 21])];
  } }
};

/* ---------- sport signs: up to 8 strokes. p is null at rest, or 0 to 1 while it plays ---------- */
const mix = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t));
const ease = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
const turn = (pts, deg, ox = 0, oy = 0) => { const c = Math.cos(deg * D), s = Math.sin(deg * D); return pts.map(([x, y]) => [ox + (x - ox) * c - (y - oy) * s, oy + (x - ox) * s + (y - oy) * c]); };
const HEAD = 3; // small enough for the thick line to fill it: a solid dot
const once = (c, n, go) => { if (c.beat < n) { c.beat = n; go(); } };

const SIGN = {
  // plus: two lines. It breathes, and when it plays it winds back and spins
  add: { time: .95, run(p, c) {
    const a = p === null ? 0 : p < .25 ? mix(0, -24, ease(p / .25)) : mix(-24, 180, ease((p - .25) / .6));
    const h = 16 + (p === null ? Math.sin(c.it * 2) * 1.1 : 0);
    if (p !== null && p > .6) once(c, 1, () => { c.push(.1); c.glow(1.5); });
    return [turn(poly([-h, 0], [h, 0]), a), turn(poly([0, -h], [0, h]), a)];
  } },
  // racket: a closed ring, a line, three holes. It swings and sends the ball off
  padel: { time: 1.3, run(p, c) {
    let a = 38 + Math.sin(c.it * 1.7) * 9, ball = null;
    if (p !== null) {
      a = p < .3 ? mix(38, 78, ease(p / .3)) : p < .5 ? mix(78, -28, ease((p - .3) / .2)) : mix(-28, 38, ease((p - .55) / .4));
      if (p > .1 && p < .42) ball = dot(mix(-30, -4, (p - .1) / .32), mix(-30, -18, (p - .1) / .32));
      else if (p >= .42 && p < .66) { ball = dot(mix(-4, 34, (p - .42) / .24), mix(-18, -34, (p - .42) / .24)); once(c, 1, () => { c.push(.09); c.glow(1.4); }); }
    }
    return [arc(0, -10, 16, -90, 270, 18), poly([0, 9], [0, 27]), dot(-5.6, -14), dot(5.6, -14), dot(0, -4)].map(q => turn(q, a, 0, 8)).concat([ball]);
  } },
  // the ball: ring, pentagon, five patches at the edge. Tap and it goes in the top corner
  football: { time: 1.7, run(p, c) {
    if (p !== null && p > .06 && p < .84) {
      const g = ease((p - .3) / .2), hit = p > .5 ? Math.sin((p - .5) * 60) * 2 * Math.max(0, 1 - (p - .5) * 5) : 0;
      if (p > .5) once(c, 1, () => { c.push(.08); c.glow(1.5); });
      return [arc(mix(0, 13, g), mix(18, -4, g), mix(8.5, 6, g), -90, 270), poly([-28, 24], [-28, -20 + hit], [28 + hit, -20 + hit], [28, 24])];
    }
    const v = k => [Math.sin(k * 72 * D), -Math.cos(k * 72 * D)];
    const roll = 10 + Math.sin(c.it * .9) * 46, edge = k => turn(poly([-4.5, -20.5], [4.5, -20.5]), k * 72 + roll);
    return [arc(0, 0, 26, -90, 270), turn(poly(...[0, 1, 2, 3, 4, 5].map(k => v(k).map(n => n * 6.6))), roll), edge(0), edge(1), edge(2), edge(3), edge(4), dot(0, 0)];
  } },
  // hoop: a closed ring above a line and a net. Tap and it drops through
  basketball: { time: 1.5, run(p, c) {
    let y = -20, on = true, w = 0;
    if (p === null) { const h = Math.abs(Math.sin(c.it * 2.1)); y = -16 - h * 9; w = Math.sin(c.it * 2.1) * 1.4; }
    else {
      y = p < .22 ? mix(-20, -26, ease(p / .22)) : p < .74 ? mix(-26, 26, ((p - .22) / .28) ** 1.7) : -20;
      on = p < .5 || p > .74;
      if (p > .42) w = Math.sin((p - .42) * 34) * 4 * Math.max(0, 1 - (p - .42) * 2.4);
      if (p > .46) once(c, 1, () => { c.push(.14); c.glow(1.5); });
    }
    const x = p === null || p > .74 ? 14 : mix(14, 0, (p - .1) / .25);
    return [on ? arc(x, y, 8.5, -90, 270) : null, poly([-25, -3], [25, -3]), poly([-17, 5], [-11 + w, 25]), poly([17, 5], [11 + w, 25]), poly([-11 + w, 25], [0, 25 + w * .4], [11 + w, 25])];
  } },
  // the ball and its two seams. Tap for a rally
  tennis: { time: 1.8, run(p, c) {
    if (p !== null && p > .05 && p < .82) {
      const q = (p - .05) / .77 * 4, k = Math.floor(q), u = q - k, x = (k % 2 ? 1 - u * 2 : u * 2 - 1) * 21;
      once(c, k, () => { c.push(.05); c.glow(1.2); });
      return [arc(x, 4 - Math.sin(u * Math.PI) * 20, 7.5, -90, 270), null, null, poly([0, 8], [0, 26]), poly([-27, 26], [27, 26])];
    }
    const a = -28 + Math.sin(c.it * 1.05) * 40;
    return [arc(0, 0, 25, -90, 270), turn(arc(-31, 0, 18, -48, 48), a), turn(arc(31, 0, 18, 132, 228), a)];
  } },
  // a runner made of six lines, legs worked out from hip and knee
  running: { time: 1.7, run(p, c) {
    const ph = 1.35 + c.it * 3.2 + (p === null ? 0 : ease(p) * TAU * 4), up = -Math.abs(Math.cos(ph)) * 2;
    if (p !== null) c.lean = -8 * Math.sin(p * Math.PI);
    const at = (o, l, a) => [o[0] + l * Math.sin(a * D), o[1] + l * Math.cos(a * D)];
    const hip = [-2, 5 + up], neck = [4, -11 + up];
    const leg = f => { const th = 12 + 50 * Math.sin(f), b = 52 + 14 * Math.sin(f) + 34 * Math.cos(f), k = at(hip, 13, th); return [hip, k, at(k, 13, th - b)]; };
    const arm = f => { const u = -6 + 52 * Math.sin(f), e = at(neck, 10, u); return [neck, e, at(e, 9, u + 88)]; };
    return [arc(9, -24 + up, HEAD, 0, 360), poly(neck, hip), poly(...leg(ph)), poly(...leg(ph + Math.PI)), poly(...arm(ph + Math.PI)), poly(...arm(ph))];
  } },
  // dumbbell: a bar and four plates. Two lifts, and the bar bends
  gym: { time: 1.7, run(p, c) {
    let y = 0, b = 0;
    if (p === null) { y = -3.2 * Math.sin(c.it * 1.8); b = Math.cos(c.it * 1.8) * 2.2; }
    else {
      const q = p * 2, u = q % 1, lift = Math.sin(u * Math.PI);
      y = 9 * Math.sin(p * Math.PI) - 19 * lift * lift; b = Math.sin(u * TAU) * 5;
      if (u > .88) once(c, Math.floor(q) + 1, () => { c.push(.15); c.glow(1.5); });
    }
    const v = (x, h, d) => poly([x, y - h + d], [x, y + h + d]);
    return [v(-16, 17, b * .6), v(16, 17, b * .6), poly([-28, y + b], [-14, y + b * .5], [0, y], [14, y + b * .5], [28, y + b]), v(-28, 9, b), v(28, 9, b)];
  } },
  // swimmer: head, one bent arm, two lines of water. The arm goes round
  swim: { time: 1.9, run(p, c) {
    const t = p === null ? 0 : p, a = ease(t) * 720, ph = t * 24 + c.it * 2.6, dip = p === null ? Math.sin(c.it * 1.6) * 1.6 : Math.sin(t * TAU * 2) * 1.5;
    if (p !== null) once(c, Math.floor(t * 2), () => c.glow(1.3));
    const sh = [-2, -5 + dip], R = q => turn([q], a + (p === null ? Math.sin(c.it * 1.6) * 9 : 0), sh[0], sh[1])[0];
    return [arc(17, -7 + dip, HEAD + .3, 0, 360), poly([-23, 5 + dip], sh), wave(27, 14, 2.8, -ph), wave(27, 26, 2.8, -ph + .8), a % 360 > 105 && a % 360 < 255 ? null : poly(sh, R([-10, -19 + dip]), R([5, -23 + dip]))];
  } },
  // bicycle: the wheels are the open ring from the c, so you can see them turn
  cycling: { time: 1.8, run(p, c) {
    const s = c.it * 95 + (p === null ? 0 : ease(p) * 1080), g = 26;
    if (p !== null) { c.lean = -7 * Math.sin(p * Math.PI); once(c, 0, () => c.glow(1.2)); }
    return [arc(-18, 11, 11.5, -40 + g + s, 320 - g + s), arc(18, 11, 11.5, -40 + g + s, 320 - g + s), poly([-18, 11], [-7, -8], [10, -8], [18, 11]), poly([10, -8], [7, -21], [16, -21]), poly([-14, -18], [-4, -18])];
  } }
};
for (const k in SIGN) if (!MOVE[k]) MOVE[k] = { ...SIGN[k], sign: true };

/* ---------- drawing helpers ---------- */
const f = n => Math.round(n * 100) / 100;
const stroke = p => { // smooth line through midpoints
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 1; i < p.length - 1; i++) d += `Q${f(p[i][0])} ${f(p[i][1])} ${f((p[i][0] + p[i + 1][0]) / 2)} ${f((p[i][1] + p[i + 1][1]) / 2)}`;
  const e = p[p.length - 1]; return d + `L${f(e[0])} ${f(e[1])}`;
};


export { N, M, SIGN, FACE, MOVE, REST, stroke, dot };
