import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import { useApp, useL } from '@/store';
import { FEED, person, sport } from '@/data';
import { LIME, R, useTheme } from '@/theme';
import { More, SportIcon } from '@/icons';
import { Avatar, Btn, Card, Col, Court, GDot, H1, Label, Num, Press, Row, Screen, T } from '@/ui';

export default function Feed() {
  const { tr, rtl } = useL();
  const { c } = useTheme();
  const { liked, toggle, posts, name } = useApp();

  const story = (label: string, node: ReactNode, seen = false, onPress = () => router.push('/story')) => (
    <Press key={label} label={label} onPress={onPress} style={{ alignItems: 'center', gap: 6, width: 72 }}>
      {node}
      <T size={12} color={seen ? c.sub : c.ink} align="center" lines={1}>{label}</T>
    </Press>
  );
  const ring = (id: string, color = LIME) => (
    <View style={{ padding: 3, borderRadius: 40, borderWidth: 2, borderColor: color }}><Avatar size={54} tone={person(id).tone} /></View>
  );

  return (
    <Screen tab>
      <Row style={{ justifyContent: 'space-between' }}>
        <H1>{tr('Feed', 'المجتمع')}</H1>
        <Row>
          <Btn icon="chat" label={tr('Messages', 'الرسائل')} solid={false} onPress={() => router.push('/inbox')} />
          <Btn icon="plus" label={tr('New post', 'منشور جديد')} onPress={() => router.push('/newpost')} />
        </Row>
      </Row>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -16, marginTop: 16 }} contentContainerStyle={{ paddingHorizontal: 16, gap: 10 }}>
        {story(tr('You', 'أنت'), <View><Avatar size={64} /><View style={{ position: 'absolute', end: -2, bottom: -2, width: 24, height: 24, borderRadius: 12, backgroundColor: c.btn, borderWidth: 3, borderColor: c.bg, alignItems: 'center', justifyContent: 'center' }}><T size={14} w={600} color="#FFFFFF" align="center" style={{ lineHeight: 16 }}>+</T></View></View>, false, () => router.push('/newpost'))}
        {story(tr('Padel crew', 'شلّة البادل'), ring('p2', '#2F6FD6'))}
        {story(tr('Faisal', 'فيصل'), ring('p1'))}
        {story(tr('Nawaf', 'نواف'), ring('p2'))}
        {story(tr('Yazeed', 'يزيد'), <View style={{ padding: 3 }}><Avatar size={58} tone={person('p4').tone} /></View>, true)}
      </ScrollView>

      {posts.map((p) => (
        <Card key={p.id} radius={R.lg} style={{ marginTop: 10, gap: 10, padding: 14 }}>
          <Row gap={10}><Avatar size={40} /><Col gap={0} style={{ flex: 1 }}><T size={15} w={600}>{name || tr('You', 'أنت')}</T><Label>{tr('Just now', 'الحين')}</Label></Col></Row>
          <Row gap={10}><SportIcon id={p.sport} size={22} color={c.ink} /><T size={16} style={{ flex: 1 }}>{p.text}</T></Row>
        </Card>
      ))}

      {FEED.map((f) => {
        const who = person(f.who);
        const on = liked.includes(f.id);
        return (
          <Card key={f.id} radius={R.lg} style={{ marginTop: 10, gap: 14, padding: 14 }}>
            <Row gap={10}>
              <Press label={tr(...who.name)} onPress={() => router.push({ pathname: '/buddy', params: { id: who.id } })}><Avatar size={40} tone={who.tone} /></Press>
              <Col gap={0} style={{ flex: 1 }}><T size={15} w={600}>{tr(...who.name)}</T><Label>{tr(...f.where)}</Label></Col>
              <Btn icon={<More color={c.ink} />} label={tr('Options', 'خيارات')} size={40} solid={false} onPress={() => router.push({ pathname: '/report', params: { id: who.id } })} />
            </Row>
            {f.kind === 'score' ? (
              <Row gap={16}>
                <Court w={116} h={72} />
                <Col gap={4} style={{ flex: 1 }}>
                  <Label>{tr(...f.title)}</Label>
                  <T size={30} w={600} align={rtl ? 'right' : 'left'} style={{ writingDirection: 'ltr' }}>{f.big}</T>
                  <Label>{tr(...f.sub)}</Label>
                </Col>
              </Row>
            ) : (
              <Row gap={12}><SportIcon id="running" size={30} color={sport('running').color} /><Num v={f.big} u={tr(...f.sub)} size={30} /></Row>
            )}
            <Row gap={18}>
              <Press label={tr('Respect', 'إعجاب')} onPress={() => toggle('liked', f.id)}>
                <Row gap={6}><GDot s={8} c={on ? LIME : c.sub} /><T size={13} color={on ? c.ink : c.sub} w={on ? 600 : 400}>{tr(`${f.likes + (on ? 1 : 0)} respect`, `${f.likes + (on ? 1 : 0)} إعجاب`)}</T></Row>
              </Press>
              <Press label={tr('Comments', 'التعليقات')} onPress={() => router.push('/comments')}><T size={13} sub>{tr(`${f.comments} comments`, `${f.comments} تعليق`)}</T></Press>
            </Row>
          </Card>
        );
      })}
    </Screen>
  );
}
