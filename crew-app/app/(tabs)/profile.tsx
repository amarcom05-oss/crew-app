import { Image, View } from 'react-native';
import { router } from 'expo-router';
import { useApp, useL } from '@/store';
import { GYMS, sport } from '@/data';
import { GREEN, useTheme } from '@/theme';
import { Icon, SportIcon } from '@/icons';
import { Avatar, Btn, Col, GDot, Group, H1, Line, Num, Pill, Row, Screen, T, Tile } from '@/ui';

export default function Profile() {
  const { tr } = useL();
  const { c } = useTheme();
  const st = useApp();
  return (
    <Screen tab>
      <Row style={{ justifyContent: 'space-between' }}>
        <H1>{tr('Profile', 'حسابي')}</H1>
        <Btn icon="gear" label={tr('Settings', 'الإعدادات')} onPress={() => router.push('/settings')} />
      </Row>
      <Row gap={16} style={{ marginTop: 18 }}>
        <View>
          {st.selfie ? <Image source={{ uri: st.selfie }} style={{ width: 88, height: 88, borderRadius: 44 }} /> : <Avatar size={88} />}
          <View style={{ position: 'absolute', end: 0, bottom: 0, width: 28, height: 28, borderRadius: 14, backgroundColor: c.btn, borderWidth: 3, borderColor: c.bg, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="check" size={13} stroke={3} color="#FFFFFF" />
          </View>
        </View>
        <Col gap={4} style={{ flex: 1 }}>
          <T size={26} w={600}>{st.name || tr('Your name', 'اسمك')}</T>
          <T size={14} sub>{tr(...GYMS[st.gym])}</T>
          <Pill label={tr('Selfie verified', 'موثّق بالسيلفي')} icon={<GDot c={GREEN} s={7} />} style={{ paddingVertical: 4, paddingHorizontal: 10 }} />
        </Col>
      </Row>
      <Row wrap style={{ marginTop: 16 }}>
        <Tile label={tr('Sessions', 'الجلسات')}><Num v={String(31 + st.joined.length)} /></Tile>
        <Tile label={tr('Streak', 'متتالية')} onPress={() => router.push('/streak')}><Row><Num v={String(st.streak)} /><GDot /></Row></Tile>
        <Tile label={tr('Shows up', 'التزام')}><Num v="98%" /></Tile>
      </Row>
      <Row wrap style={{ marginTop: 10 }}>
        {st.sports.map((id) => <Pill key={id} label={tr(...sport(id).name)} icon={<SportIcon id={id} size={18} color={c.ink} />} />)}
      </Row>
      <View style={{ marginTop: 14 }}>
        <Group>
          <Line title={tr('My sessions', 'جلساتي')} sub={tr(`${1 + st.joined.length + st.hosted.length} upcoming`, `${1 + st.joined.length + st.hosted.length} قادمة`)} onPress={() => router.push('/mysessions')} />
          <Line title={tr('My crew', 'شلّتي')} sub={tr(`${st.crew.length} people`, `${st.crew.length} أشخاص`)} onPress={() => router.push('/crew')} />
          <Line title={tr('Notifications', 'التنبيهات')} onPress={() => router.push('/alerts')} />
          <Line title={tr('Edit profile', 'تعديل الملف')} onPress={() => router.push('/edit')} last />
        </Group>
      </View>
    </Screen>
  );
}
