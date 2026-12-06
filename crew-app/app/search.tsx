import type { ReactNode } from 'react';
import { useState } from 'react';
import { TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useL } from '@/store';
import { GYMS, PEOPLE } from '@/data';
import { useTheme } from '@/theme';
import { Icon, SportIcon } from '@/icons';
import { Avatar, back, Btn, Col, Divider, Label, Pill, Press, Row, Screen, T, useType } from '@/ui';

export default function Search() {
  const { tr } = useL();
  const { c } = useTheme();
  const type = useType();
  const [q, setQ] = useState('');
  const [f, setF] = useState(0);
  const m = (b: [string, string]) => !q || b.some((x) => x.toLowerCase().includes(q.toLowerCase()));
  const gyms = GYMS.filter(m);
  const people = PEOPLE.filter((p) => m(p.name) || m(p.sports) || m(p.gym));
  const item = (key: string, left: ReactNode, title: string, sub: string, onPress: () => void) => (
    <View key={key}>
      <Press onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10 }}>
        {left}
        <Col gap={0} style={{ flex: 1 }}><T size={16} w={600}>{title}</T><Label>{sub}</Label></Col>
        <Icon name="next" color={c.sub} />
      </Press>
      <Divider />
    </View>
  );
  return (
    <Screen>
      <Row>
        <Btn icon="back" label={tr('Back', 'رجوع')} onPress={back} />
        <Row style={{ flex: 1, borderRadius: 999, backgroundColor: c.card, borderWidth: 2, borderColor: c.ink, paddingHorizontal: 14 }}>
          <Icon name="search" color={c.ink} />
          <TextInput value={q} onChangeText={setQ} autoFocus placeholder={tr('Name, gym or crew code', 'اسم، نادي أو كود شلّة')} placeholderTextColor={c.sub} style={[type(16), { flex: 1, color: c.ink, paddingVertical: 11 }]} />
        </Row>
      </Row>
      <Row wrap style={{ marginTop: 14 }}>
        {[tr('All', 'الكل'), tr('People', 'أشخاص'), tr('Gyms & courts', 'نوادي وملاعب')].map((x, i) => <Pill key={i} label={x} on={f === i} onPress={() => setF(i)} />)}
      </Row>
      {f !== 1 && gyms.length ? (
        <View style={{ marginTop: 16 }}>
          <Label>{tr('Gyms', 'النوادي')}</Label>
          {gyms.map((g, i) => item(`g${i}`, <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: c.btn, alignItems: 'center', justifyContent: 'center' }}><SportIcon id="gym" size={24} color="#FFFFFF" /></View>,
            tr(...g), tr(`${38 - i * 9} members on Crew`, `${38 - i * 9} عضو في كرو`), () => router.push('/venue')))}
        </View>
      ) : null}
      {f !== 2 ? (
        <View style={{ marginTop: 16 }}>
          <Label>{tr('People', 'أشخاص')}</Label>
          {people.map((p) => item(p.id, <Avatar size={44} tone={p.tone} />, tr(...p.name), `${tr(...p.sports)} · ${tr(...p.km)}`, () => router.push({ pathname: '/buddy', params: { id: p.id } })))}
          {!people.length ? <T sub style={{ marginTop: 16 }}>{tr('No one found. Try a gym name.', 'ما لقينا أحد. جرّب اسم نادي.')}</T> : null}
        </View>
      ) : null}
    </Screen>
  );
}
