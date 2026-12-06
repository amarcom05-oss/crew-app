import { Image, View } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useL } from '@/store';
import { SportId, sport } from '@/data';
import { SportIcon } from '@/icons';
import { H1, Press, Screen, T, TopBar } from '@/ui';

/** Photo panel with a thin line icon and the sport name in the middle, poster style. */
function Panel({ id, h, big }: { id: SportId; h: number; big?: boolean }) {
  const { tr, rtl } = useL();
  const s = sport(id);
  return (
    <Press label={tr(...s.name)} onPress={() => router.push({ pathname: '/sportlist', params: { sport: id } })} style={{ flex: 1, height: h, borderRadius: big ? 34 : 28, overflow: 'hidden', backgroundColor: s.color }}>
      <Image source={s.img} style={{ position: 'absolute', width: '100%', height: '100%' }} resizeMode="cover" />
      <LinearGradient colors={['rgba(0,0,0,0.05)', 'rgba(0,0,0,0.35)']} style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }} />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: big ? 10 : 6 }}>
        <SportIcon id={id} size={big ? 52 : 32} color="#FFFFFF" thin />
        <T size={big ? 28 : 17} color="#FFFFFF" align="center" style={{ letterSpacing: rtl ? 0 : big ? 1.5 : 1, textShadowColor: 'rgba(0,0,0,0.35)', textShadowRadius: 10 }}>
          {rtl ? tr(...s.name) : s.name[0].toUpperCase()}
        </T>
      </View>
    </Press>
  );
}

const Pair = ({ a, b }: { a: SportId; b: SportId }) => (
  <View style={{ flexDirection: 'row', gap: 10 }}><Panel id={a} h={170} /><Panel id={b} h={170} /></View>
);

export default function Sports() {
  const { tr } = useL();
  return (
    <Screen>
      <TopBar />
      <View style={{ marginTop: 10, gap: 4 }}>
        <T size={12} sub>{tr('PICK YOUR GAME', 'اختر لعبتك')}</T>
        <H1>{tr('What are we\nplaying tonight?', 'وش نلعب\nالليلة؟')}</H1>
      </View>
      <View style={{ marginTop: 16, gap: 10 }}>
        <View style={{ flexDirection: 'row' }}><Panel id="padel" h={250} big /></View>
        <Pair a="football" b="gym" />
        <Pair a="running" b="basketball" />
        <View style={{ flexDirection: 'row' }}><Panel id="tennis" h={200} big /></View>
        <Pair a="volleyball" b="cycling" />
        <Pair a="hiking" b="pingpong" />
        <View style={{ flexDirection: 'row' }}><Panel id="stretch" h={200} big /></View>
      </View>
    </Screen>
  );
}
