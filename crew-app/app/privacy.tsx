import { View } from 'react-native';
import { useApp, useL, FindMe } from '@/store';
import { useTheme } from '@/theme';
import { Icon } from '@/icons';
import { Col, Divider, Group, Label, Line, Pill, Press, Screen, T, Toggle, TopBar } from '@/ui';

export default function Privacy() {
  const { tr } = useL();
  const { c } = useTheme();
  const st = useApp();
  const opts: { id: FindMe; t: string; s: string }[] = [
    { id: 'nearby', t: tr('Everyone nearby', 'كل اللي قريبين'), s: tr('Same gender within 5 km', 'نفس الجنس خلال ٥ كم') },
    { id: 'gym', t: tr('Same gym only', 'نفس النادي بس'), s: tr('Recommended', 'ننصح فيه') },
    { id: 'crew', t: tr('Crew only', 'الشلّة بس'), s: tr('Hidden from Find', 'ما تطلع في اكتشف') },
  ];
  return (
    <Screen>
      <TopBar title={tr('Who can find me', 'مين يقدر يشوفني')} />
      <View style={{ marginTop: 14 }}>
        <Group>
          {opts.map((o, i) => {
            const on = st.findMe === o.id;
            return (
              <View key={o.id}>
                <Press onPress={() => st.set({ findMe: o.id })} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14 }} label={o.t}>
                  <Col gap={2} style={{ flex: 1 }}><T size={16} w={600}>{o.t}</T><Label>{o.s}</Label></Col>
                  <View style={{ width: 24, height: 24, borderRadius: 12, borderWidth: on ? 7 : 2, borderColor: on ? c.ink : c.line }} />
                </Press>
                {i < opts.length - 1 ? <Divider /> : null}
              </View>
            );
          })}
        </Group>
      </View>
      <View style={{ marginTop: 14 }}>
        <Group>
          <Line title={tr("Show when I'm at the gym", 'وضّح إني في النادي')} sub={tr('Your crew sees a green dot', 'شلّتك تشوف نقطة خضراء')} right={<Toggle value={st.showAtGym} onChange={(v) => st.set({ showAtGym: v })} />} />
          <Line title={tr('Show my distance', 'وضّح المسافة')} right={<Toggle value={st.showDistance} onChange={(v) => st.set({ showDistance: v })} />} last />
        </Group>
      </View>
      <View style={{ marginTop: 14 }}><Pill label={tr('Your photo only unlocks after a match', 'صورتك ما تبان إلا بعد التعارف')} icon={<Icon name="lock" size={16} color={c.ink} />} /></View>
    </Screen>
  );
}
