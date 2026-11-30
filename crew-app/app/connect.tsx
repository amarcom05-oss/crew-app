import { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Easing, Pressable, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Svg, { Rect } from 'react-native-svg';
import { useAppWidth } from '@/lib/useAppWidth';
import { C } from '@/theme/tokens';
import { Icon } from '@/components/Icon';
import { Avatar, PillButton, T } from '@/components/ui';
import { api } from '@/data/api';
import { useApp } from '@/store/useApp';
import type { Person } from '@/data/types';
import { useT } from '@/i18n';

// Your 4-digit code comes from your number, so it stays the same.
const codeFor = (phone: string) => {
  let h = 7;
  for (const ch of phone || 'crew') h = (h * 31 + ch.charCodeAt(0)) % 9000;
  return String(1000 + h);
};

// One dot per member open to train, drifting in an hourglass. Three layers move at different speeds.
function Field({ width, height }: { width: number; height: number }) {
  const layers = [useRef(new Animated.Value(0)).current, useRef(new Animated.Value(0)).current, useRef(new Animated.Value(0)).current];
  useEffect(() => {
    const loops = layers.map((v, i) => Animated.loop(Animated.sequence([
      Animated.timing(v, { toValue: 1, duration: 3200 + i * 1300, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      Animated.timing(v, { toValue: 0, duration: 3200 + i * 1300, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
    ])));
    loops.forEach((l) => l.start());
    return () => loops.forEach((l) => l.stop());
  }, []);
  const dots = useMemo(() => {
    let seed = 11; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    return Array.from({ length: 212 }, (_, i) => {
      const yy = rnd();
      const spread = Math.min(0.96, 0.32 + Math.abs(yy - 0.5) * 1.4); // narrow waist in the middle
      const xx = 0.5 + (rnd() - 0.5) * spread;
      const big = rnd();
      return { x: xx * width, y: yy * height, r: big > 0.85 ? 10 : big > 0.5 ? 6 : 4, a: rnd() > 0.45 ? 1 : 0.28, layer: i % 3 };
    });
  }, [width, height]);
  return (
    <View style={{ width, height }} accessible accessibilityLabel="212">
      {layers.map((v, li) => (
        <Animated.View key={li} pointerEvents="none" style={{ position: 'absolute', left: 0, top: 0, width, height,
          transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, (li + 1) * 6] }) }, { translateX: v.interpolate({ inputRange: [0, 1], outputRange: [0, (li - 1) * 5] }) }] }}>
          {dots.filter((d) => d.layer === li).map((d, i) => (
            <View key={i} style={{ position: 'absolute', left: d.x - d.r, top: d.y - d.r, width: d.r * 2, height: d.r * 2, borderRadius: d.r, backgroundColor: C.blue2, opacity: d.a }} />
          ))}
        </Animated.View>
      ))}
    </View>
  );
}

