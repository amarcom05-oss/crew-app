import { useMemo, useRef, useState } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useAppWidth } from '@/lib/useAppWidth';
import { C } from '@/theme/tokens';
import { SPORTS, SportId } from '@/theme/sports';
import { T } from '@/components/ui';
import { PASTEL } from '@/components/motion';
import { useApp } from '@/store/useApp';
import type { Person, Session } from '@/data/types';
import { useT } from '@/i18n';
import { to24 } from '@/lib/time';

type Tile =
  | { k: 'person'; p: Person }
  | { k: 'here'; n: number }
  | { k: 'info'; title: string; sub: string; sport: SportId; dark?: boolean; lime?: boolean; href: string }
  | { k: 'session'; s: Session };

const FILTERS: ('all' | SportId)[] = ['all', 'gym', 'padel', 'run', 'tennis', 'football', 'pingpong', 'swim', 'yoga'];
const GAP = 10;

// Match: a grid of people and sessions at your gym. Tiles swell as they pass the middle of the screen, like a lens.
export default function Match() {
  const inset = useSafeAreaInsets();
  const width = useAppWidth();
  const { t } = useT();
  const params = useLocalSearchParams<{ sport?: SportId }>();
  const { people, sessions, blocked } = useApp();
  const [f, setF] = useState<'all' | SportId>(params.sport ?? 'all');
  const [vh, setVh] = useState(600);
  const y = useRef(new Animated.Value(0)).current;

  const size = (width - 32 - GAP * 3) / 4;
  const rowH = size + GAP;

  const tiles = useMemo<Tile[]>(() => {
    const ppl = people.filter((p) => !blocked.includes(p.id) && (f === 'all' || p.sport === f));
    const ses = sessions.filter((s) => !blocked.includes(s.hostId) && (f === 'all' || s.sport === f));
    const here = 38;
    const info: Record<number, Tile> = {
      1: { k: 'info', title: t('Padel'), sub: t('{n} courts', { n: 6 }), sport: 'padel', href: '/session/s-padel' },
      4: { k: 'here', n: here },
      6: { k: 'info', title: t('Run'), sub: t('5K club'), sport: 'run', href: '/session/s-run' },
      13: { k: 'info', title: t('Tennis'), sub: t('{n} courts', { n: 2 }), sport: 'tennis', href: '/session/s-tennis' },
      17: { k: 'info', title: String(ses.length || 4), sub: t('crews'), sport: 'gym', href: '/sessions' },
      20: { k: 'info', title: t('Crew'), sub: t('Push') + ' 20:00', sport: 'gym', lime: true, href: '/create' },
    };
    const out: Tile[] = [];
    let pi = 0, si = 0;
    const total = Math.max(24, ppl.length + 8);
    for (let i = 0; i < total && (pi < ppl.length || si < ses.length || info[i]); i++) {
      if (f === 'all' && info[i]) out.push(info[i]);
      else if (i % 5 === 2 && si < ses.length) out.push({ k: 'session', s: ses[si++] });
      else if (pi < ppl.length) out.push({ k: 'person', p: ppl[pi++] });
      else if (si < ses.length) out.push({ k: 'session', s: ses[si++] });
    }
    return out;
  }, [people, sessions, blocked, f, t]);

  const top = 6;
  const lens = (i: number) => {
    const row = Math.floor(i / 4), col = i % 4;
    const c = top + row * rowH + size / 2;
    const s0 = c - vh / 2;
    const mid = col === 1 || col === 2;
    return y.interpolate({ inputRange: [s0 - vh * 0.6, s0, s0 + vh * 0.6], outputRange: mid ? [0.9, 1.12, 0.9] : [0.88, 1.02, 0.88], extrapolate: 'clamp' });
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.bg, paddingTop: inset.top + 8 }}>
      <StatusBar style="dark" />
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 22 }}>
        <T v="h1" style={{ fontSize: 44, lineHeight: 50, fontFamily: 'InterTight_500Medium', letterSpacing: -2 }}>{t('Match')}</T>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#F7F7F5', borderRadius: 999, paddingHorizontal: 16, height: 44 }}>
          <View style={{ width: 10, height: 10, borderRadius: 10, backgroundColor: C.lime }} />
          <T v="label" style={{ fontSize: 15, fontFamily: 'InterTight_500Medium' }}>{t('{n} at Olaya now', { n: 38 })}</T>
        </View>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0, direction: 'ltr' }} contentContainerStyle={{ paddingHorizontal: 16, gap: 8, paddingVertical: 14 }}>
        {FILTERS.map((x) => {
          const on = f === x;
          return (
            <Pressable key={x} accessibilityRole="radio" accessibilityState={{ selected: on }} onPress={() => setF(x)}
              style={{ height: 50, paddingHorizontal: 20, borderRadius: 999, backgroundColor: on ? C.ink : '#F7F7F5', justifyContent: 'center' }}>
              <T v="label" color={on ? C.white : C.ink} style={{ fontSize: 16, fontFamily: 'InterTight_500Medium' }}>{x === 'all' ? t('All') : t(SPORTS[x].label)}</T>
            </Pressable>
          );
        })}
      </ScrollView>

      <Animated.ScrollView onLayout={(e) => setVh(e.nativeEvent.layout.height)} showsVerticalScrollIndicator={false}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y } } }], { useNativeDriver: true })} scrollEventThrottle={16}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: top, paddingBottom: 140 + inset.bottom }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: GAP, direction: 'ltr' }}>
          {tiles.map((tile, i) => (
            <Animated.View key={i} style={{ width: size, height: size, transform: [{ scale: lens(i) }], zIndex: 1 }}>
              <TileView tile={tile} i={i} size={size} />
            </Animated.View>
          ))}
        </View>
        {tiles.length === 0 ? <T v="body" color={C.mute} style={{ textAlign: 'center', marginTop: 30 }}>{t('No one here for this sport yet.')}</T> : null}
      </Animated.ScrollView>
    </View>
  );
}

