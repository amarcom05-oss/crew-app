import { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { useApp, useL } from '@/store';
import { person, REQUESTS, THREADS } from '@/data';
import { BLUE } from '@/theme';
import { SportIcon } from '@/icons';
import { Avatar, back, Btn, Col, Divider, GDot, H1, Label, Press, Row, Screen, Seg, Solid, Ghost, T, Card } from '@/ui';

export default function Inbox() {
  const { tr } = useL();
  const { requests, set } = useApp();
  const [tab, setTab] = useState(0);
  const list = THREADS.filter((t) => (tab === 1 ? t.group : !t.group));
  const reply = (id: string, yes: boolean) => {
    set({ requests: requests.filter((r) => r !== id) });
    if (yes) router.push({ pathname: '/chat', params: { who: 'p1', name: REQUESTS[id].name.join('|') } });
  };
  return (
    <Screen>
      <Row style={{ justifyContent: 'space-between' }}>
        <Row gap={10}><Btn icon="back" label={tr('Back', 'رجوع')} onPress={back} /><H1>{tr('Messages', 'الرسائل')}</H1></Row>
        <Btn icon="plus" label={tr('New message', 'رسالة جديدة')} onPress={() => router.push('/crew')} />
      </Row>
      <View style={{ marginTop: 16 }}>
        <Seg items={[tr('Buddies', 'أصحاب'), tr('Crews', 'شلل'), requests.length ? tr(`Requests · ${requests.length}`, `طلبات · ${requests.length}`) : tr('Requests', 'طلبات')]} value={tab} onChange={setTab} />
      </View>
      {tab < 2 ? (
        <View style={{ marginTop: 8 }}>
          {list.map((t) => {
            const p = person(t.who);
            return (
              <View key={t.id}>
                <Press onPress={() => router.push({ pathname: '/chat', params: { who: t.who, group: t.group ? '1' : '' } })} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12 }}>
                  {t.group
                    ? <View style={{ width: 52, height: 52, borderRadius: 18, backgroundColor: BLUE, alignItems: 'center', justifyContent: 'center' }}><SportIcon id="padel" size={26} color="#FFFFFF" /></View>
                    : <Avatar size={52} tone={p.tone} />}
                  <Col gap={2} style={{ flex: 1, minWidth: 0 }}>
                    <Row style={{ justifyContent: 'space-between' }}><T size={16} w={600} style={{ flexShrink: 1 }} lines={1}>{t.name ? tr(...t.name) : tr(...p.name)}</T><Label>{tr(...t.time)}</Label></Row>
                    <Row style={{ justifyContent: 'space-between' }}><T size={14} sub lines={1} style={{ flex: 1 }}>{tr(...t.msg)}</T>{t.unread ? <GDot s={9} /> : null}</Row>
                  </Col>
                </Press>
                <Divider />
              </View>
            );
          })}
        </View>
      ) : (
        <View style={{ marginTop: 14, gap: 8 }}>
          {requests.map((id) => {
            const r = REQUESTS[id];
            return (
              <Card key={id} radius={26} style={{ gap: 12 }}>
                <Row gap={12}><Avatar size={48} tone={r.tone} /><Col gap={0} style={{ flex: 1 }}><T size={16} w={600}>{tr(...r.name)}</T><Label>{tr(...r.sub)}</Label></Col></Row>
                <Row><Solid label={tr('Accept', 'موافق')} onPress={() => reply(id, true)} /><Ghost label={tr('Not now', 'مو الحين')} onPress={() => reply(id, false)} /></Row>
              </Card>
            );
          })}
          <T size={13} sub style={{ marginTop: 6 }}>{requests.length ? tr("They can't message you until you accept.", 'ما يقدرون يراسلونك إلا إذا وافقت.') : tr('No requests right now.', 'ما فيه طلبات الحين.')}</T>
        </View>
      )}
    </Screen>
  );
}
