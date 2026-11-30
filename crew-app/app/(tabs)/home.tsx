import { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, PanResponder, Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { C } from '@/theme/tokens';
import { SPORTS, SPORT_LIST, SportId } from '@/theme/sports';
import { Screen } from '@/components/Screen';
import { Icon } from '@/components/Icon';
import { AvatarStack, T } from '@/components/ui';
import { DotDigits, Glass, GlassPill, SportGlyph, StreakDots } from '@/components/motion';
import { personById, useApp } from '@/store/useApp';
import { useT } from '@/i18n';
import { hm, minutesUntil, seeded, to24 } from '@/lib/time';

const ITEM_H = 58;

// The sport wheel: swipe up/down (or tap) to pick what you want to train tonight.
function Wheel({ items, index, onChange, ink }: { items: string[]; index: number; onChange: (i: number) => void; ink: string }) {
  const { t } = useT();
  const y = useRef(new Animated.Value(-index * ITEM_H)).current;
  const idx = useRef(index); idx.current = index;
  const count = useRef(items.length); count.current = items.length;
  useEffect(() => { Animated.spring(y, { toValue: -index * ITEM_H, useNativeDriver: true, bounciness: 6 }).start(); }, [index]);
  const pan = useRef(PanResponder.create({
    onMoveShouldSetPanResponder: (_e, g) => Math.abs(g.dy) > 8 && Math.abs(g.dy) > Math.abs(g.dx),
    onPanResponderMove: (_e, g) => y.setValue(-idx.current * ITEM_H + g.dy),
    onPanResponderRelease: (_e, g) => {
      const next = Math.max(0, Math.min(count.current - 1, idx.current - Math.round(g.dy / ITEM_H)));
      if (next === idx.current) Animated.spring(y, { toValue: -next * ITEM_H, useNativeDriver: true }).start();
      onChange(next);
    },
  })).current;
  return (
    <View {...pan.panHandlers} accessibilityRole="adjustable" accessibilityLabel={t(items[index])}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={(e) => onChange(Math.max(0, Math.min(items.length - 1, index + (e.nativeEvent.actionName === 'increment' ? 1 : -1))))}
      style={{ height: ITEM_H * 3, overflow: 'hidden' }}>
      <Animated.View style={{ transform: [{ translateY: y }] }}>
        {items.map((it, i) => {
          const d = i - index;
          const label = t(it);
          const fs = label.length <= 6 ? 48 : label.length <= 9 ? 38 : 30;
          return (
            <Pressable key={it} onPress={() => onChange(i)} style={{ height: ITEM_H, justifyContent: 'center' }}>
              <T v="h1" color={ink} style={{ fontSize: fs, lineHeight: 54, fontFamily: 'InterTight_500Medium', opacity: d === 0 ? 1 : d === 1 ? 0.45 : d === 2 ? 0.18 : 0 }} numberOfLines={1}>{label}</T>
            </Pressable>
          );
        })}
      </Animated.View>
    </View>
  );
}

export default function Tonight() {
  const { t, isRTL } = useT();
  const { me, profile, sessions, people, streak, blocked } = useApp();
  const [view, setView] = useState<'Tonight' | 'Week'>('Tonight');
  const order = useMemo(() => [...profile.sports, ...SPORT_LIST.map((s) => s.id).filter((s) => !profile.sports.includes(s))], [profile.sports]);
  const [sport, setSport] = useState<SportId>(order[0] ?? 'gym');
  const [pick, setPick] = useState(0);
  const sp = SPORTS[sport];
  const item = sp.wheel[Math.min(pick, sp.wheel.length - 1)];
  const training = seeded(sport + item, 2, 14);
  const atLevel = Math.min(training, seeded(item + 'lvl', 2, 5));
  const match = sessions.find((s) => s.sport === sport && !blocked.includes(s.hostId));
  const crew = (match ? match.memberIds : ['faisal', 'khalid', 'omar']).filter((id) => id !== 'me').slice(0, 3).map((id) => personById(people, id));
  const next = sessions.find((s) => s.memberIds.includes('me')) ?? sessions.find((s) => !blocked.includes(s.hostId));
  const nextHost = next ? personById(people, next.hostId === 'me' ? next.memberIds.find((m) => m !== 'me') ?? 'me' : next.hostId) : null;
  const until = next ? hm(minutesUntil(next.time)) : { h: 0, m: 0 };

  const chooseSport = (s: SportId) => { setSport(s); setPick(0); };

  return (
    <Screen tabs style={{ paddingHorizontal: 16 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 6 }}>
        <T v="h2" style={{ fontSize: 26, letterSpacing: -1 }}>crew</T>
        <Pressable accessibilityRole="button" accessibilityLabel={t('Profile')} onPress={() => router.push('/profile')}
          style={{ width: 56, height: 56, borderRadius: 56, backgroundColor: '#F7F7F5', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 10, shadowOffset: { width: 0, height: 4 } }}>
          <T v="label" style={{ fontSize: 16, textAlign: 'center' }}>{me.initials}</T>
        </Pressable>
      </View>
      <View accessibilityRole="tablist" style={{ flexDirection: 'row', gap: 18, marginTop: 6, paddingHorizontal: 6, alignItems: 'baseline' }}>
        {(['Tonight', 'Week'] as const).map((v) => (
          <Pressable key={v} accessibilityRole="tab" accessibilityState={{ selected: view === v }} onPress={() => setView(v)}>
            <T v="h1" color={view === v ? C.ink : '#A5A8AE'} style={{ fontSize: 44, lineHeight: 50, fontFamily: 'InterTight_500Medium', letterSpacing: -2 }}>{t(v)}</T>
          </Pressable>
        ))}
      </View>

      {view === 'Tonight' ? (
        <>
          <Glass sport={sport} style={{ marginTop: 16, padding: 22, minHeight: 470 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.lime, borderRadius: 999, paddingHorizontal: 14, height: 36 }}>
                <View style={{ width: 8, height: 8, borderRadius: 8, backgroundColor: C.ink }} />
                <T v="label" style={{ fontSize: 15 }}>{t('Live')}</T>
              </View>
              <T v="label" color={sp.ink} style={{ fontSize: 15, fontFamily: 'InterTight_500Medium', flex: 1 }} numberOfLines={1}>{t(profile.gym)}</T>
            </View>

            {/* pick the sport: each one has its own colours, wheel and session screen */}
            <View style={{ flexDirection: 'row', gap: 8, marginTop: 16, direction: 'ltr' }}>
              {order.slice(0, 6).map((s) => {
                const on = s === sport;
                return (
                  <Pressable key={s} accessibilityRole="radio" accessibilityState={{ selected: on }} accessibilityLabel={t(SPORTS[s].label)} onPress={() => chooseSport(s)}
                    style={{ width: 40, height: 40, borderRadius: 40, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? '#FFFFFF' : 'rgba(255,255,255,0.22)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.5)' }}>
                    <SportGlyph sport={s} size={18} color={on ? C.ink : sp.ink} />
                  </Pressable>
                );
              })}
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 34 }}>
              <View style={{ flex: 1 }}>
                <Wheel items={sp.wheel} index={Math.min(pick, sp.wheel.length - 1)} onChange={setPick} ink={sp.ink} />
              </View>
              <View style={{ alignItems: isRTL ? 'flex-start' : 'flex-end', gap: 10, marginBottom: 50 }}>
                <DotDigits value={String(training).padStart(2, '0')} dot={7} gap={3.4} on={sp.ink} off={sp.ink === C.ink ? 'rgba(11,11,15,0.1)' : 'rgba(255,255,255,0.14)'} label={t('{n} training {what} right now', { n: training, what: t(item) })} />
                <T v="small" color={sp.ink} style={{ textAlign: isRTL ? 'left' : 'right', opacity: 0.9, width: 130 }}>{t('training {what} right now', { what: t(item).toLowerCase() })}</T>
              </View>
            </View>

            <View style={{ flex: 1 }} />
            <GlassPill style={{ marginTop: 10 }}>
              <AvatarStack people={crew.map((p) => ({ initials: p.initials, color: p.color, fg: p.fg, name: p.name }))} size={44} ring="#FFFFFF" />
              <View style={{ flex: 1, paddingHorizontal: 10 }}>
                <T v="label" style={{ fontSize: 16 }} numberOfLines={1}>{t('{n} at your level', { n: atLevel })}</T>
                <T v="small" color={C.mute} numberOfLines={1}>{t(item).toLowerCase()} · {match ? to24(match.time) : '20:00'}</T>
              </View>
              <Icon name="chevrons" size={18} color="#9A9DA3" />
              <Pressable accessibilityRole="button" accessibilityLabel={t('Open session')} onPress={() => router.push(match ? `/session/${match.id}` : '/create')}
                style={({ pressed }) => ({ width: 60, height: 60, borderRadius: 60, backgroundColor: C.lime, alignItems: 'center', justifyContent: 'center', marginHorizontal: 4, transform: [{ scale: pressed ? 0.94 : 1 }] })}>
                <Icon name="arrow" size={22} width={2.4} />
              </Pressable>
            </GlassPill>
          </Glass>

          <View style={{ flexDirection: 'row', gap: 12, marginTop: 14 }}>
            <Pressable accessibilityRole="button" onPress={() => router.push('/profile')} style={{ flex: 1, backgroundColor: '#F7F7F5', borderRadius: 34, padding: 18, gap: 14 }}>
              <T v="small" color={C.mute}>{t('Streak')}</T>
              <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 8 }}>
                <DotDigits value={String(streak)} dot={5.4} gap={2.2} label={t('{n} days', { n: streak })} />
                <T v="small" color={C.mute}>{t('days')}</T>
              </View>
              <StreakDots done={streak % 14 || 13} size={12} />
            </Pressable>
            <Pressable accessibilityRole="button" onPress={() => next && router.push(`/session/${next.id}`)} style={{ flex: 1, backgroundColor: '#F7F7F5', borderRadius: 34, padding: 18, gap: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <T v="small" color={C.mute}>{t('Next')}</T>
                {next ? <View style={{ backgroundColor: C.lime, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4, maxWidth: 100 }}><T v="tiny" numberOfLines={1}>{t(next.title)}</T></View> : null}
              </View>
              {next ? <DotDigits value={to24(next.time)} dot={4.2} gap={1.9} label={t(next.time)} /> : null}
              <View>
                <T v="label" style={{ fontSize: 16 }} numberOfLines={1}>{nextHost && nextHost.id !== 'me' ? t('with {name}', { name: t(nextHost.name) }) : t('solo')}</T>
                <T v="small" color={C.mute}>{until.h ? t('in {h}h {m}m', { h: until.h, m: until.m }) : t('in {m}m', { m: until.m })}</T>
              </View>
            </Pressable>
          </View>
        </>
      ) : (
        <Week />
      )}
    </Screen>
  );
}

