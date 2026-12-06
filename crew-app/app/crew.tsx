import { useState } from 'react';
import { TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useApp, useL } from '@/store';
import { person } from '@/data';
import { GREEN, useTheme } from '@/theme';
import { Icon } from '@/icons';
import { Avatar, Btn, Col, CTA, Divider, Label, Press, Row, Screen, T, TopBar, useType } from '@/ui';

export default function Crew() {
  const { tr } = useL();
  const { c } = useTheme();
  const type = useType();
  const crew = useApp((s) => s.crew);
  const [q, setQ] = useState('');
  const list = crew.map(person).filter((p) => !q || p.name.some((n) => n.toLowerCase().includes(q.toLowerCase())));
  return (
    <Screen footer={<CTA label={tr('Invite to Crew', 'ادعُ أحد لكرو')} onPress={() => router.push('/qr')} />}>
      <TopBar title={tr('Your crew', 'شلّتك')} right={<Btn icon="plus" label={tr('Invite', 'دعوة')} onPress={() => router.push('/qr')} />} />
      <Row style={{ marginTop: 14, paddingHorizontal: 16, borderRadius: 999, backgroundColor: c.card }}>
        <Icon name="search" color={c.sub} />
        <TextInput value={q} onChangeText={setQ} placeholder={tr('Search your crew', 'دوّر في شلّتك')} placeholderTextColor={c.sub} style={[type(15), { flex: 1, color: c.ink, paddingVertical: 12 }]} />
      </Row>
      <View style={{ marginTop: 10 }}>
        {list.map((p) => (
          <View key={p.id}>
            <Row gap={12} style={{ paddingVertical: 10 }}>
              <Press label={tr(...p.name)} onPress={() => router.push({ pathname: '/buddy', params: { id: p.id } })} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View>
                  <Avatar size={48} tone={p.tone} />
                  {p.online ? <View style={{ position: 'absolute', end: 0, bottom: 0, width: 14, height: 14, borderRadius: 7, backgroundColor: GREEN, borderWidth: 3, borderColor: c.bg }} /> : null}
                </View>
                <Col gap={0} style={{ flex: 1 }}><T size={16} w={600}>{tr(...p.name)}</T><Label>{tr(...p.sports)}</Label></Col>
              </Press>
              <Btn icon="chat" label={tr('Message', 'رسالة')} size={42} solid={false} onPress={() => router.push({ pathname: '/chat', params: { who: p.id } })} />
            </Row>
            <Divider />
          </View>
        ))}
        {!list.length ? <T sub align="center" style={{ marginTop: 30 }}>{tr('No one by that name', 'ما فيه أحد بهالاسم')}</T> : null}
      </View>
    </Screen>
  );
}
