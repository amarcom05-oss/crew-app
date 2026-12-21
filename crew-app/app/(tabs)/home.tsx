import { ReactNode, useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp, useL } from '@/store';
import { OPEN, person, WEEK } from '@/data';
import { PAL, R, useTheme } from '@/theme';
import { Icon } from '@/icons';
import { Character } from '@/look';
import { CourtArt } from '@/banners';
import { Avatar, Btn, CTA, H1, Press, Screen, T } from '@/ui';

const toAr = (s: string) => s.replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);

/** Seconds until tonight's 7:30 pm session (or tomorrow's, once it has started). */
function useCountdown() {
  const left = () => {
    const now = new Date(); const at = new Date(now); at.setHours(19, 30, 0, 0);
    if (at <= now) at.setDate(at.getDate() + 1);
    return Math.floor((at.getTime() - now.getTime()) / 1000);
  };
  const [s, setS] = useState(left());
  useEffect(() => { const i = setInterval(() => setS(left()), 1000); return () => clearInterval(i); }, []);
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

/** The number rolls up from 0 when Home opens. */
function useCountUp(to: number, ms = 1200) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const start = Date.now(); let raf = 0;
    const step = () => { const p = Math.min(1, (Date.now() - start) / ms); setV(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return v;
}

function Pulse({ children, color, style }: { children?: ReactNode; color: string; style?: any }) {
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => { const l = Animated.loop(Animated.timing(a, { toValue: 1, duration: 1800, easing: Easing.out(Easing.quad), useNativeDriver: true })); l.start(); return () => l.stop(); }, []);
  return (
    <View style={[{ alignItems: 'center', justifyContent: 'center' }, style]}>
      <Animated.View pointerEvents="none" style={{ ...StyleSheet.absoluteFillObject, borderRadius: 999, backgroundColor: color, opacity: a.interpolate({ inputRange: [0, 1], outputRange: [0.5, 0] }), transform: [{ scale: a.interpolate({ inputRange: [0, 1], outputRange: [1, 1.9] }) }] }} />
      {children}
    </View>
  );
}

function PopDot({ i, on, label }: { i: number; on: boolean; label: string }) {
  const { c } = useTheme();
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => { Animated.spring(a, { toValue: 1, delay: 500 + i * 110, damping: 9, stiffness: 180, useNativeDriver: true }).start(); }, []);
  return (
    <Animated.View style={[{ width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center', transform: [{ scale: a }] }, on ? { backgroundColor: PAL.peach } : { borderWidth: 1.5, borderStyle: 'dashed', borderColor: c.sub }]}>
      <T size={12} w={600} color={on ? '#141414' : c.sub} align="center">{label}</T>
    </Animated.View>
  );
}

function Flicker({ children }: { children: ReactNode }) {
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => { const l = Animated.loop(Animated.sequence([Animated.timing(a, { toValue: 1, duration: 700, easing: Easing.inOut(Easing.sin), useNativeDriver: true }), Animated.timing(a, { toValue: 0, duration: 700, easing: Easing.inOut(Easing.sin), useNativeDriver: true })])); l.start(); return () => l.stop(); }, []);
  return <Animated.View style={{ transform: [{ scale: a.interpolate({ inputRange: [0, 1], outputRange: [1, 1.07] }) }, { rotate: a.interpolate({ inputRange: [0, 1], outputRange: ['-2deg', '2deg'] }) }] }}>{children}</Animated.View>;
}

function Sweep({ color }: { color: string }) {
  const a = useRef(new Animated.Value(0)).current;
  const [w, setW] = useState(0);
  useEffect(() => { const l = Animated.loop(Animated.timing(a, { toValue: 1, duration: 3200, easing: Easing.bezier(0.45, 0, 0.55, 1), useNativeDriver: true })); l.start(); return () => l.stop(); }, []);
  return (
    <View pointerEvents="none" onLayout={(e) => setW(e.nativeEvent.layout.width)} style={StyleSheet.absoluteFill}>
      {w ? <Animated.View style={{ position: 'absolute', top: 0, bottom: 0, width: w * 0.4, transform: [{ translateX: a.interpolate({ inputRange: [0, 1], outputRange: [-w * 0.5, w * 1.1] }) }] }}>
        <LinearGradient colors={['transparent', color, 'transparent']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={StyleSheet.absoluteFill} />
      </Animated.View> : null}
    </View>
  );
}

export default function Home() {
  const { tr, rtl } = useL();
  const { c } = useTheme();
  const { name, streak, joined, crew } = useApp();
  const n = (s: string) => (rtl ? toAr(s) : s);
  const hour = new Date().getHours();
  const hello = hour < 12 ? tr('Good morning', 'صباح الخير') : tr('Good evening', 'مساء الخير');
  let date = '';
  try { date = new Date().toLocaleDateString(rtl ? 'ar-SA-u-ca-gregory-nu-arab' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); } catch {}
  const next = OPEN.find((s) => joined.includes(s.id)) ?? OPEN[0];
  const inNow = next.filled + (joined.includes(next.id) ? 1 : 0);
  const left = Math.max(0, next.size - inNow);
  const countdown = useCountdown();
  const days = useCountUp(streak || 12);
  const [w, setW] = useState(0);
  const done = [1, 1, 0, 1, 1, 0, 0];
  const names = crew.slice(0, 3).map((id) => tr(...person(id).name));

  return (
    <Screen tab>
      <View style={{ flexDirection: rtl ? 'row-reverse' : 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
        <View style={{ flex: 1, gap: 4 }}>
          <T size={13} sub>{date}</T>
          <H1 size={30}>{`${hello}${tr(', ', '، ')}${name || tr('friend', 'يا بطل')}`}</H1>
        </View>
        <View>
          <Btn icon="bell" solid={false} label={tr('Notifications', 'التنبيهات')} onPress={() => router.push('/alerts')} />
          <Pulse color={PAL.coral} style={{ position: 'absolute', top: 11, [rtl ? 'left' : 'right']: 12, width: 9, height: 9 }}><View style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: PAL.coral }} /></Pulse>
        </View>
      </View>

      {/* the one moment: tonight's game is live and needs you */}
      <Press label={tr('Padel tonight', 'بادل الليلة')} onPress={() => router.push({ pathname: '/session', params: { id: next.id } })}
        style={{ marginTop: 18, height: 400, borderRadius: 34, overflow: 'hidden', backgroundColor: '#0B1A12' }}>
        <View style={StyleSheet.absoluteFill} onLayout={(e) => setW(e.nativeEvent.layout.width)}>
          <LinearGradient colors={['#173D2C', '#0B1A12']} style={StyleSheet.absoluteFill} />
          {w ? <View style={{ position: 'absolute', top: 92, left: -20 }}><CourtArt width={w + 40} /></View> : null}
          <LinearGradient colors={['rgba(11,26,18,0)', '#0B1A12']} locations={[0, 0.58]} style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 170 }} />
        </View>
        <View style={{ padding: 20, gap: 6 }}>
          <View style={{ alignSelf: rtl ? 'flex-end' : 'flex-start', flexDirection: rtl ? 'row-reverse' : 'row', alignItems: 'center', gap: 6, paddingVertical: 6, paddingHorizontal: 12, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.12)' }}>
            <Pulse color="#B9F28A" style={{ width: 7, height: 7 }}><View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: '#B9F28A' }} /></Pulse>
            <T size={13} w={600} color="#FFFFFF">{tr('Starts in', 'تبدأ بعد')} {n(countdown)}</T>
          </View>
          <T size={30} w={600} color="#FFFFFF" lines={1}>{tr('Padel tonight', 'بادل الليلة')}</T>
          <T size={14} color="rgba(255,255,255,0.75)" lines={1}>{tr('7:30 pm · Al Malqa Courts · Court 3', '٧:٣٠ م · ملاعب الملقا · ملعب ٣')}</T>
        </View>
        <View style={{ position: 'absolute', left: 16, right: 16, bottom: 16, gap: 12 }}>
          <View style={{ flexDirection: rtl ? 'row-reverse' : 'row', alignItems: 'center', gap: 10 }}>
            <View style={{ flexDirection: rtl ? 'row-reverse' : 'row', alignItems: 'center' }}>
              {crew.slice(0, 3).map((id, i) => <View key={id} style={{ marginStart: i ? -10 : 0, borderRadius: 18, borderWidth: 2, borderColor: '#0F2419' }}><Avatar size={32} tone={person(id).tone} /></View>)}
              {left > 0 ? (
                <Pulse color="rgba(185,242,138,0.6)" style={{ marginStart: -6, width: 34, height: 34 }}>
                  <View style={{ width: 34, height: 34, borderRadius: 17, borderWidth: 2, borderStyle: 'dashed', borderColor: 'rgba(255,255,255,0.8)', backgroundColor: 'rgba(0,0,0,0.25)', alignItems: 'center', justifyContent: 'center' }}>
                    <T size={14} w={600} color="#FFFFFF" align="center">{n(`+${left}`)}</T>
                  </View>
                </Pulse>
              ) : null}
            </View>
            <T size={13} color="rgba(255,255,255,0.85)" style={{ flex: 1 }}>
              {left > 0
                ? tr(`${names.join(', ')} are in. ${left === 1 ? 'One spot' : `${left} spots`} left.`, `${names.join('، ')} داخلين. باقي ${left === 1 ? 'مكان واحد' : toAr(String(left)) + ' أماكن'}.`)
                : tr('Crew complete. See you there.', 'اكتملت الشلّة. نشوفك هناك.')}
            </T>
          </View>
          <CTA label={left > 0 ? tr('Invite a friend for the last spot', 'اعزم خويّك على آخر مكان') : tr('Open the crew chat', 'افتح محادثة الشلّة')} colors={[PAL.mint, PAL.aqua]} onPress={() => router.push('/crew')} />
        </View>
      </Press>

      {/* streak: the number rolls up, the flame breathes, the week fills in */}
      <Press label={tr('Your streak', 'سلسلتك')} onPress={() => router.push('/streak')}
        style={{ marginTop: 10, borderRadius: 28, backgroundColor: c.card, paddingVertical: 16, paddingHorizontal: 18, flexDirection: rtl ? 'row-reverse' : 'row', alignItems: 'center', gap: 14 }}>
        <Flicker><Character name="hype" size={58} /></Flicker>
        <View style={{ flex: 1, gap: 8 }}>
          <View style={{ flexDirection: rtl ? 'row-reverse' : 'row', alignItems: 'baseline', gap: 6 }}>
            <T size={34} w={600}>{n(String(days))}</T>
            <T size={14} sub>{tr('day streak', 'يوم متتالي')}</T>
          </View>
          <View style={{ flexDirection: rtl ? 'row-reverse' : 'row', gap: 6 }}>
            {WEEK.map((d, i) => <PopDot key={i} i={i} on={!!done[i]} label={tr(...d)} />)}
          </View>
        </View>
      </Press>

      {/* one smart nudge, not a wall of tiles */}
      <Press label={tr('Hamad is at the gym now', 'حمد في النادي الحين')} onPress={() => router.push('/split')}
        style={{ marginTop: 10, borderRadius: R.md, backgroundColor: c.card, paddingVertical: 14, paddingHorizontal: 16, flexDirection: rtl ? 'row-reverse' : 'row', alignItems: 'center', gap: 12, overflow: 'hidden' }}>
        <Sweep color="rgba(255,178,122,0.16)" />
        <Pulse color="rgba(255,178,122,0.8)" style={{ width: 10, height: 10 }}><View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: PAL.peach }} /></Pulse>
        <T size={15} style={{ flex: 1 }}>{tr('Hamad is at the gym now · 1 tub share left', 'حمد في النادي الحين · باقي حصة علبة')}</T>
        <Icon name="next" color={c.sub} />
      </Press>
    </Screen>
  );
}
