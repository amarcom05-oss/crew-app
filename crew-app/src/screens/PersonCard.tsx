import type { ReactNode } from 'react';
import { View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path } from 'react-native-svg';
import { useL } from '@/store';
import type { Person } from '@/data';
import { GREEN, glow, LIME, R, useTheme } from '@/theme';
import { Icon, IconName } from '@/icons';
import { Avatar, Btn, GDot, Press, Row, T } from '@/ui';

export type CardAction = { icon: IconName | ReactNode; label: string; onPress: () => void };

const toAr = (n: number) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);

const CUT = R.lg; // radius of every corner where the photo meets a cut-out

/**
 * Rounds a photo corner that touches a cut-out: a small square in the page colour
 * with a quarter circle taken out. Drawn for the inline-end side and flipped in Arabic.
 */
function Fillet({ at, top, bottom, end }: { at: 'top' | 'bottom'; top?: number; bottom?: number; end: number }) {
  const { c } = useTheme();
  const { rtl } = useL();
  const r = CUT;
  const d = at === 'top'
    ? `M0 0H${r}V${r}A${r} ${r} 0 0 0 0 0Z`
    : `M${r} 0V${r}H0A${r} ${r} 0 0 0 ${r} 0Z`;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', top, bottom, end, width: r, height: r, transform: [{ scaleX: rtl ? -1 : 1 }] }}>
      <Svg width={r} height={r}><Path d={d} fill={c.bg} /></Svg>
    </View>
  );
}

/**
 * The big locked-photo card used on Match and on a person's profile.
 * The cut-out corner and the button column sit on the inline-end side, so Arabic mirrors them.
 */
export default function PersonCard({ person: p, actions, onOpen }: { person: Person; actions: [CardAction, CardAction, CardAction]; onOpen?: () => void }) {
  const { tr, rtl } = useL();
  const { c } = useTheme();
  const info = (
    <>
      <Row gap={6} style={{ alignSelf: 'flex-start', paddingVertical: 5, paddingHorizontal: 10, borderRadius: 999, backgroundColor: '#FFFFFF' }}>
        <GDot c={GREEN} s={8} /><T size={12} w={600} color="#141414">{tr('Selfie verified', 'موثّق بالسيلفي')}</T>
      </Row>
      <T size={34} w={600} color="#FFFFFF">{`${tr(...p.name)}${tr(', ', '، ')}${rtl ? toAr(p.age) : p.age}`}</T>
      <T size={14} color="rgba(255,255,255,0.85)">{`${tr(...p.gym)} · ${tr(...p.km)}`}</T>
    </>
  );
  const infoStyle = { position: 'absolute' as const, start: 20, end: 86, bottom: 20, gap: 6 };

  return (
    <View style={{ height: 440, borderRadius: R.xl, overflow: 'hidden', backgroundColor: p.tone }}>
      <View style={{ position: 'absolute', left: '30%', top: 70, width: 120, height: 140, borderRadius: 70, backgroundColor: '#1A1A1C', opacity: 0.35 }} />
      <View style={{ position: 'absolute', left: '10%', right: '10%', top: 196, height: 300, borderTopLeftRadius: 150, borderTopRightRadius: 150, backgroundColor: '#1A1A1C', opacity: 0.35 }} />
      <LinearGradient colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.65)']} style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 220 }} />
      {/* round the four photo corners that meet the two cut-outs */}
      <Fillet at="top" top={0} end={76} />
      <Fillet at="top" top={76} end={0} />
      <Fillet at="bottom" bottom={190} end={0} />
      <Fillet at="bottom" bottom={0} end={70} />
      <View style={{ position: 'absolute', start: 16, top: 16, end: 90, flexDirection: 'row' }}>
        <Row gap={6} style={{ paddingVertical: 7, paddingHorizontal: 12, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.85)', flexShrink: 1 }}>
          <Icon name="lock" size={14} color="#141414" />
          <T size={12} w={500} color="#141414" style={{ flexShrink: 1 }}>{tr('Photo unlocks when you both say yes', 'الصورة تبان إذا وافقتوا أنتم الثنين')}</T>
        </Row>
      </View>
      {/* action column on the inline-end side, cut into the card */}
      <View style={{ position: 'absolute', end: 0, top: 0, width: 76, height: 76, backgroundColor: c.bg, borderBottomStartRadius: CUT, alignItems: 'flex-end' }}>
        <View style={glow(LIME, 14)}><Avatar size={62} tone={LIME} /></View>
      </View>
      <View style={{ position: 'absolute', end: 0, bottom: 0, width: 70, height: 190, backgroundColor: c.bg, borderTopStartRadius: CUT, alignItems: 'flex-end', justifyContent: 'flex-end', gap: 10 }}>
        {actions.map((a) => <Btn key={a.label} icon={a.icon} size={52} label={a.label} onPress={a.onPress} />)}
      </View>
      {onOpen ? <Press onPress={onOpen} label={tr(...p.name)} style={infoStyle}>{info}</Press> : <View style={infoStyle}>{info}</View>}
    </View>
  );
}
