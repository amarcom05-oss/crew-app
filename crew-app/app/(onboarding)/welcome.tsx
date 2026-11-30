import { useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, View } from 'react-native';
import { useAppWidth } from '@/lib/useAppWidth';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { C } from '@/theme/tokens';
import { SPORT_LIST } from '@/theme/sports';
import { Icon } from '@/components/Icon';
import { PillButton, SportTile, T } from '@/components/ui';
import { LangSwitch } from '@/components/LangSwitch';
import { useT } from '@/i18n';

const TILTS = [-10, 8, -5, 12, -8, 6, -12, 9];
const PILLS = ['Gym buddies', 'Padel doubles', 'Night runs', 'Ping pong', 'Tennis', 'Split a tub'];

export default function Welcome() {
  const inset = useSafeAreaInsets();
  const width = useAppWidth();
  const { t } = useT();
  const spin = useRef(new Animated.Value(0)).current;
  const marquee = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const a = Animated.loop(Animated.timing(spin, { toValue: 1, duration: 60000, easing: Easing.linear, useNativeDriver: true }));
    const b = Animated.loop(Animated.timing(marquee, { toValue: 1, duration: 18000, easing: Easing.linear, useNativeDriver: true }));
    a.start(); b.start();
    return () => { a.stop(); b.stop(); };
  }, []);

  const R = Math.min(130, width * 0.33);
  const rot = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const counter = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '-360deg'] });

  return (
    <View style={{ flex: 1, backgroundColor: C.white, paddingTop: inset.top + 8 }}>
      <StatusBar style="dark" />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 22 }}>
        <View accessibilityLabel="Crew" style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: C.ink, flexDirection: 'row', flexWrap: 'wrap', padding: 10, gap: 6 }}>
          {[C.white, C.lime, C.white, C.white].map((c, i) => <View key={i} style={{ width: 9, height: 9, borderRadius: 9, backgroundColor: c }} />)}
        </View>
        <LangSwitch />
      </View>

      <View style={{ alignItems: 'center', marginTop: 26 }}>
        <T v="h1" style={{ fontSize: 46, lineHeight: 48, letterSpacing: -2, textAlign: 'center' }}>{t('Never train')}</T>
        <T v="h1" color="#A5A8AE" style={{ fontSize: 46, lineHeight: 50, letterSpacing: -2, textAlign: 'center' }}>{t('alone again.')}</T>
      </View>

      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Animated.View style={{ width: R * 2 + 90, height: R * 2 + 90, transform: [{ rotate: rot }] }}>
          {SPORT_LIST.map((s, i) => {
            const a = (i / SPORT_LIST.length) * Math.PI * 2 - Math.PI / 2;
            return (
              <Animated.View key={s.id} style={{ position: 'absolute', left: R + 45 + Math.cos(a) * R - 42, top: R + 45 + Math.sin(a) * R - 42, transform: [{ rotate: counter }] }}>
                <SportTile sport={s.id} radius={26} style={{ width: 84, height: 84, transform: [{ rotate: TILTS[i] + 'deg' }], justifyContent: 'flex-end', padding: 11 }}>
                  <T v="tiny" color={s.id === 'tennis' ? C.ink : C.white} style={{ fontSize: 12 }}>{t(s.label)}</T>
                </SportTile>
              </Animated.View>
            );
          })}
        </Animated.View>
        <View style={{ position: 'absolute', width: 120, height: 120, borderRadius: 36, backgroundColor: C.white, borderWidth: 1.5, borderColor: C.line, alignItems: 'center', justifyContent: 'center', gap: 6 }}>
          <Icon name="crews" size={28} />
          <T v="small" color={C.mute} style={{ textAlign: 'center' }}>{t('Your gym,\nyour crew')}</T>
        </View>
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 24, marginBottom: 10 }}>
        <T v="tiny" color={C.mute}>©2026</T>
        <T v="tiny" color={C.mute} style={{ letterSpacing: 0.6 }}>{t('REAL PEOPLE ONLY')}</T>
      </View>
      <View style={{ overflow: 'hidden', height: 48, direction: 'ltr' }}>
        <Animated.View style={{ flexDirection: 'row', gap: 8, transform: [{ translateX: marquee.interpolate({ inputRange: [0, 1], outputRange: [0, -820] }) }] }}>
          {[...PILLS, ...PILLS, ...PILLS].map((p, i) => (
            <View key={i} style={{ borderWidth: 1.5, borderColor: C.line2, borderRadius: 999, paddingHorizontal: 16, height: 42, justifyContent: 'center' }}><T v="label">{t(p)}</T></View>
          ))}
        </Animated.View>
      </View>

      <View style={{ paddingHorizontal: 22, paddingBottom: inset.bottom + 14, gap: 14, marginTop: 10 }}>
        <PillButton label={t('Get started')} onPress={() => router.push('/phone')} />
        <Pressable accessibilityRole="link" onPress={() => router.push({ pathname: '/phone', params: { mode: 'login' } })}>
          <T v="label" style={{ textAlign: 'center', textDecorationLine: 'underline' }}>{t('I already have an account')}</T>
        </Pressable>
      </View>
    </View>
  );
}
