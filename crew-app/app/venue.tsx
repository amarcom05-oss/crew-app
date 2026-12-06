import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useApp, useL } from '@/store';
import { VENUES } from '@/data';
import { BLUE, glow, LIME, R, useTheme } from '@/theme';
import { Icon, SportIcon } from '@/icons';
import { back, Col, Divider, GDot, Label, Press, Row, Screen, T, TopBar } from '@/ui';

const PINS = [{ x: 0.33, y: 0.47 }, { x: 0.67, y: 0.3 }, { x: 0.8, y: 0.66 }];

export default function Venue() {
  const { tr } = useL();
  const { c } = useTheme();
  const { draft, setDraft } = useApp();
  const pick = (i: number) => { setDraft({ venue: i }); back(); };
  return (
    <Screen>
      <TopBar title={tr('Pick a place', 'اختر المكان')} />
      {/* simple map sketch; swap for react-native-maps when the backend has real venues */}
      <View style={{ marginTop: 12, height: 300, borderRadius: R.xl, overflow: 'hidden', backgroundColor: c.card, direction: 'ltr' }}>
        <Svg width="100%" height="100%" viewBox="0 0 358 300" preserveAspectRatio="none" style={{ position: 'absolute' }}>
          {['M-10 80 C 90 60, 160 130, 370 100', 'M60 -10 C 80 120, 40 200, 90 320', 'M200 -10 L 230 320', 'M-10 250 C 120 230, 240 270, 370 230'].map((d, i) => <Path key={i} d={d} stroke={c.line} strokeWidth={10} strokeLinecap="round" fill="none" />)}
        </Svg>
        {PINS.map((p, i) => {
          const on = draft.venue === i;
          const s = on ? 36 : 28;
          return (
            <Press key={i} label={tr(...VENUES[i].name)} onPress={() => setDraft({ venue: i })} style={[{ position: 'absolute', left: `${p.x * 100}%`, top: `${p.y * 100}%`, width: s, height: s, marginLeft: -s / 2, marginTop: -s / 2, borderRadius: s / 2, backgroundColor: on ? LIME : c.btn, alignItems: 'center', justifyContent: 'center', borderWidth: on ? 0 : 3, borderColor: c.bg }, on ? glow(LIME, 14) : null]}>
              <SportIcon id="padel" size={on ? 18 : 14} color={on ? '#141414' : '#FFFFFF'} />
            </Press>
          );
        })}
        <Row gap={6} style={{ position: 'absolute', left: 12, bottom: 12, paddingVertical: 7, paddingHorizontal: 12, borderRadius: 999, backgroundColor: c.bg }}>
          <GDot c="#0A84FF" s={8} /><T size={12} w={600}>{tr('You · Al Malqa', 'أنت · الملقا')}</T>
        </Row>
      </View>
      <View style={{ marginTop: 10 }}>
        {VENUES.map((v, i) => {
          const on = draft.venue === i;
          return (
            <View key={i}>
              <Press onPress={() => pick(i)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12 }}>
                <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: on ? BLUE : c.card, alignItems: 'center', justifyContent: 'center' }}><SportIcon id="padel" size={22} color={on ? '#FFFFFF' : c.ink} /></View>
                <Col gap={0} style={{ flex: 1 }}><T size={16} w={600}>{tr(...v.name)}</T><Label>{tr(...v.sub)}</Label></Col>
                <Icon name={on ? 'check' : 'next'} color={on ? c.ink : c.sub} stroke={on ? 2.4 : 1.8} />
              </Press>
              <Divider />
            </View>
          );
        })}
      </View>
    </Screen>
  );
}
