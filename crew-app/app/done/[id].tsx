import { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Easing, Pressable, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { C } from '@/theme/tokens';
import { Screen } from '@/components/Screen';
import { Icon } from '@/components/Icon';
import { PillButton, T, useCountUp } from '@/components/ui';
import { personById, useApp } from '@/store/useApp';
import { useT } from '@/i18n';

const TAGS = ['On time', 'Pushed me', 'Great spotter', 'Good energy', 'Knows form'];
const COLORS = [C.lime, C.blue2, C.ink, '#FF8FB1', '#C9D3FF'];

export default function Done() {
  const { id, m, r } = useLocalSearchParams<{ id: string; m?: string; r?: string }>();
  const { t } = useT();
  const minutes = Math.max(1, Number(m) || 1);
  const { sessions, people, finishSession, streak } = useApp();
  const s = sessions.find((x) => x.id === id) ?? sessions[0];
  const buddyId = s.memberIds.find((m) => m !== 'me') ?? (s.hostId !== 'me' ? s.hostId : undefined);
  const buddy = buddyId ? personById(people, buddyId) : null;
  const [picked, setPicked] = useState<string[]>(['On time']);
  const burst = useRef(new Animated.Value(0)).current;
  const pts = useCountUp(140, 1100);

  useEffect(() => {
    finishSession(s.id);
    Animated.timing(burst, { toValue: 1, duration: 1100, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  }, []);

  const shards = useMemo(() => Array.from({ length: 18 }, (_, i) => {
    const a = (i / 18) * Math.PI * 2, d = 120 + (i % 4) * 30;
    return { c: COLORS[i % 5], w: 6 + (i % 3) * 4, h: 10 + (i % 2) * 8, dx: Math.cos(a) * d, dy: Math.sin(a) * d * 0.7, r: (i * 53) % 360 };
  }), []);

  return (
    <Screen bg={C.white} style={{ paddingHorizontal: 20 }}>
      <View style={{ height: 260, alignItems: 'center', justifyContent: 'center' }}>
        {shards.map((p, i) => (
          <Animated.View key={i} pointerEvents="none" style={{ position: 'absolute', width: p.w, height: p.h, borderRadius: 3, backgroundColor: p.c,
            opacity: burst.interpolate({ inputRange: [0, 0.15, 1], outputRange: [0, 1, 0] }),
            transform: [{ translateX: burst.interpolate({ inputRange: [0, 1], outputRange: [0, p.dx] }) }, { translateY: burst.interpolate({ inputRange: [0, 1], outputRange: [0, p.dy] }) }, { rotate: burst.interpolate({ inputRange: [0, 1], outputRange: ['0deg', p.r + 'deg'] }) }] }} />
        ))}
        <View style={{ width: 120, height: 120, borderRadius: 40, backgroundColor: C.lime, alignItems: 'center', justifyContent: 'center' }}><Icon name="check" size={52} width={3} /></View>
      </View>
      <T v="h1" style={{ textAlign: 'center', fontSize: 46, lineHeight: 48 }}>{t('Session done.')}</T>
      <T v="body" color={C.mute} style={{ textAlign: 'center', marginTop: 6 }}>{t(s.title)} · {buddy ? t('with {name}', { name: t(buddy.name) }) : t('solo')}</T>

      <View style={{ flexDirection: 'row', gap: 8, marginTop: 22 }}>
        {[...(r ? [[r, t('Result'), C.lime, C.ink]] : []), [t('{n} min', { n: minutes }), t('Time'), C.bg, C.ink], [String(streak), t('Day streak'), C.bg, C.ink], [`+${pts}`, t('Crew points'), C.ink, C.lime]].slice(0, 3).map(([v, l, bg, fg]) => (
          <View key={l} style={{ flex: 1, borderRadius: 24, backgroundColor: bg, padding: 14 }}>
            <T v="h3" color={fg} numberOfLines={1} adjustsFontSizeToFit>{v}</T><T v="tiny" color={fg === C.lime ? C.white : C.mute}>{l}</T>
          </View>
        ))}
      </View>

      {buddy ? <>
      <T v="h3" style={{ marginTop: 24 }}>{t('How was {name}?', { name: t(buddy.name) })}</T>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
        {TAGS.map((tag) => {
          const on = picked.includes(tag);
          return (
            <Pressable key={tag} accessibilityRole="checkbox" accessibilityState={{ checked: on }} onPress={() => setPicked(on ? picked.filter((x) => x !== tag) : [...picked, tag])}
              style={{ height: 44, paddingHorizontal: 16, borderRadius: 999, borderWidth: 1.5, borderColor: on ? C.ink : C.line2, backgroundColor: on ? C.ink : C.white, justifyContent: 'center' }}>
              <T v="label" color={on ? C.white : C.ink}>{t(tag)}</T>
            </Pressable>
          );
        })}
      </View>
      </> : null}

      <View style={{ gap: 10, marginTop: 28 }}>
        <PillButton label={buddy ? t('Train with {name} again', { name: t(buddy.name) }) : t('Find a crew for next time')} tone="blue" onPress={() => router.replace(buddy ? '/create' : '/crews')} />
        <PillButton label={t('Back home')} tone="white" icon={null} style={{ borderWidth: 1.5, borderColor: C.line2 }} onPress={() => router.replace('/home')} />
      </View>
    </Screen>
  );
}
