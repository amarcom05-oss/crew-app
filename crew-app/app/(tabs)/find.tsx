import { useEffect, useRef } from 'react';
import { Animated, Easing, useWindowDimensions, View } from 'react-native';
import { router } from 'expo-router';
import { useL } from '@/store';
import { PEOPLE } from '@/data';
import { glow, LIME, useTheme } from '@/theme';
import { Icon } from '@/icons';
import { GDot, Press, Row, Screen, T } from '@/ui';

const LABELS: [string, string][] = [
  ['Padel · 0.4 km', 'بادل · ٠٫٤ كم'], ['Gym · 1.1 km', 'جيم · ١٫١ كم'], ['Run · 0.9 km', 'جري · ٠٫٩ كم'], ['Football · 1.8 km', 'كورة · ١٫٨ كم'],
  ['Gym · 0.6 km', 'جيم · ٠٫٦ كم'], ['Tennis · 2 km', 'تنس · ٢ كم'], ['Padel · 1.3 km', 'بادل · ١٫٣ كم'], ['Ride · 2.4 km', 'دراجة · ٢٫٤ كم'],
];
const TILT = [-14, 12, -8, 16, -18, 9, -12, 14];
const TONES = ['#CFCFD4', '#E3E3E8', '#BDBDC2', '#D6D6DA'];

export default function Find() {
  const { tr } = useL();
  const { c } = useTheme();
  const { width } = useWindowDimensions();
  const spin = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.timing(spin, { toValue: 1, duration: 80000, easing: Easing.linear, useNativeDriver: true }));
    loop.start();
    return () => loop.stop();
  }, []);
  const rot = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const counter = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '-360deg'] });

  const box = Math.min(width, 420);
  const cx = box / 2, cy = 210, rad = Math.min(128, box / 2 - 50);

  return (
    <Screen tab scroll={false}>
      <Row style={{ justifyContent: 'space-between' }}>
        <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: c.btn, alignItems: 'center', justifyContent: 'center' }}><GDot s={12} /></View>
        <Press label={tr('Search', 'بحث')} onPress={() => router.push('/search')} style={{ paddingVertical: 12, paddingHorizontal: 18, borderRadius: 999, backgroundColor: c.btn, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Icon name="search" color="#FFFFFF" size={18} />
          <T size={14} color="#FFFFFF">{tr('Name, gym or crew code', 'اسم، نادي أو كود شلّة')}</T>
        </Press>
      </Row>
      <T size={34} w={600} align="center" style={{ marginTop: 24 }}>
        {tr('Find your crew,', 'دوّر على شلّتك،')}{'\n'}<T size={34} w={600} sub>{tr('in one tap.', 'بضغطة وحدة.')}</T>
      </T>

      <View style={{ width: box, height: 420, alignSelf: 'center', marginTop: 4, direction: 'ltr' }}>
        <Animated.View style={{ position: 'absolute', width: box, height: 420, transform: [{ rotate: rot }] }}>
          {LABELS.map((l, i) => {
            const a = ((i * 45 - 90) * Math.PI) / 180;
            const x = cx + rad * Math.cos(a), y = cy + rad * Math.sin(a);
            const hot = i === 0;
            return (
              <Animated.View key={i} style={{ position: 'absolute', left: x - 41, top: y - 41, transform: [{ rotate: counter }] }}>
                <Press label={tr(...l)} onPress={() => router.push({ pathname: '/match', params: { i: String(i % PEOPLE.length) } })}
                  style={[{ width: 82, height: 82, borderRadius: 28, overflow: 'hidden', backgroundColor: TONES[i % 4], transform: [{ rotate: `${TILT[i]}deg` }] }, hot ? [{ borderWidth: 3, borderColor: LIME }, glow(LIME, 12)] : null]}>
                  <View style={{ position: 'absolute', left: 22, top: 10, width: 38, height: 42, borderRadius: 21, backgroundColor: '#1C1C1E', opacity: 0.3 }} />
                  <View style={{ position: 'absolute', left: 6, top: 48, width: 70, height: 56, borderRadius: 35, backgroundColor: '#1C1C1E', opacity: 0.3 }} />
                  <View style={{ position: 'absolute', left: 5, right: 5, bottom: 5, paddingVertical: 3, borderRadius: 999, backgroundColor: hot ? LIME : 'rgba(255,255,255,0.92)' }}>
                    <T size={9} w={600} color="#141414" align="center" lines={1}>{tr(...l)}</T>
                  </View>
                </Press>
              </Animated.View>
            );
          })}
        </Animated.View>
        <Press label={tr('Scan or share', 'امسح أو شارك')} onPress={() => router.push('/qr')} style={{ position: 'absolute', left: cx - 50, top: cy - 50, width: 100, height: 100, borderRadius: 30, borderWidth: 1, borderColor: c.line, backgroundColor: c.card, alignItems: 'center', justifyContent: 'center', gap: 6 }}>
          <Icon name="scan" size={28} stroke={1.6} color={c.ink} />
          <T size={11} align="center">{tr('Scan or share', 'امسح أو شارك')}</T>
        </Press>
      </View>
    </Screen>
  );
}
