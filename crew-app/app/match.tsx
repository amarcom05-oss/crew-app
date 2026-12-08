import { useState } from 'react';
import { View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useApp, useL } from '@/store';
import { PEOPLE } from '@/data';
import { More } from '@/icons';
import { Btn, GDot, Num, Row, Screen, T, Tile } from '@/ui';
import PersonCard from '@/screens/PersonCard';

export default function Match() {
  const { tr } = useL();
  const blocked = useApp((s) => s.blocked);
  const people = PEOPLE.filter((p) => !blocked.includes(p.id));
  const { i } = useLocalSearchParams<{ i?: string }>();
  const [idx, setIdx] = useState(Number(i ?? 0) % Math.max(1, people.length));
  const p = people[idx] ?? PEOPLE[0];
  const toAr = (n: number) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);

  return (
    <Screen>
      <Row style={{ justifyContent: 'space-between' }}>
        <Btn icon="back" label={tr('Back', 'رجوع')} onPress={() => router.back()} />
        <T size={12} sub>{tr(`${idx + 1} / ${people.length}`, `${toAr(idx + 1)} من ${toAr(people.length)}`)}</T>
      </Row>
      <View style={{ marginTop: 12 }}>
        <PersonCard
          person={p}
          onOpen={() => router.push({ pathname: '/buddy', params: { id: p.id } })}
          actions={[
            { icon: 'chat', label: tr('Message', 'رسالة'), onPress: () => router.push({ pathname: '/chat', params: { who: p.id } }) },
            { icon: 'x', label: tr('Skip', 'تخطّي'), onPress: () => setIdx((idx + 1) % people.length) },
            { icon: <More color="#FFFFFF" />, label: tr('More', 'المزيد'), onPress: () => router.push({ pathname: '/report', params: { id: p.id } }) },
          ]}
        />
      </View>
      <Row wrap style={{ marginTop: 12 }}>
        <Tile label={tr('Shows up', 'يلتزم')}><Row><Num v={`${p.showsUp}%`} /><GDot /></Row></Tile>
        <Tile label={tr('Usually', 'عادةً')}><Num v={tr(...p.usually)} size={20} /></Tile>
        <Tile label={tr('Sessions', 'الجلسات')}><Num v={String(p.sessions)} /></Tile>
      </Row>
    </Screen>
  );
}
