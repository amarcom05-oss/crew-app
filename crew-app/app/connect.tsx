import { useMemo, useRef, useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import Svg, { Rect } from 'react-native-svg';
import { C } from '@/theme/tokens';
import { Screen } from '@/components/Screen';
import { Avatar, IconButton, PillButton, Segmented, T } from '@/components/ui';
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

// Meet someone at the gym: show your code, or type theirs.
export default function Connect() {
  const { t } = useT();
  const { phone, addToCrew } = useApp();
  const [mode, setMode] = useState<'My code' | 'Enter code'>('My code');
  const [code, setCode] = useState('');
  const [found, setFound] = useState<Person | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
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

  return (
    <Screen style={{ paddingHorizontal: 16 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <IconButton name="back" label={t('Back')} onPress={() => router.back()} />
        <T v="h3">{t('Connect')}</T>
      </View>
      <T v="h1" style={{ marginTop: 20, paddingHorizontal: 4 }}>{t('{n} people', { n: 212 })}</T>
      <T v="h1" color="#A5A8AE" style={{ paddingHorizontal: 4 }}>{t('train here.')}</T>
      <T v="body" color={C.mute} style={{ marginTop: 8, paddingHorizontal: 4 }}>{t('Met someone on the floor? Swap codes and you are crew.')}</T>

      <View style={{ marginTop: 20 }}><Segmented options={['My code', 'Enter code'] as const} value={mode} onChange={(m) => { setMode(m); setFound(null); setError(''); }} /></View>

      <View style={{ marginTop: 18, backgroundColor: C.white, borderRadius: 36, minHeight: 340, alignItems: 'center', justifyContent: 'center', padding: 20 }}>
        {mode === 'My code' ? (
          <>
            <Svg width={200} height={200} viewBox="0 0 21 21">
              {cells.map((p, i) => <Rect key={i} x={p.x + 0.1} y={p.y + 0.1} width={0.8} height={0.8} rx={0.4} fill={C.ink} />)}
              <Rect x={8.2} y={8.2} width={4.6} height={4.6} rx={1.4} fill={C.lime} />
            </Svg>
            <T v="h2" style={{ marginTop: 14, letterSpacing: 6, textAlign: 'center' }}>{mine}</T>
            <T v="small" color={C.mute} style={{ marginTop: 4, textAlign: 'center' }}>{t('Show this code to your new gym buddy')}</T>
          </>
        ) : found ? (
          <View style={{ alignItems: 'center', gap: 10 }}>
            <Avatar initials={found.initials} name={found.name} bg={found.color} fg={found.fg} size={84} />
            <T v="h2" style={{ textAlign: 'center' }}>{t(found.name)}</T>
            <T v="small" color={C.mute} style={{ textAlign: 'center' }}>{t(found.gym)}</T>
            <PillButton label={t('Add to my crew')} tone="blue" style={{ marginTop: 10, alignSelf: 'stretch' }} onPress={() => { addToCrew(found.id); router.back(); }} />
          </View>
        ) : (
          <>
            <Pressable onPress={() => ref.current?.focus()} style={{ flexDirection: 'row', gap: 10, direction: 'ltr' }}>
              {[0, 1, 2, 3].map((i) => (
                <View key={i} style={{ width: 62, height: 78, borderRadius: 22, backgroundColor: code[i] ? C.ink : C.bg, alignItems: 'center', justifyContent: 'center', borderWidth: code.length === i ? 2 : 0, borderColor: C.blue }}>
                  <T v="h1" color={C.white} style={{ textAlign: 'center' }}>{code[i] ?? ''}</T>
                </View>
              ))}
              <TextInput ref={ref} value={code} autoFocus onChangeText={(v) => { setError(''); setCode(v.replace(/\D/g, '').slice(0, 4)); }} keyboardType="number-pad"
                accessibilityLabel={t('Their code')} style={{ position: 'absolute', opacity: 0, width: 1, height: 1 }} />
            </Pressable>
            <T v="small" color={C.mute} style={{ marginTop: 14, textAlign: 'center' }}>{t('Type the 4-digit code on their screen')}</T>
            {error ? <T v="small" color={C.danger} style={{ marginTop: 8, textAlign: 'center' }}>{error}</T> : null}
            <PillButton label={busy ? t('Looking…') : t('Find them')} disabled={code.length !== 4 || busy} style={{ marginTop: 16, alignSelf: 'stretch' }} onPress={look} />
          </>
        )}
      </View>
      <PillButton label={t('Done')} tone="ghost" icon={null} style={{ marginTop: 18 }} onPress={() => router.back()} />
    </Screen>
  );
}
