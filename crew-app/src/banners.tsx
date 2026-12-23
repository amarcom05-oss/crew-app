/**
 * The sport page's top card: each sport's own court in its own colours, with something moving on it
 * (ball rallying, runner lapping, cyclist rolling, bar going up and down). Same drawing as the design's
 * "Sport banners" page. Text sits top-start; the picture never covers it.
 */
import { ReactNode, useEffect, useId, useRef } from 'react';
import { Animated, Easing, Text, View } from 'react-native';
import Svg, { Circle, Defs, Ellipse, G, Line, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import type { SportId } from './data';

type Spec = { top: string; bottom: string; surf: string; glow: string; line: string; ball: string };
const S: Record<string, Spec> = {
  padel: { top: '#163A2B', bottom: '#0E2A1F', surf: '#1F5A3E', glow: '#9BE15D', line: 'rgba(255,255,255,0.62)', ball: '#E9FF7A' },
  football: { top: '#0F3B22', bottom: '#082414', surf: '#1B7F48', glow: '#8FE3B4', line: 'rgba(255,255,255,0.7)', ball: '#FFFFFF' },
  basketball: { top: '#3A1C0C', bottom: '#1C0D05', surf: '#C77B3C', glow: '#FFB27A', line: 'rgba(255,255,255,0.7)', ball: '#FF8A3D' },
  tennis: { top: '#12284A', bottom: '#0A1730', surf: '#2D5A99', glow: '#7DDDEA', line: 'rgba(255,255,255,0.75)', ball: '#E9FF7A' },
  running: { top: '#3A1712', bottom: '#1C0907', surf: '#B5563E', glow: '#FF8E7F', line: 'rgba(255,255,255,0.55)', ball: '#FFFFFF' },
  cycling: { top: '#1E1640', bottom: '#0E0A22', surf: '#3A3A44', glow: '#B89CFF', line: 'rgba(255,255,255,0.5)', ball: '#FF6B6B' },
  gym: { top: '#22182F', bottom: '#110B18', surf: '#2A2232', glow: '#FF9CC9', line: 'rgba(255,255,255,0.35)', ball: '#FFFFFF' },
};
// sports without their own court borrow the closest one
const ALIAS: Partial<Record<SportId, string>> = { volleyball: 'football', hiking: 'running', pingpong: 'tennis', stretch: 'gym' };

/* perspective court: far baseline y=70 (x 104..254), near baseline y=214 (x 22..336), drawn in a 358×236 box */
const X = (t: number, side: number) => (side < 0 ? 104 - 82 * t : 254 + 82 * t);
const Y = (t: number) => 70 + 144 * t;
const hl = (t: number, c: string, w = 1.4, k?: string) => <Line key={k ?? `h${t}`} x1={X(t, -1)} y1={Y(t)} x2={X(t, 1)} y2={Y(t)} stroke={c} strokeWidth={w} />;
const trap = (fill: string, line: string) => <Path d={`M${X(0, -1)} ${Y(0)} L${X(0, 1)} ${Y(0)} L${X(1, 1)} ${Y(1)} L${X(1, -1)} ${Y(1)} Z`} fill={fill} stroke={line} strokeWidth={1.6} />;
const box = (t0: number, t1: number, f: number, c: string, k: string) => {
  const a0 = X(t0, -1), b0 = X(t0, 1), a1 = X(t1, -1), b1 = X(t1, 1);
  const m0 = (a0 + b0) / 2, m1 = (a1 + b1) / 2, h0 = ((b0 - a0) * f) / 2, h1 = ((b1 - a1) * f) / 2;
  return <Path key={k} d={`M${m0 - h0} ${Y(t0)} L${m1 - h1} ${Y(t1)} L${m1 + h1} ${Y(t1)} L${m0 + h0} ${Y(t0)}`} fill="none" stroke={c} strokeWidth={1.3} />;
};
const ell = (t: number, f: number, ry: number, c: string, k: string) => <Ellipse key={k} cx={179} cy={Y(t)} rx={((X(t, 1) - X(t, -1)) * f) / 2} ry={ry} fill="none" stroke={c} strokeWidth={1.4} />;
const net = (n = 0.44) => (
  <G key="net">
    <Path d={`M${X(n, -1) - 6} ${Y(n)} L${X(n, -1) - 6} ${Y(n) - 9} L${X(n, 1) + 6} ${Y(n) - 9} L${X(n, 1) + 6} ${Y(n)}`} fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.35)" strokeWidth={0.8} />
    <Line x1={X(n, -1) - 6} y1={Y(n)} x2={X(n, 1) + 6} y2={Y(n)} stroke="#FFFFFF" strokeWidth={2.2} opacity={0.9} />
  </G>
);