// Week view: your planned days and what is already booked.
function Week() {
  const { t } = useT();
  const { profile, sessions } = useApp();
  const today = new Date().getDay();
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const mine = sessions.filter((s) => s.memberIds.includes('me'));
  return (
    <View style={{ marginTop: 16, backgroundColor: '#F7F7F5', borderRadius: 34, padding: 8 }}>
      {days.map((d, i) => {
        const planned = profile.days.includes(i);
        const isToday = i === today;
        const booked = isToday ? mine : [];
        return (
          <View key={d} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14, borderRadius: 26, backgroundColor: isToday ? '#FFFFFF' : 'transparent' }}>
            <View style={{ width: 14, height: 14, borderRadius: 14, backgroundColor: planned ? C.lime : '#E2E2E6', borderWidth: isToday ? 3 : 0, borderColor: C.ink }} />
            <View style={{ flex: 1 }}>
              <T v="label" style={{ fontSize: 16 }}>{t(d)}{isToday ? ' · ' + t('Tonight') : ''}</T>
              <T v="small" color={C.mute}>
                {booked.length ? booked.map((s) => `${t(s.title)} ${to24(s.time)}`).join(' · ') : planned ? t('Training day · {time}', { time: t(profile.time) }) : t('Rest day')}
              </T>
            </View>
            {booked.length ? <SportGlyph sport={booked[0].sport} size={20} /> : null}
          </View>
        );
      })}
    </View>
  );
}