export default function Connect() {
  const inset = useSafeAreaInsets();
  const width = useAppWidth();
  const { t } = useT();
  const { phone, addToCrew } = useApp();
  const [sheet, setSheet] = useState<'none' | 'enter' | 'share'>('none');
  const [code, setCode] = useState('');
  const [found, setFound] = useState<Person | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [fieldH, setFieldH] = useState(420);
  const ref = useRef<any>(null);
  const mine = codeFor(phone);

  const cells = useMemo(() => {
    let seed = Number(mine); const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    const out: { x: number; y: number }[] = [];
    for (let r = 0; r < 21; r++) for (let c = 0; c < 21; c++) {
      const finder = (r < 7 && c < 7) || (r < 7 && c > 13) || (r > 13 && c < 7);
      if (finder) {
        const rr = r > 13 ? r - 14 : r, cc = c > 13 ? c - 14 : c;
        if (rr === 0 || rr === 6 || cc === 0 || cc === 6 || (rr >= 2 && rr <= 4 && cc >= 2 && cc <= 4)) out.push({ x: c, y: r });
      } else if (rnd() < 0.45) out.push({ x: c, y: r });
    }
    return out;
  }, [mine]);

  const look = async () => {
    setBusy(true); setError(''); setFound(null);
    const p = await api.findByCode(code);
    setBusy(false);
    if (!p || code === mine) { setError(t('That code does not match anyone at your gym.')); return; }
    setFound(p);
  };
  const open = (s: 'enter' | 'share') => { setSheet(s); setFound(null); setError(''); setCode(''); };

  return (
    <View style={{ flex: 1, backgroundColor: '#F7F7FB', paddingTop: inset.top + 10 }}>
      <StatusBar style="dark" />
      <View style={{ paddingHorizontal: 22 }}>
        <Pressable accessibilityRole="button" accessibilityLabel={t('Back')} onPress={() => (sheet !== 'none' ? setSheet('none') : router.back())}
          style={{ width: 56, height: 56, borderRadius: 20, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 10, shadowOffset: { width: 0, height: 4 } }}>
          <Icon name="back" size={20} />
        </Pressable>
      </View>
      <T v="h1" style={{ textAlign: 'center', marginTop: 22, fontSize: 34, lineHeight: 40, letterSpacing: -1.4 }}>{t('{n} people around you', { n: 212 })}</T>
      <T v="body" color={C.mute} style={{ textAlign: 'center', marginTop: 4 }}>{t('Members at your gym who are open to train')}</T>

      <View style={{ flex: 1, marginTop: 16, alignItems: 'center' }} onLayout={(e) => setFieldH(e.nativeEvent.layout.height)}>
        <Field width={width - 40} height={Math.max(200, fieldH - 130 - inset.bottom)} />
      </View>

      {sheet !== 'none' ? (
        <View style={{ position: 'absolute', left: 14, right: 14, bottom: inset.bottom + 110, backgroundColor: C.white, borderRadius: 36, padding: 22, alignItems: 'center',
          shadowColor: '#0A1E60', shadowOpacity: 0.16, shadowRadius: 30, shadowOffset: { width: 0, height: 12 }, elevation: 12 }}>
          {sheet === 'share' ? (
            <>
              <Svg width={180} height={180} viewBox="0 0 21 21">
                {cells.map((p, i) => <Rect key={i} x={p.x + 0.1} y={p.y + 0.1} width={0.8} height={0.8} rx={0.4} fill={C.ink} />)}
                <Rect x={8.2} y={8.2} width={4.6} height={4.6} rx={1.4} fill={C.lime} />
              </Svg>
              <T v="h2" style={{ marginTop: 12, letterSpacing: 6, textAlign: 'center' }}>{mine}</T>
              <T v="small" color={C.mute} style={{ marginTop: 4, textAlign: 'center' }}>{t('Show this code to your new gym buddy')}</T>
            </>
          ) : found ? (
            <View style={{ alignItems: 'center', gap: 8, alignSelf: 'stretch' }}>
              <Avatar initials={found.initials} name={found.name} bg={found.color} fg={found.fg} size={76} />
              <T v="h2" style={{ textAlign: 'center' }}>{t(found.name)}</T>
              <T v="small" color={C.mute} style={{ textAlign: 'center' }}>{t(found.gym)}</T>
              <PillButton label={t('Add to my crew')} tone="blue" style={{ marginTop: 8, alignSelf: 'stretch' }} onPress={() => { addToCrew(found.id); router.back(); }} />
            </View>
          ) : (
            <>
              <Pressable onPress={() => ref.current?.focus()} style={{ flexDirection: 'row', gap: 10, direction: 'ltr' }}>
                {[0, 1, 2, 3].map((i) => (
                  <View key={i} style={{ width: 62, height: 76, borderRadius: 22, backgroundColor: code[i] ? C.ink : C.bg, alignItems: 'center', justifyContent: 'center', borderWidth: code.length === i ? 2 : 0, borderColor: C.blue }}>
                    <T v="h1" color={C.white} style={{ textAlign: 'center' }}>{code[i] ?? ''}</T>
                  </View>
                ))}
                <TextInput ref={ref} value={code} autoFocus onChangeText={(v) => { setError(''); setCode(v.replace(/\D/g, '').slice(0, 4)); }} keyboardType="number-pad"
                  accessibilityLabel={t('Their code')} style={{ position: 'absolute', opacity: 0, width: 1, height: 1 }} />
              </Pressable>
              <T v="small" color={C.mute} style={{ marginTop: 12, textAlign: 'center' }}>{t('Type the 4-digit code on their screen')}</T>
              {error ? <T v="small" color={C.danger} style={{ marginTop: 6, textAlign: 'center' }}>{error}</T> : null}
              <PillButton label={busy ? t('Looking…') : t('Find them')} disabled={code.length !== 4 || busy} style={{ marginTop: 14, alignSelf: 'stretch' }} onPress={look} />
            </>
          )}
        </View>
      ) : null}

      <View style={{ position: 'absolute', left: 22, right: 22, bottom: inset.bottom + 24, height: 76, borderRadius: 30, backgroundColor: C.white, flexDirection: 'row', padding: 7, gap: 6,
        shadowColor: '#0A1E60', shadowOpacity: 0.08, shadowRadius: 20, shadowOffset: { width: 0, height: 8 } }}>
        {([['enter', 'scan', 'Connect'], ['share', 'qr', 'Share']] as const).map(([k, ic, label]) => {
          const on = sheet === k || (sheet === 'none' && k === 'enter');
          return (
            <Pressable key={k} accessibilityRole="button" onPress={() => open(k)}
              style={{ flex: 1, borderRadius: 24, backgroundColor: on ? C.ink : 'transparent', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
              <Icon name={ic} size={22} color={on ? C.white : C.ink} />
              <T v="label" color={on ? C.white : C.ink} style={{ fontSize: 18 }}>{t(label)}</T>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