/* where the moving thing is at p (0..1), in the 358×236 box; 'inner' coords get the court's translate(18 36) scale(.9) */
type Move = { pts: (p: number) => [number, number]; loop?: boolean; dur: number; shrink?: number; inner?: boolean };
const quad = (x0: number, y0: number, cx: number, cy: number, x1: number, y1: number) => (p: number): [number, number] => [
  (1 - p) * (1 - p) * x0 + 2 * (1 - p) * p * cx + p * p * x1, (1 - p) * (1 - p) * y0 + 2 * (1 - p) * p * cy + p * p * y1];
const lap = (rx: number, ry: number) => (p: number): [number, number] => [179 + rx * Math.sin(p * Math.PI * 2), 140 - ry * Math.cos(p * Math.PI * 2)];

function court(id: string, s: Spec, gid: string): { draw: ReactNode; move: Move; inner: boolean } {
  const L = s.line, fill = `url(#crt${gid})`;
  switch (id) {
    case 'tennis':
      return { inner: true, move: { pts: quad(150, 192, 186, 30, 214, 92), dur: 1100, shrink: 0.62 }, draw: <>{trap(fill, L)}{box(0, 1, 0.78, L, 'al')}{hl(0.2, L, 1.1)}{hl(0.7, L, 1.1)}<Line x1={179} y1={Y(0.2)} x2={179} y2={Y(0.7)} stroke={L} strokeWidth={1.1} />{net()}</> };
    case 'football':
      return { inner: true, move: { pts: quad(110, 196, 170, 120, 244, 132), dur: 1500, shrink: 0.75 }, draw: <>{trap(fill, L)}{[0, 2, 4, 6].map((i) => <Path key={i} d={`M${X(i / 8, -1)} ${Y(i / 8)} L${X(i / 8, 1)} ${Y(i / 8)} L${X((i + 1) / 8, 1)} ${Y((i + 1) / 8)} L${X((i + 1) / 8, -1)} ${Y((i + 1) / 8)} Z`} fill="rgba(255,255,255,0.05)" />)}{hl(0.5, L, 1.3)}{ell(0.5, 0.26, 16, L, 'cc')}{box(0, 0.17, 0.5, L, 'b1')}{box(1, 0.83, 0.55, L, 'b2')}{box(0, 0.06, 0.24, L, 'b3')}{box(1, 0.94, 0.26, L, 'b4')}</> };
    case 'basketball':
      return { inner: true, move: { pts: quad(200, 182, 196, 60, 179, 80), dur: 1200, shrink: 0.7 }, draw: <>{trap(fill, L)}{Array.from({ length: 9 }, (_, i) => hl((i + 1) / 10, 'rgba(0,0,0,0.12)', 1, `p${i}`))}{hl(0.5, L, 1.3, 'mid')}{ell(0.5, 0.2, 13, L, 'cc')}{box(0, 0.26, 0.3, L, 'k1')}{box(1, 0.72, 0.34, L, 'k2')}<Path d={`M${X(0, -1) + 36} ${Y(0)} Q 179 ${Y(0.42)} ${X(0, 1) - 36} ${Y(0)}`} fill="none" stroke={L} strokeWidth={1.2} /><Path d={`M${X(1, -1) + 40} ${Y(1)} Q 179 ${Y(0.56)} ${X(1, 1) - 40} ${Y(1)}`} fill="none" stroke={L} strokeWidth={1.2} /></> };
    case 'running':
      return { inner: true, move: { pts: lap(142, 64), dur: 5000, loop: true }, draw: <><Ellipse cx={179} cy={140} rx={158} ry={72} fill={fill} />{[0, 1, 2, 3, 4].map((i) => <Ellipse key={i} cx={179} cy={140} rx={150 - i * 16} ry={66 - i * 9} fill="none" stroke={L} strokeWidth={1.1} />)}<Ellipse cx={179} cy={140} rx={86} ry={26} fill="#1C0907" opacity={0.55} /><Line x1={179} y1={68} x2={179} y2={104} stroke="#FFFFFF" strokeWidth={2.4} /></> };
    case 'cycling':
      return { inner: false, move: { pts: (p) => [190 + 42 * p, 112 + 98 * p], dur: 1600, shrink: 1 }, draw: <><Path d="M0 100 Q 90 84 179 96 T 358 92 L358 0 L0 0 Z" fill="rgba(0,0,0,0.18)" /><Path d="M158 96 L200 96 L330 236 L28 236 Z" fill={fill} /><Path d="M158 96 L28 236 M200 96 L330 236" stroke={L} strokeWidth={1.6} /><Line x1={179} y1={236} x2={179} y2={96} stroke="#FFFFFF" strokeWidth={2.4} strokeDasharray="14 16" opacity={0.8} /></> };
    case 'gym':
      return { inner: true, move: { pts: (p) => [179, 168 - 72 * p], dur: 1200, shrink: 1 }, draw: <><Rect x={20} y={96} width={318} height={104} rx={8} fill={fill} />{[96, 179, 262].map((cx) => <Rect key={cx} x={cx - 35} y={104} width={70} height={86} rx={6} fill="rgba(255,255,255,0.05)" stroke={L} strokeWidth={1.2} />)}</> };
    default: // padel
      return { inner: true, move: { pts: quad(128, 186, 176, 34, 228, 96), dur: 1300, shrink: 0.62 }, draw: <><Path d={`M${X(0, -1)} ${Y(0)} L${X(0, -1)} ${Y(0) - 26} L${X(0, 1)} ${Y(0) - 26} L${X(0, 1)} ${Y(0)}`} fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.25)" strokeWidth={0.8} />{trap(fill, L)}{hl(0.17, L, 1.1)}{hl(0.74, L, 1.1)}<Line x1={179} y1={Y(0.17)} x2={179} y2={Y(0.74)} stroke={L} strokeWidth={1.1} />{net()}</> };
  }
}

