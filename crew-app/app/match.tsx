import { useState } from 'react';
import { View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp, useL } from '@/store';
import { PEOPLE } from '@/data';
import { GREEN, glow, LIME, R, useTheme } from '@/theme';
import { Icon, More } from '@/icons';
import { Avatar, Btn, GDot, Num, Press, Row, Screen, T, Tile } from '@/ui';

export default function Match() {
  const { tr, rtl } = useL();
  const { c } = useTheme();
  const blocked = useApp((s) => s.blocked);
  const people = PEOPLE.filter((p) => !blocked.includes(p.id));
  const { i } = useLocalSearchParams<{ i?: string }>();
  const [idx, setIdx] = useState(Number(i ?? 0) % Math.max(1, people.length));
  const p = people[idx] ?? PEOPLE[0];
  const toAr = (n: number) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);

  return (
    <Screen>
      <Row style={{ justifyContent: 'space-between' }}>
        <Btn icon="back" label={tr('Back', 'رجوع')} onPress={() => router.back()} />
        <T size={12} sub>{tr(`${idx + 1} / ${people.length}`, `${toAr(idx + 1)} من ${toAr(people.length)}`)}</T>
      </Row>
      <View style={{ marginTop: 12, height: 440, borderRadius: R.xl, overflow: 'hidden', backgroundColor: p.tone }}>
        <View style={{ position: 'absolute', left: '30%', top: 70, width: 120, height: 140, borderRadius: 70, backgroundColor: '#1A1A1C', opacity: 0.35 }} />
        <View style={{ position: 'absolute', left: '10%', right: '10%', top: 196, height: 300, borderTopLeftRadius: 150, borderTopRightRadius: 150, backgroundColor: '#1A1A1C', opacity: 0.35 }} />
        <LinearGradient colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.65)']} style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 220 }} />
        <View style={{ position: 'absolute', start: 16, top: 16, end: 90, flexDirection: 'row' }}>
          <Row gap={6} style={{ paddingVertical: 7, paddingHorizontal: 12, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.85)', flexShrink: 1 }}>
            <Icon name="lock" size={14} color="#141414" />
            <T size={12} w={500} color="#141414" style={{ flexShrink: 1 }}>{tr('Photo unlocks when you both say yes', 'الصورة تبان إذا وافقتوا أنتم الثنين')}</T>
          </Row>
        </View>
        {/* action column on the inline-end side, cut into the card */}
        <View style={{ position: 'absolute', end: 0, top: 0, width: 76, height: 76, backgroundColor: c.bg, borderBottomStartRadius: 30, alignItems: 'flex-end' }}>
          <View style={glow(LIME, 14)}><Avatar size={62} tone={LIME} /></View>
        </View>
        <View style={{ position: 'absolute', end: 0, bottom: 0, width: 70, height: 190, backgroundColor: c.bg, borderTopStartRadius: 30, alignItems: 'flex-end', justifyContent: 'flex-end', gap: 10 }}>
          <Btn icon="chat" size={52} label={tr('Message', 'رسالة')} onPress={() => router.push({ pathname: '/chat', params: { who: p.id } })} />
          <Btn icon="x" size={52} label={tr('Skip', 'تخطّي')} onPress={() => setIdx((idx + 1) % people.length)} />
          <Btn icon={<More color="#FFFFFF" />} size={52} label={tr('More', 'المزيد')} onPress={() => router.push({ pathname: '/report', params: { id: p.id } })} />
        </View>
        <Press onPress={() => router.push({ pathname: '/buddy', params: { id: p.id } })} style={{ position: 'absolute', start: 20, end: 86, bottom: 20, gap: 6 }}>
          <Row gap={6} style={{ alignSelf: 'flex-start', paddingVertical: 5, paddingHorizontal: 10, borderRadius: 999, backgroundColor: '#FFFFFF' }}>
            <GDot c={GREEN} s={8} /><T size={12} w={600} color="#141414">{tr('Selfie verified', 'موثّق بالسيلفي')}</T>
          </Row>
          <T size={34} w={600} color="#FFFFFF">{`${tr(...p.name)}، ${rtl ? toAr(p.age) : p.age}`.replace('، ', rtl ? '، ' : ', ')}</T>
          <T size={14} color="rgba(255,255,255,0.85)">{`${tr(...p.gym)} · ${tr(...p.km)}`}</T>
        </Press>
      </View>
      <Row wrap style={{ marginTop: 12 }}>
        <Tile label={tr('Shows up', 'يلتزم')}><Row><Num v={`${p.showsUp}%`} /><GDot /></Row></Tile>
        <Tile label={tr('Usually', 'عادةً')}><Num v={tr(...p.usually)} size={20} /></Tile>
        <Tile label={tr('Sessions', 'الجلسات')}><Num v={String(p.sessions)} /></Tile>
      </Row>
    </Screen>
  );
}
