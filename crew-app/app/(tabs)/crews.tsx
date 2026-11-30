import { useEffect, useMemo, useState } from 'react';
import { LayoutAnimation, Platform, Pressable, ScrollView, UIManager, View } from 'react-native';
import { useAppWidth } from '@/lib/useAppWidth';
import { router, useLocalSearchParams } from 'expo-router';
import { C } from '@/theme/tokens';
import { SPORTS, SportId } from '@/theme/sports';
import { Screen } from '@/components/Screen';
import { Icon } from '@/components/Icon';
import { Chip, SportTile, T } from '@/components/ui';
import { personById, useApp } from '@/store/useApp';
import { useT } from '@/i18n';

if (Platform.OS === 'android') UIManager.setLayoutAnimationEnabledExperimental?.(true);

type Box = { x: number; y: number; w: number; h: number };

// Editorial tile layouts from v3: they reflow when you filter.
function layout(n: number, W: number): Box[] {
  const g = 6, c3 = (W - g * 2) / 3, c2 = (W - g) / 2;
  if (n >= 4) {
    const hs = [150, 96, 130, 110, 144, 164, 82, 120, 100];
    const cols = [0, 0, 0];
    return Array.from({ length: n }, (_, i) => {
      const col = cols.indexOf(Math.min(...cols));
      const h = hs[i % hs.length];
      const b = { x: col * (c3 + g), y: cols[col], w: c3, h };
      cols[col] += h + g;
      return b;
    });
  }
  if (n === 3) return [{ x: 0, y: 0, w: c2, h: 300 }, { x: c2 + g, y: 0, w: c2, h: 147 }, { x: c2 + g, y: 153, w: c2, h: 147 }];
  if (n === 2) return [{ x: 0, y: 0, w: c2, h: 300 }, { x: c2 + g, y: 0, w: c2, h: 300 }];
  return [{ x: 0, y: 0, w: W, h: 300 }];
}

export default function Crews() {
  const width = useAppWidth();
  const params = useLocalSearchParams<{ sport?: SportId }>();
  const { t, isRTL } = useT();
  const { tonight, people, sessions, profile, blocked } = useApp();
  const [f, setF] = useState<'all' | SportId>('all');
  useEffect(() => { if (params.sport) setF(params.sport); }, [params.sport]);

  const rows = useMemo(() => tonight.filter((x) => !blocked.includes(x.personId)).map((x) => {
    const p = personById(people, x.personId);
    const s = sessions.find((y) => y.id === x.sessionId)!;
    return { p, s };
  }).filter((r) => r.s), [tonight, people, sessions, blocked]);
  const sportsHere = Array.from(new Set(rows.map((r) => r.s.sport)));
  const shown = rows.filter((r) => f === 'all' || r.s.sport === f);
  const W = width - 32;
  const boxes = layout(shown.length, W);
  const H = shown.length ? Math.max(...boxes.map((b) => b.y + b.h), 0) : 80;

  const pick = (v: 'all' | SportId) => {
    LayoutAnimation.configureNext(LayoutAnimation.create(420, 'easeInEaseOut', 'opacity'));
    setF(v);
  };

  return (
    <Screen bg={C.white} tabs>
      <View style={{ paddingHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <T v="label" style={{ fontSize: 16 }}>{t('Crews')}</T>
        <T v="small" color={C.mute}>{t(profile.gym)}</T>
      </View>
      <T v="body" color={C.mute} style={{ paddingHorizontal: 20, marginTop: 14 }}>{t('Training near you')}</T>
      <T v="display" style={{ paddingHorizontal: 14, fontSize: 84, lineHeight: 86, letterSpacing: -5 }}>{t('tonight')}</T>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ direction: 'ltr' }} contentContainerStyle={{ paddingHorizontal: 16, gap: 8, paddingVertical: 12 }}>
        <Chip label={t('All')} count={rows.length} on={f === 'all'} onPress={() => pick('all')} />
        {sportsHere.map((sp) => <Chip key={sp} label={t(SPORTS[sp].label)} count={rows.filter((r) => r.s.sport === sp).length} on={f === sp} onPress={() => pick(sp)} />)}
      </ScrollView>

      <View style={{ marginHorizontal: 16, height: H, marginTop: 4 }}>
        {shown.length === 0 ? <T v="body" color={C.mute} style={{ paddingTop: 20, textAlign: 'center' }}>{t('No one is training tonight yet. Start a session and say Yalla.')}</T> : null}
        {shown.map((r, i) => {
          const b = boxes[i];
          return (
            <Pressable key={r.p.id} accessibilityRole="button" accessibilityLabel={`${t(r.p.name)}, ${t(SPORTS[r.s.sport].label)}, ${t(r.s.time)}`}
              onPress={() => router.push(`/session/${r.s.id}`)} style={({ pressed }) => ({ position: 'absolute', [isRTL ? 'right' : 'left']: b.x, top: b.y, width: b.w, height: b.h, transform: [{ scale: pressed ? 0.97 : 1 }] })}>
              <SportTile sport={r.s.sport} radius={24} style={{ flex: 1, padding: 12, justifyContent: 'space-between' }}>
                <View style={{ alignSelf: isRTL ? 'flex-end' : 'flex-start', backgroundColor: 'rgba(255,255,255,0.22)', borderRadius: 999, paddingHorizontal: 8, paddingVertical: 3 }}>
                  <T v="tiny" color={r.s.sport === 'tennis' ? C.ink : C.white} style={{ fontSize: 10 }}>{t(SPORTS[r.s.sport].label)}</T>
                </View>
                <View>
                  <T v="h3" color={r.s.sport === 'tennis' ? C.ink : C.white} style={{ fontSize: b.h > 140 ? 22 : 18 }}>{t(r.p.name)}</T>
                  <T v="tiny" color={r.s.sport === 'tennis' ? C.ink : C.white} style={{ opacity: 0.85 }}>{t(r.s.time)}</T>
                </View>
              </SportTile>
            </Pressable>
          );
        })}
      </View>

      <View style={{ paddingHorizontal: 20, marginTop: 22, gap: 6 }}>
        {[
          { icon: 'arrowUpRight' as const, label: t('Join tonight'), go: () => shown[0] && router.push(`/session/${shown[0].s.id}`) },
          { icon: 'chat' as const, label: t('Message crew'), go: () => router.push('/chat/crew') },
          { icon: 'plus' as const, label: t('Invite a friend'), go: () => router.push('/connect') },
        ].map((a) => (
          <Pressable key={a.label} accessibilityRole="button" onPress={a.go} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, height: 44 }}>
            <Icon name={a.icon} size={18} width={2.2} />
            <T v="h2" style={{ fontFamily: 'InterTight_500Medium', fontSize: 28 }}>{a.label}</T>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}