export function SportBanner({ sport, title, sub, width, rtl }: { sport: SportId; title: string; sub: string; width: number; rtl?: boolean }) {
  const id = S[sport] ? sport : ALIAS[sport] ?? 'padel';
  const s = S[id];
  const gid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const { draw, move, inner } = court(id, s, gid);
  const H = 236;
  const k = width / 358;
  const t = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const ease = Easing.bezier(0.45, 0, 0.55, 1);
    const a = move.loop
      ? Animated.loop(Animated.timing(t, { toValue: 1, duration: move.dur, easing: Easing.linear, useNativeDriver: true }))
      : Animated.loop(Animated.sequence([
          Animated.timing(t, { toValue: 1, duration: move.dur, easing: ease, useNativeDriver: true }),
          Animated.timing(t, { toValue: 0, duration: move.dur, easing: ease, useNativeDriver: true }),
        ]));
    t.setValue(0);
    a.start();
    return () => a.stop();
  }, [id]);
  const n = 16;
  const steps = Array.from({ length: n + 1 }, (_, i) => i / n);
  const map = (p: [number, number]) => (inner ? [18 + p[0] * 0.9, 36 + p[1] * 0.9] : p);
  const pts = steps.map((p) => map(move.pts(p)));
  const bx = t.interpolate({ inputRange: steps, outputRange: pts.map((p) => p[0] * k) });
  const by = t.interpolate({ inputRange: steps, outputRange: pts.map((p) => p[1] * k) });
  const sc = t.interpolate({ inputRange: [0, 1], outputRange: [1, move.shrink ?? 1] });
  const isGym = id === 'gym';
  return (
    <View style={{ width, height: H * k, borderRadius: 30, overflow: 'hidden', backgroundColor: s.bottom }}>
      <Svg width={width} height={H * k} viewBox="0 0 358 236" style={{ position: 'absolute' }}>
        <Defs>
          <LinearGradient id={`bg${gid}`} x1="0" y1="0" x2="0" y2="1"><Stop offset="0" stopColor={s.top} /><Stop offset="1" stopColor={s.bottom} /></LinearGradient>
          <RadialGradient id={`gl${gid}`} cx="78%" cy="10%" rx="80%" ry="70%"><Stop offset="0" stopColor={s.glow} stopOpacity={0.25} /><Stop offset="0.7" stopColor={s.glow} stopOpacity={0} /></RadialGradient>
          <LinearGradient id={`crt${gid}`} x1="0" y1="0" x2="0" y2="1"><Stop offset="0" stopColor={s.top} /><Stop offset="1" stopColor={s.surf} /></LinearGradient>
        </Defs>
        <Rect x={0} y={0} width={358} height={236} fill={`url(#bg${gid})`} />
        <Rect x={0} y={0} width={358} height={236} fill={`url(#gl${gid})`} />
        {inner ? <G transform="translate(18 36) scale(0.9)">{draw}</G> : draw}
      </Svg>
      {/* the moving thing: a ball, a runner's light, a bike light, or the bar */}
      <Animated.View pointerEvents="none" style={{ position: 'absolute', left: (isGym ? -45 : -16) * k, top: -16 * k, width: (isGym ? 90 : 32) * k, height: 32 * k, transform: [{ translateX: bx }, { translateY: by }, { scale: sc }] }}>
        <Svg width={(isGym ? 90 : 32) * k} height={32 * k} viewBox={isGym ? '-45 -16 90 32' : '-16 -16 32 32'}>
          <Defs><RadialGradient id={`bl${gid}`} cx="50%" cy="50%" rx="50%" ry="50%"><Stop offset="0" stopColor={s.ball} stopOpacity={0.55} /><Stop offset="1" stopColor={s.ball} stopOpacity={0} /></RadialGradient></Defs>
          {isGym ? (
            <G><Line x1={-39} y1={0} x2={39} y2={0} stroke="#FFFFFF" strokeWidth={3} /><Rect x={-45} y={-15} width={8} height={30} rx={2} fill="#FF9CC9" /><Rect x={37} y={-15} width={8} height={30} rx={2} fill="#FF9CC9" /></G>
          ) : (
            <G><Circle r={16} fill={`url(#bl${gid})`} /><Circle r={id === 'running' || id === 'cycling' ? 4.5 : 6.5} fill={s.ball} /></G>
          )}
        </Svg>
      </Animated.View>
      <View style={{ position: 'absolute', top: 18, [rtl ? 'right' : 'left']: 20, gap: 2 }}>
        <Text style={{ color: '#FFFFFF', fontSize: 34, lineHeight: rtl ? 50 : 38, fontFamily: rtl ? 'IBMPlexSansArabic_600SemiBold' : 'InterTight_600SemiBold', letterSpacing: rtl ? 0 : -1, textAlign: rtl ? 'right' : 'left' }} numberOfLines={1}>{title}</Text>
        <Text style={{ color: 'rgba(255,255,255,0.72)', fontSize: 13, lineHeight: rtl ? 21 : 18, fontFamily: rtl ? 'IBMPlexSansArabic_400Regular' : 'InterTight_400Regular', textAlign: rtl ? 'right' : 'left' }}>{sub}</Text>
      </View>
    </View>
  );
}

/** Just the court picture, no text: used behind the live card on Home. */
export function CourtArt({ sport = 'padel', width }: { sport?: SportId; width: number }) {
  return <SportBanner sport={sport} title="" sub="" width={width} />;
}
