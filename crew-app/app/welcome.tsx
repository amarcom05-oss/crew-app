import { useEffect, useRef } from 'react';
import { Animated, Easing, View } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp, useL } from '@/store';
import { CharKey, Character, Logo } from '@/look';
import { useTheme } from '@/theme';
import { CTA, Screen, Seg, T } from '@/ui';

/* The race: characters dash across in staggered lanes (the one place motion travels, per the design). */
const RACERS: { name: CharKey; x: number; y: number; s: number; d: number }[] = [
  { name: 'swim', x: 16, y: 18, s: 46, d: 0 },
  { name: 'boxing', x: 132, y: 30, s: 40, d: 500 },
  { name: 'football', x: 64, y: 92, s: 56, d: 250 },
  { name: 'tennis', x: 206, y: 84, s: 58, d: 800 },
  { name: 'padel', x: 176, y: 156, s: 70, d: 350 },
  { name: 'basketball', x: 6, y: 216, s: 76, d: 650 },
  { name: 'running', x: 172, y: 250, s: 80, d: 120 },
];

function Racer({ r }: { r: (typeof RACERS)[number] }) {
  const t = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const a = Animated.loop(Animated.sequence([
      Animated.delay(r.d),
      Animated.timing(t, { toValue: 1, duration: 900, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(t, { toValue: 0, duration: 1500, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
    ]));
    a.start();
    return () => a.stop();
  }, []);
  return (
    <Animated.View style={{ position: 'absolute', left: r.x, top: r.y, transform: [{ translateX: t.interpolate({ inputRange: [0, 1], outputRange: [0, 16] }) }, { scaleX: t.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 1.04, 1] }) }] }}>
      <Character name={r.name} size={r.s} />
    </Animated.View>
  );
}

export default function Welcome() {
  const { tr, rtl } = useL();
  const { c, dark } = useTheme();
  const set = useApp((s) => s.set);
  return (
    <Screen footer={
      <View style={{ gap: 10 }}>
        <T size={13} sub align="center">{tr('Your people for every game, near you', 'ناسك لكل لعبة، قريبين منك')}</T>
        <CTA label={tr('Find my crew', 'دوّر شلّتك')} onPress={() => router.push('/phone')} secondary={tr('I already have an account', 'عندي حساب من قبل')} onSecondary={() => router.push('/phone')} />
      </View>
    }>
      <LinearGradient pointerEvents="none" colors={dark ? ['#1A1424', c.bg] : ['#F4ECFF', c.bg]} style={{ position: 'absolute', left: -16, right: -16, top: -60, height: 420 }} />
      <View style={{ flexDirection: 'row', justifyContent: rtl ? 'flex-start' : 'flex-end' }}>
        <View style={{ width: 168 }}>
          <Seg items={['English', 'العربية']} value={rtl ? 1 : 0} onChange={(i) => set({ lang: i ? 'ar' : 'en' })} />
        </View>
      </View>
      {/* the race keeps the same layout in both languages */}
      <View style={{ height: 350, marginTop: 18, direction: 'ltr' }}>
        {RACERS.map((r) => <Racer key={r.name} r={r} />)}
      </View>
      <View style={{ alignItems: 'center', marginTop: 12 }}>
        <Logo width={190} />
      </View>
    </Screen>
  );
}
