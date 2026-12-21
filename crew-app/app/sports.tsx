import { View } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useL } from '@/store';
import { SportId, sport } from '@/data';
import { useTheme } from '@/theme';
import { Character, SPORT_CHAR } from '@/look';
import { H1, Press, T, TopBar, Screen } from '@/ui';

/** Soft card with the sport's character. Big cards put the name on the side, small ones underneath. */
function Panel({ id, big }: { id: SportId; big?: boolean }) {
  const { tr, rtl } = useL();
  const { c, dark } = useTheme();
  const s = sport(id);
  const ch = SPORT_CHAR[id] ?? 'joy';
  return (
    <Press label={tr(...s.name)} onPress={() => router.push({ pathname: '/sportlist', params: { sport: id } })}
      style={{ flex: big ? undefined : 1, height: big ? 100 : 94, borderRadius: big ? 28 : 24, overflow: 'hidden', backgroundColor: c.card }}>
      <LinearGradient colors={dark ? ['#1E1F24', '#141518'] : ['#FAFAFB', '#F1F1F4']} style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }} />
      {big ? (
        <View style={{ flex: 1, flexDirection: rtl ? 'row-reverse' : 'row', alignItems: 'center', paddingHorizontal: 18 }}>
          <View style={{ flex: 1, gap: 2 }}>
            <T size={22} w={600}>{tr(...s.name)}</T>
            <T size={12} sub>{tr('12 sessions tonight', '١٢ جلسة الليلة')}</T>
          </View>
          <Character name={ch} size={74} />
        </View>
      ) : (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2 }}>
          <Character name={ch} size={48} />
          <T size={13} w={600} align="center">{tr(...s.name)}</T>
        </View>
      )}
    </Press>
  );
}

const Pair = ({ a, b }: { a: SportId; b: SportId }) => (
  <View style={{ flexDirection: 'row', gap: 8 }}><Panel id={a} /><Panel id={b} /></View>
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
      <View style={{ marginTop: 16, gap: 8 }}>
        <Panel id="padel" big />
        <Pair a="football" b="gym" />
        <Pair a="running" b="basketball" />
        <Panel id="tennis" big />
        <Panel id="cycling" big />
      </View>
    </Screen>
  );
}
