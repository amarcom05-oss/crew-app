// A different "arena" per sport on the session card: a court, a table, a pitch, a route, lanes or a breath circle.
import { useEffect, useRef } from 'react';
import { Animated, Easing, View } from 'react-native';
import Svg, { Circle, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import { C } from '@/theme/tokens';
import { SPORTS } from '@/theme/sports';
import type { Person, Session } from '@/data/types';
import { T } from './ui';
import { useT } from '@/i18n';

const W = 300;

function Chips({ items }: { items: string[] }) {
  const { t } = useT();
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {items.map((x) => (
        <View key={x} style={{ borderWidth: 1.5, borderColor: '#E2E2E6', borderRadius: 999, paddingHorizontal: 14, height: 40, justifyContent: 'center' }}>
          <T v="label" style={{ fontSize: 15, fontFamily: 'InterTight_500Medium' }}>{t(x)}</T>
        </View>
      ))}
    </View>
  );
}

function Rule({ text }: { text: string }) {
  return <T v="small" color={C.mute} style={{ marginTop: 10, textAlign: 'center' }}>{text}</T>;
}

// Player slot on a court: initials if taken, a dashed ring if open.
function Slot({ x, y, p, me }: { x: number; y: number; p?: Person | null; me?: boolean }) {
  const r = 15;
  if (!p) return <Circle cx={x} cy={y} r={r} fill="rgba(255,255,255,0.6)" stroke="#FFFFFF" strokeWidth={1.5} strokeDasharray="3 3" />;
  return (
    <>
      <Circle cx={x} cy={y} r={r} fill={me ? C.lime : p.color === '#FFFFFF' ? '#F2F2F5' : p.color} stroke="#FFFFFF" strokeWidth={2} />
      <SvgText x={x} y={y + 4} fontSize={10} fontWeight="700" fill={me ? C.ink : p.fg} textAnchor="middle">{p.initials}</SvgText>
    </>
  );
}

