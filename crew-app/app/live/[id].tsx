import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import Svg, { Circle } from 'react-native-svg';
import * as Haptics from 'expo-haptics';
import { C } from '@/theme/tokens';
import { Screen } from '@/components/Screen';
import { Icon } from '@/components/Icon';
import { PillButton, T } from '@/components/ui';
import { personById, useApp } from '@/store/useApp';
import { useT } from '@/i18n';

const REST = 60;
const RING = 2 * Math.PI * 50;

export default function Live() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useT();
  const { sessions, people } = useApp();
  const s = sessions.find((x) => x.id === id) ?? sessions[0];
  const buddyId = s.memberIds.find((m) => m !== 'me') ?? (s.hostId !== 'me' ? s.hostId : undefined);
  const buddy = buddyId ? personById(people, buddyId) : null;
  const moves = s.plan;

  const [secs, setSecs] = useState(0);
  const [rest, setRest] = useState(0);
  const [move, setMove] = useState(0);
  const [set, setSet] = useState(1);
  const totalSets = s.sport === 'gym' ? 4 : 1; // sets only make sense for lifting
  const open = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const iv = setInterval(() => { setSecs((v) => v + 1); setRest((r) => Math.max(0, r - 1)); }, 1000);
    Animated.timing(open, { toValue: 1, duration: 700, delay: 500, easing: Easing.out(Easing.back(1.2)), useNativeDriver: false }).start();
    return () => clearInterval(iv);
  }, []);
  useEffect(() => { if (rest === 0 && secs > 0) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(() => {}); }, [rest === 0]);

  const nextSet = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    if (set < totalSets) { setSet(set + 1); setRest(REST); }
    else if (move < moves.length - 1) { setMove(move + 1); setSet(1); setRest(REST); }
    else finish();
  };
  const finish = () => router.replace({ pathname: '/done/[id]', params: { id: s.id, m: String(Math.max(1, Math.round(secs / 60))) } });
  const mm = Math.floor(secs / 60), ss = secs % 60;
  const lastMove = move === moves.length - 1 && set === totalSets;

  return (
    <Screen style={{ paddingHorizontal: 14 }}>
      {/* the island: a pill that grows into the live card */}
      <Animated.View style={{ alignSelf: 'center', backgroundColor: C.ink, overflow: 'hidden',
        width: open.interpolate({ inputRange: [0, 1], outputRange: [130, 362] }), height: open.interpolate({ inputRange: [0, 1], outputRange: [38, 330] }),
        borderRadius: open.interpolate({ inputRange: [0, 1], outputRange: [999, 44] }) }}>
        <Animated.View style={{ opacity: open, padding: 22, flex: 1 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <View style={{ flex: 1 }}>
              <T v="small" color="rgba(255,255,255,0.6)">{t(s.title)} · {buddy ? t('with {name}', { name: t(buddy.name) }) : t('solo')}</T>
              <T v="h2" color={C.white} numberOfLines={1}>{totalSets > 1 ? t('{move} · set {a} of {b}', { move: t(moves[move]?.name ?? ''), a: set, b: totalSets }) : t(moves[move]?.name ?? '')}</T>
            </View>
            <View style={{ backgroundColor: '#1E2027', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 }}><T v="label" color={C.lime}>{mm}:{String(ss).padStart(2, '0')}</T></View>
          </View>
          <View style={{ flexDirection: 'row', gap: 14, marginTop: 20, alignItems: 'center' }}>
            <View style={{ width: 124, height: 124, alignItems: 'center', justifyContent: 'center' }}>
              <Svg width={124} height={124} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
                <Circle cx={62} cy={62} r={50} stroke="#22242B" strokeWidth={10} fill="none" />
                <Circle cx={62} cy={62} r={50} stroke={C.lime} strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray={`${RING}`} strokeDashoffset={RING * (1 - rest / REST)} />
              </Svg>
              <T v="h2" color={C.white} style={{ textAlign: 'center' }}>{rest ? `${Math.floor(rest / 60)}:${String(rest % 60).padStart(2, '0')}` : t('Go')}</T>
              <T v="tiny" color="rgba(255,255,255,0.6)" style={{ textAlign: 'center' }}>{rest ? t('rest') : t('play')}</T>
            </View>
            <View style={{ flex: 1, gap: 10 }}>
              <View style={{ backgroundColor: '#1A1C22', borderRadius: 18, padding: 12 }}><T v="tiny" color="rgba(255,255,255,0.6)">{t('You')}</T><T v="label" color={C.white}>{t(moves[move]?.detail ?? '')}</T></View>
              <View style={{ backgroundColor: '#1A1C22', borderRadius: 18, padding: 12 }}><T v="tiny" color="rgba(255,255,255,0.6)">{buddy ? t(buddy.name) : t('Crew')}</T><T v="label" color={C.white}>{buddy ? (rest ? t('Resting · in sync') : t('Training now')) : t('Waiting to join')}</T></View>
            </View>
          </View>
          <Pressable accessibilityRole="button" onPress={nextSet} style={({ pressed }) => ({ marginTop: 18, height: 58, borderRadius: 999, backgroundColor: rest ? C.white : C.lime, alignItems: 'center', justifyContent: 'center', transform: [{ scale: pressed ? 0.97 : 1 }] })}>
            <T v="label" style={{ fontSize: 16 }}>{lastMove ? t('Finish workout') : rest ? t('Skip rest') : totalSets > 1 ? t('Set done') : t('Done · next')}</T>
          </Pressable>
        </Animated.View>
      </Animated.View>

      <T v="h3" style={{ marginTop: 22, marginBottom: 10, paddingHorizontal: 6 }}>{t('Today')}</T>
      <View style={{ backgroundColor: C.white, borderRadius: 30, padding: 8 }}>
        {moves.map((m, i) => {
          const done = i < move, now = i === move;
          return (
            <View key={m.name} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 22, backgroundColor: now ? C.soft : 'transparent' }}>
              <View style={{ width: 34, height: 34, borderRadius: 34, backgroundColor: done ? C.ink : now ? C.blue : C.bg, alignItems: 'center', justifyContent: 'center' }}>
                {done ? <Icon name="check" size={16} color={C.lime} width={2.8} /> : <T v="tiny" color={now ? C.white : C.ink} style={{ textAlign: 'center' }}>{i + 1}</T>}
              </View>
              <View style={{ flex: 1 }}><T v="label" style={{ fontSize: 15 }}>{t(m.name)}</T><T v="small" color={C.mute}>{t(m.detail)}</T></View>
              {now ? <T v="tiny" color={C.blue}>{set}/{totalSets}</T> : null}
            </View>
          );
        })}
      </View>
      <PillButton label={t('End session')} tone="ghost" icon={null} style={{ marginTop: 16 }} onPress={finish} />
    </Screen>
  );
}
