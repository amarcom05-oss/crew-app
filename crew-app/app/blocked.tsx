import { View } from 'react-native';
import { useApp, useL } from '@/store';
import { BLOCKED, person, PEOPLE } from '@/data';
import { useTheme } from '@/theme';
import { Avatar, Divider, Press, Row, Screen, T, TopBar } from '@/ui';

export default function Blocked() {
  const { tr } = useL();
  const { c } = useTheme();
  const { blocked, toggle } = useApp();
  const label = (id: string) => (BLOCKED[id] ? tr(...BLOCKED[id]) : PEOPLE.some((p) => p.id === id) ? tr(...person(id).name) : id);
  return (
    <Screen>
      <TopBar title={tr('Blocked', 'المحظورين')} />
      <T size={14} sub style={{ marginTop: 16 }}>{tr("Blocked people can't see you, find you or message you. They aren't told.", 'المحظورين ما يقدرون يشوفونك ولا يلقونك ولا يراسلونك، وما يوصلهم إشعار.')}</T>
      <View style={{ marginTop: 8 }}>
        {blocked.map((id) => (
          <View key={id}>
            <Row gap={12} style={{ paddingVertical: 12 }}>
              <Avatar size={44} />
              <T size={16} w={600} style={{ flex: 1 }}>{label(id)}</T>
              <Press label={tr('Unblock', 'فك الحظر')} onPress={() => toggle('blocked', id)} style={{ paddingVertical: 9, paddingHorizontal: 14, borderRadius: 999, backgroundColor: c.card }}>
                <T size={14} w={600} align="center">{tr('Unblock', 'فك الحظر')}</T>
              </Press>
            </Row>
            <Divider />
          </View>
        ))}
        {!blocked.length ? <T sub align="center" style={{ marginTop: 30 }}>{tr('No one is blocked.', 'ما فيه أحد محظور.')}</T> : null}
      </View>
    </Screen>
  );
}