function TileView({ tile, i, size }: { tile: Tile; i: number; size: number }) {
  const { t } = useT();
  const radius = size * 0.3;
  const base = { flex: 1, borderRadius: radius, overflow: 'hidden' as const, alignItems: 'center' as const, justifyContent: 'center' as const, shadowColor: '#0A1E60', shadowOpacity: 0.08, shadowRadius: 10, shadowOffset: { width: 0, height: 6 } };
  const big = { fontSize: size * 0.3, lineHeight: size * 0.36, textAlign: 'center' as const, fontFamily: 'InterTight_500Medium', letterSpacing: -0.5 };
  const small = { fontSize: size * 0.13, lineHeight: size * 0.17, textAlign: 'center' as const };

  if (tile.k === 'person') {
    const p = tile.p;
    const dark = p.color === C.ink;
    const pastel = PASTEL[(i * 7 + p.name.length) % PASTEL.length];
    return (
      <Pressable accessibilityRole="button" accessibilityLabel={`${t(p.name)}, ${t(SPORTS[p.sport].label)}`} onPress={() => router.push(`/member/${p.id}`)} style={({ pressed }) => [base, { transform: [{ scale: pressed ? 0.94 : 1 }] }]}>
        {dark ? <View style={[StyleSheet.absoluteFill, { backgroundColor: C.ink }]} /> : <LinearGradient colors={pastel} start={{ x: 0.2, y: 0 }} end={{ x: 0.8, y: 1 }} style={StyleSheet.absoluteFill} />}
        <T v="h2" color={dark ? C.white : C.ink} style={big}>{p.initials}</T>
        <T v="tiny" color={dark ? 'rgba(255,255,255,0.8)' : '#4A4B52'} style={small} numberOfLines={1}>{t(p.name)}</T>
      </Pressable>
    );
  }
  if (tile.k === 'here') {
    return (
      <Pressable accessibilityRole="button" onPress={() => router.push('/connect')} style={[base, { backgroundColor: C.lime }]}>
        <T v="h2" style={big}>{tile.n}</T>
        <T v="tiny" style={small}>{t('here now')}</T>
      </Pressable>
    );
  }
  if (tile.k === 'session') {
    const s = tile.s;
    return (
      <Pressable accessibilityRole="button" accessibilityLabel={`${t(s.title)} ${t(s.time)}`} onPress={() => router.push(`/session/${s.id}`)} style={[base, { backgroundColor: C.ink }]}>
        <T v="label" color={C.lime} style={{ ...small, fontSize: size * 0.17, fontFamily: 'InterTight_500Medium' }} numberOfLines={1}>{t(SPORTS[s.sport].label)}</T>
        <T v="tiny" color={C.white} style={small} numberOfLines={1}>{t(s.title)} {to24(s.time)}</T>
      </Pressable>
    );
  }
  return (
    <Pressable accessibilityRole="button" onPress={() => router.push(tile.href as any)} style={[base, { backgroundColor: tile.lime ? C.lime : '#FFFFFF' }]}>
      <T v="label" style={{ ...small, fontSize: size * 0.19, lineHeight: size * 0.24, fontFamily: 'InterTight_500Medium' }} numberOfLines={1}>{tile.title}</T>
      <T v="tiny" color="#4A4B52" style={small} numberOfLines={1}>{tile.sub}</T>
    </Pressable>
  );
}
