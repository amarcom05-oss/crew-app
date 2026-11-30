import { useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { useAppWidth } from '@/lib/useAppWidth';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { C, shadow } from '@/theme/tokens';
import { SPORTS, SportId } from '@/theme/sports';
import { Icon } from '@/components/Icon';
import { Ball, Float, PillButton, SportTile, T, useCountUp } from '@/components/ui';
import { useApp } from '@/store/useApp';
import { useT } from '@/i18n';

const CARD_W = 196;
const GAP = 14;

export default function Home() {
  const inset = useSafeAreaInsets();
  const width = useAppWidth();
  const { t, isRTL } = useT();
  const { me, points, sessions, notices, blocked } = useApp();
  const hour = new Date().getHours();
  const greet = hour < 12 ? t('Good morning') : hour < 17 ? t('Good afternoon') : t('Good evening');
  const shown = useCountUp(points, 1000);
  const [idx, setIdx] = useState(0);
  const x = useRef(new Animated.Value(0)).current;
  const unread = notices.filter((n) => n.unread).length;

  // One card per sport you can find people for tonight.
  const cards: { sport: SportId; count: number }[] = [
    { sport: 'gym', count: 24 }, { sport: 'padel', count: 16 }, { sport: 'run', count: 31 }, { sport: 'pingpong', count: 9 }, { sport: 'tennis', count: 12 },
  ];
  const side = (width - CARD_W) / 2;
  const next = sessions.find((s) => s.memberIds.includes('me')) ?? sessions.find((s) => !blocked.includes(s.hostId));

  return (
    <View style={{ flex: 1 }}>
      <StatusBar style="light" />
      <LinearGradient colors={[C.sky, C.skyMid, C.skyLow]} locations={[0, 0.52, 1]} style={StyleSheet.absoluteFill} />

      {/* a few playful flat objects, v3 style */}
      <Float style={{ position: 'absolute', left: -26, top: inset.top + 96 }} duration={3000}><Ball sport="run" size={110} /></Float>
      <Float style={{ position: 'absolute', right: -6, top: inset.top + 190 }} delay={400}><Ball sport="tennis" size={80} /></Float>
      <Float style={{ position: 'absolute', left: 24, top: inset.top + 486 }} delay={800} distance={6}><Ball sport="pingpong" size={44} /></Float>

      <View style={{ paddingTop: inset.top + 10, alignItems: 'center' }}>
        <View style={[{ flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: C.white, borderRadius: 999, padding: 6 }, shadow.soft]}>
          <View style={{ width: 38, height: 38, borderRadius: 38, backgroundColor: C.ink, alignItems: 'center', justifyContent: 'center' }}><T v="tiny" color={C.white} style={{ fontSize: 13 }}>{me.initials}</T></View>
          <View style={isRTL ? { paddingLeft: 6 } : { paddingRight: 6 }}><T v="tiny" color={C.mute}>{greet}</T><T v="label" style={{ fontSize: 15 }}>{t(me.name)}</T></View>
          <Pressable accessibilityRole="button" accessibilityLabel={t('Notifications, {n} unread', { n: unread })} onPress={() => router.push('/notifications')}
            style={{ width: 38, height: 38, borderRadius: 38, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="bell" size={18} />
            {unread ? <View style={{ position: 'absolute', top: 7, right: 8, width: 8, height: 8, borderRadius: 8, backgroundColor: C.blue }} /> : null}
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel={t('Find people')} onPress={() => router.push('/crews')}
            style={{ width: 38, height: 38, borderRadius: 38, backgroundColor: C.soft, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="search" size={17} color={C.blue} width={2.4} />
          </Pressable>
        </View>

        <View style={{ alignItems: 'center', marginTop: 26 }}>
          <T v="body" color={C.white} style={{ opacity: 0.9, textAlign: 'center' }}>{t('Crew points')}</T>
          <T v="display" color={C.white} style={{ fontVariant: ['tabular-nums'], textAlign: 'center' }}>{shown.toLocaleString('en-US')}</T>
          <T v="label" color={C.white} style={{ opacity: 0.92, textAlign: 'center' }}>{t('+{n} this week', { n: 140 })}</T>
        </View>
      </View>

      {/* coverflow of sports */}
      <Animated.ScrollView
        horizontal showsHorizontalScrollIndicator={false} snapToInterval={CARD_W + GAP} decelerationRate="fast"
        contentContainerStyle={{ paddingHorizontal: side, gap: GAP, paddingVertical: 10 }}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x } } }], { useNativeDriver: true })} scrollEventThrottle={16}
        onMomentumScrollEnd={(e) => setIdx(Math.round(e.nativeEvent.contentOffset.x / (CARD_W + GAP)))}
        style={{ marginTop: 22, flexGrow: 0, direction: 'ltr' }}>
        {cards.map((c, i) => {
          const center = i * (CARD_W + GAP);
          const range = [center - (CARD_W + GAP), center, center + (CARD_W + GAP)];
          const s = SPORTS[c.sport];
          return (
            <Animated.View key={c.sport} style={{ width: CARD_W, height: 250, transform: [
              { perspective: 900 },
              { scale: x.interpolate({ inputRange: range, outputRange: [0.86, 1, 0.86], extrapolate: 'clamp' }) },
              { rotateY: x.interpolate({ inputRange: range, outputRange: ['18deg', '0deg', '-18deg'], extrapolate: 'clamp' }) },
            ], opacity: x.interpolate({ inputRange: range, outputRange: [0.75, 1, 0.75], extrapolate: 'clamp' }) }}>
              <Pressable accessibilityRole="button" accessibilityLabel={`${t(s.label)}, ${t('{n} nearby', { n: c.count })}`} onPress={() => router.push({ pathname: '/crews', params: { sport: c.sport } })}
                style={{ flex: 1, borderRadius: 34, padding: 8, backgroundColor: 'rgba(255,255,255,0.22)', borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.55)' }}>
                <SportTile sport={c.sport} radius={27} style={{ flex: 1, padding: 18, justifyContent: 'space-between' }}>
                  <T v="h2" color={c.sport === 'tennis' ? C.ink : C.white} style={{ fontSize: 30 }}>{isRTL ? t(s.label) : s.label.toLowerCase()}</T>
                  <View style={{ alignSelf: isRTL ? 'flex-end' : 'flex-start', backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 999, paddingHorizontal: 11, paddingVertical: 6 }}>
                    <T v="tiny" color={c.sport === 'tennis' ? C.ink : C.white} style={{ fontSize: 12 }}>{t('{n} nearby', { n: c.count })}</T>
                  </View>
                </SportTile>
              </Pressable>
            </Animated.View>
          );
        })}
      </Animated.ScrollView>
      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 6, direction: 'ltr' }}>
        {cards.map((c, i) => <View key={c.sport} style={{ width: i === idx ? 22 : 6, height: 6, borderRadius: 6, backgroundColor: i === idx ? C.ink : 'rgba(11,11,15,0.25)' }} />)}
      </View>

      <View style={{ paddingHorizontal: 32, marginTop: 18, gap: 10 }}>
        <PillButton label={t('Find my crew')} tone="blue" icon="arrowUpRight" height={72} onPress={() => router.push('/crews')} />
        {next ? (
          <Pressable accessibilityRole="button" onPress={() => router.push(`/session/${next.id}`)}
            style={{ height: 52, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.85)', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, gap: 10 }}>
            <View style={{ width: 8, height: 8, borderRadius: 8, backgroundColor: C.lime }} />
            <T v="label" style={{ flex: 1 }} numberOfLines={1}>{t('Next: {title} · {time}', { title: t(next.title), time: t(next.time) })}</T>
            <Icon name="arrow" size={18} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}