export function Arena({ s, members }: { s: Session; members: Person[] }) {
  const { t } = useT();
  const mode = SPORTS[s.sport].mode;
  const slot = (i: number) => members[i] ?? null;
  const isMe = (i: number) => members[i]?.id === 'me';

  if (mode === 'sets') return <Chips items={s.plan.map((p) => p.name)} />;

  if (mode === 'racket') {
    const padel = s.sport === 'padel';
    const doubles = s.spots >= 4;
    const H = 150;
    return (
      <View style={{ alignItems: 'center' }}>
        <Svg width={W} height={H} accessibilityLabel={padel ? t('Padel court') : t('Tennis court')}>
          <Rect x={2} y={2} width={W - 4} height={H - 4} rx={padel ? 18 : 6} fill={padel ? '#2E5BFF' : '#7FB33A'} stroke={padel ? '#9DB2FF' : '#FFFFFF'} strokeWidth={padel ? 4 : 2} />
          {!padel ? <><Line x1={2} y1={22} x2={W - 2} y2={22} stroke="#FFF" strokeWidth={1.5} /><Line x1={2} y1={H - 22} x2={W - 2} y2={H - 22} stroke="#FFF" strokeWidth={1.5} /></> : null}
          <Line x1={W / 2} y1={2} x2={W / 2} y2={H - 2} stroke="#FFFFFF" strokeWidth={3} />
          <Line x1={W * 0.22} y1={H / 2} x2={W * 0.78} y2={H / 2} stroke="#FFFFFF" strokeWidth={1.5} />
          <Line x1={W * 0.22} y1={22} x2={W * 0.22} y2={H - 22} stroke="#FFFFFF" strokeWidth={1.5} />
          <Line x1={W * 0.78} y1={22} x2={W * 0.78} y2={H - 22} stroke="#FFFFFF" strokeWidth={1.5} />
          {doubles ? (
            <>
              <Slot x={W * 0.12} y={H * 0.3} p={slot(0)} me={isMe(0)} /><Slot x={W * 0.12} y={H * 0.7} p={slot(1)} me={isMe(1)} />
              <Slot x={W * 0.88} y={H * 0.3} p={slot(2)} me={isMe(2)} /><Slot x={W * 0.88} y={H * 0.7} p={slot(3)} me={isMe(3)} />
            </>
          ) : (
            <><Slot x={W * 0.12} y={H / 2} p={slot(0)} me={isMe(0)} /><Slot x={W * 0.88} y={H / 2} p={slot(1)} me={isMe(1)} /></>
          )}
        </Svg>
        <Rule text={padel ? t('Doubles · best of 3 sets · golden point at deuce') : doubles ? t('Doubles · best of 3 sets · tiebreak at 6–6') : t('Singles · best of 3 sets · tiebreak at 6–6')} />
      </View>
    );
  }

  if (mode === 'table') {
    const H = 130;
    return (
      <View style={{ alignItems: 'center' }}>
        <Svg width={W} height={H} accessibilityLabel={t('Ping pong table')}>
          <Rect x={30} y={20} width={W - 60} height={H - 40} rx={6} fill="#C2185B" stroke="#FFFFFF" strokeWidth={3} />
          <Line x1={W / 2} y1={12} x2={W / 2} y2={H - 12} stroke="#0B0B0F" strokeWidth={4} />
          <Line x1={30} y1={H / 2} x2={W - 30} y2={H / 2} stroke="#FFFFFF" strokeWidth={1.5} />
          <Slot x={14} y={H / 2} p={slot(0)} me={isMe(0)} /><Slot x={W - 14} y={H / 2} p={slot(1)} me={isMe(1)} />
        </Svg>
        <Rule text={t('Best of 5 · games to 11 · win by 2')} />
      </View>
    );
  }

  if (mode === 'match') {
    const H = 170;
    const left = [[0.08, 0.5], [0.22, 0.25], [0.22, 0.75], [0.38, 0.35], [0.38, 0.65]];
    return (
      <View style={{ alignItems: 'center' }}>
        <Svg width={W} height={H} accessibilityLabel={t('Football pitch')}>
          <Rect x={2} y={2} width={W - 4} height={H - 4} rx={14} fill="#3E8E5C" stroke="#FFFFFF" strokeWidth={2} />
          <Line x1={W / 2} y1={2} x2={W / 2} y2={H - 2} stroke="#FFF" strokeWidth={1.5} />
          <Circle cx={W / 2} cy={H / 2} r={24} stroke="#FFF" strokeWidth={1.5} fill="none" />
          <Rect x={2} y={H / 2 - 30} width={30} height={60} stroke="#FFF" strokeWidth={1.5} fill="none" />
          <Rect x={W - 32} y={H / 2 - 30} width={30} height={60} stroke="#FFF" strokeWidth={1.5} fill="none" />
          {left.map(([x, y], i) => <Slot key={'a' + i} x={W * x} y={H * y} p={slot(i * 2)} me={isMe(i * 2)} />)}
          {left.map(([x, y], i) => <Slot key={'b' + i} x={W * (1 - x)} y={H * y} p={slot(i * 2 + 1)} me={isMe(i * 2 + 1)} />)}
        </Svg>
        <Rule text={t('5-a-side · two halves of 20 min · teams picked on the pitch')} />
      </View>
    );
  }

  if (mode === 'distance') {
    return (
      <View style={{ alignItems: 'center' }}>
        <Svg width={W} height={120} accessibilityLabel={t('Route')}>
          <Path d="M14 96 C 60 20, 110 120, 160 60 S 250 10, 286 70" stroke="#F2994A" strokeWidth={6} fill="none" strokeLinecap="round" />
          <Path d="M14 96 C 60 20, 110 120, 160 60 S 250 10, 286 70" stroke="#FFFFFF" strokeWidth={1.5} fill="none" strokeDasharray="2 8" strokeLinecap="round" />
          {[[14, 96, 'Start'], [92, 70, '1'], [160, 60, '2'], [228, 34, '3'], [286, 70, '4']].map(([x, y, l]) => (
            <Circle key={String(l)} cx={x as number} cy={y as number} r={l === 'Start' ? 8 : 5} fill={l === 'Start' ? C.ink : '#FFFFFF'} stroke="#C2452D" strokeWidth={2} />
          ))}
        </Svg>
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 6 }}>
          {s.plan.map((p) => (
            <View key={p.name} style={{ backgroundColor: '#FFF3E8', borderRadius: 16, paddingHorizontal: 12, paddingVertical: 8, alignItems: 'center' }}>
              <T v="label" style={{ textAlign: 'center' }}>{t(p.detail)}</T>
              <T v="tiny" color={C.mute} style={{ textAlign: 'center' }}>{t(p.name)}</T>
            </View>
          ))}
        </View>
      </View>
    );
  }

  if (mode === 'laps') {
    const H = 120;
    return (
      <View style={{ alignItems: 'center' }}>
        <Svg width={W} height={H} accessibilityLabel={t('Pool lanes')}>
          <Rect x={2} y={2} width={W - 4} height={H - 4} rx={12} fill="#3FA9E8" />
          {[1, 2, 3].map((i) => <Line key={i} x1={8} y1={(H / 4) * i} x2={W - 8} y2={(H / 4) * i} stroke="#FFFFFF" strokeWidth={2} strokeDasharray="6 4" />)}
          {[0, 1, 2, 3].map((i) => <Slot key={i} x={40 + i * 60} y={(H / 4) * i + H / 8} p={slot(i)} me={isMe(i)} />)}
        </Svg>
        <Chips items={s.plan.map((p) => p.detail)} />
      </View>
    );
  }

  return <Breath />;
}

// Yoga: a slow breathing circle (in 4, out 6).
function Breath() {
  const { t } = useT();
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const l = Animated.loop(Animated.sequence([
      Animated.timing(a, { toValue: 1, duration: 4000, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      Animated.timing(a, { toValue: 0, duration: 6000, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
    ]));
    l.start();
    return () => l.stop();
  }, []);
  return (
    <View style={{ alignItems: 'center', height: 150, justifyContent: 'center' }}>
      <Animated.View style={{ position: 'absolute', width: 130, height: 130, borderRadius: 130, backgroundColor: '#E2DBFF', transform: [{ scale: a.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1.1] }) }] }} />
      <Animated.View style={{ position: 'absolute', width: 80, height: 80, borderRadius: 80, backgroundColor: '#9C8BE0', transform: [{ scale: a.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1.05] }) }] }} />
      <T v="label" color={C.white} style={{ textAlign: 'center' }}>{t('Breathe')}</T>
    </View>
  );
}
