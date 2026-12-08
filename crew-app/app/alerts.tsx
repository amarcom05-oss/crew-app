import type { ReactNode } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { useL } from '@/store';
import { NOTICES, person } from '@/data';
import { BLUE, LIME, useTheme } from '@/theme';
import { Icon, SportIcon } from '@/icons';
import { Avatar, Col, Divider, GDot, Label, Press, Rich, Row, Screen, Solid, Ghost, TopBar } from '@/ui';

export default function Alerts() {
  const { tr } = useL();
  const { c } = useTheme();
  const sq = (node: ReactNode, color: string) => <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: color, alignItems: 'center', justifyContent: 'center' }}>{node}</View>;
  const icon = (n: (typeof NOTICES)[number]) =>
    n.kind === 'padel' ? sq(<SportIcon id="padel" size={22} color="#FFFFFF" />, BLUE)
      : n.kind === 'split' ? sq(<GDot c="#141414" s={12} />, LIME)
        : n.kind === 'streak' ? sq(<Icon name="bolt" color="#FFFFFF" />, '#FF9F0A')
          : <Avatar size={44} tone={person(n.who).tone} />;
  const go = (n: (typeof NOTICES)[number]) =>
    n.kind === 'padel' ? router.push({ pathname: '/session', params: { id: 's1' } })
      : n.kind === 'split' ? router.push('/split')
        : n.kind === 'streak' ? router.push('/streak')
          : router.push({ pathname: '/buddy', params: { id: n.who } });

  const section = (today: boolean) => (
    <View style={{ marginTop: today ? 16 : 22 }}>
      <Label>{today ? tr('Today', 'اليوم') : tr('Earlier', 'سابقًا')}</Label>
      {NOTICES.filter((n) => n.today === today).map((n) => (
        <View key={n.id}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingVertical: 12 }}>
            <Press onPress={() => go(n)} label={tr('Open', 'افتح')}>{icon(n)}</Press>
            <Col gap={6} style={{ flex: 1 }}>
              <Press onPress={() => go(n)}><Rich text={tr(...n.text)} /></Press>
              <Label>{tr(...n.ago)}</Label>
              {n.kind === 'invite' ? (
                <Row>
                  <Solid label={tr('Accept', 'موافق')} style={{ flex: 0, paddingHorizontal: 18 }} onPress={() => router.push({ pathname: '/booked', params: { id: 's5' } })} />
                  <Ghost label={tr('Later', 'بعدين')} style={{ flex: 0, paddingHorizontal: 18, backgroundColor: c.card, borderWidth: 0 }} onPress={() => router.push({ pathname: '/chat', params: { who: 'p1' } })} />
                </Row>
              ) : null}
            </Col>
          </View>
          <Divider />
        </View>
      ))}
    </View>
  );
  return (
    <Screen>
      <TopBar title={tr('Notifications', 'التنبيهات')} />
      {section(true)}
      {section(false)}
    </Screen>
  );
}
