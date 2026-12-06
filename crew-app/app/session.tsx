import { useState } from 'react';
import { Share, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useApp, useL } from '@/store';
import { DAYS, LEVELS, openById, OpenSession, person, sport, TIMES, VENUES } from '@/data';
import { useTheme } from '@/theme';
import { Icon, SportIcon } from '@/icons';
import { Btn, Card, Col, Court, CTA, H1, Label, Num, Row, Screen, Seg, Slots, T, TopBar } from '@/ui';

export default function Session() {
  const { tr } = useL();
  const { c } = useTheme();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { joined, toggle, hosted, set, name } = useApp();
  const mineH = hosted.find((h) => h.id === id);
  const s: OpenSession = mineH
    ? { id: mineH.id, sport: mineH.sport, time: [`${TIMES[mineH.time][0]} · 90 min`, `${TIMES[mineH.time][1]} · ٩٠ دقيقة`], where: VENUES[mineH.venue].name, filled: 0, size: mineH.players, level: LEVELS[mineH.level], host: 'me', price: ['Split at the desk', 'الدفع عند الاستقبال'] }
    : openById(id ?? 's1');
  const sp = sport(s.sport);
  const host = mineH ? { name: [name || 'you', name || 'أنت'] as [string, string] } : person(s.host);
  const isIn = !!mineH || joined.includes(s.id);
  const day = mineH ? DAYS[mineH.day] : DAYS[0];
  const [side, setSide] = useState(0);
  const filled = s.filled + (isIn ? 1 : 0);
  const full = filled >= s.size;
  const notes: [string, string][] = [
    [`Booked under ${host.name[0]}, pay at the desk.`, `محجوز باسم ${host.name[1]}، والدفع عند الاستقبال.`],
    ['If it rains we move indoors.', 'إذا مطرت نروح للملعب الداخلي.'],
    ['Cancel 3h before or your share still counts.', 'إذا بتعتذر، اعتذر قبل ٣ ساعات وإلا تنحسب عليك حصتك.'],
  ];
  return (
    <Screen footer={mineH
      ? <CTA label={tr('Invite your crew', 'ادعُ شلّتك')} onPress={() => Share.share({ message: tr(`${sp.name[0]} ${day[0]} ${s.time[0]} — join me on Crew`, `${sp.name[1]} ${day[1]} ${s.time[1]} — انضم لي في كرو`) })} secondary={tr('Cancel session', 'ألغِ الجلسة')} onSecondary={() => { set({ hosted: hosted.filter((h) => h.id !== mineH.id) }); router.navigate('/home'); }} />
      : isIn
      ? <CTA label={tr('Leave session', 'انسحب من الجلسة')} dot={false} danger onPress={() => toggle('joined', s.id)} secondary={tr('Session over? Rate it', 'خلصت الجلسة؟ قيّمها')} onSecondary={() => router.push({ pathname: '/done', params: { id: s.id } })} />
      : <CTA label={full ? tr('Session is full', 'الجلسة مكتملة') : s.size - filled === 1 ? tr('Take the last spot', 'احجز آخر مكان') : tr('Join session', 'انضم للجلسة')} disabled={full} onPress={() => router.push({ pathname: '/booked', params: { id: s.id } })} />}>
      <TopBar right={<Btn icon="share" label={tr('Share', 'مشاركة')} solid={false} onPress={() => Share.share({ message: tr(`${sp.name[0]} tonight ${s.time[0]} — join on Crew`, `${sp.name[1]} الليلة ${s.time[1]} — انضم في كرو`) })} />} />
      <View style={{ marginTop: 10 }}>
        <H1>{tr(...sp.name)}</H1>
        <T size={14} sub>{tr(...s.where)}</T>
      </View>
      <View style={{ marginTop: 16, alignItems: 'center' }}>
        {s.sport === 'padel' || s.sport === 'tennis'
          ? <Court w={300} h={160} color={sp.color} />
          : <View style={{ width: 300, height: 160, borderRadius: 24, backgroundColor: sp.color, alignItems: 'center', justifyContent: 'center' }}><SportIcon id={s.sport} size={72} color="#FFFFFF" thin /></View>}
      </View>
      <View style={{ marginTop: 16, gap: 8 }}>
        <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Col gap={2} style={{ flex: 1 }}><T size={21} w={600}>{`${tr(...day)} · ${tr(...s.time).split(' · ')[0]}`}</T><Label>{`${tr(...s.time).split(' · ')[1] ?? ''} · ${tr(...s.price)}`}</Label></Col>
          <Btn icon="pin" label={tr('Location', 'الموقع')} size={44} onPress={() => router.push('/venue')} />
        </Card>
        <Row style={{ alignItems: 'stretch' }}>
          <Card dark style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Num v={`${filled}/${s.size}`} color="#FFFFFF" />
            <Slots f={filled} n={s.size} color={sp.color} />
          </Card>
          {s.sport === 'padel' ? (
            <Card style={{ flex: 1, gap: 8, paddingVertical: 10 }}>
              <Label>{tr('Your side', 'جهتك')}</Label>
              <Seg items={[tr('Left', 'يسار'), tr('Right', 'يمين')]} value={side} onChange={setSide} />
            </Card>
          ) : (
            <Card style={{ flex: 1, gap: 4 }}><Label>{tr('Level', 'المستوى')}</Label><T size={17} w={600}>{tr(...s.level)}</T></Card>
          )}
        </Row>
        <Card style={{ gap: 8 }}>
          <Row style={{ justifyContent: 'space-between' }}><T size={15} w={600}>{tr('Good to know', 'معلومات مهمة')}</T><Label>{tr(`from ${host.name[0]}`, `من ${host.name[1]}`)}</Label></Row>
          {notes.map((n, i) => <Row key={i} gap={8} style={{ alignItems: 'flex-start' }}><View style={{ paddingTop: 3 }}><Icon name="info" size={16} color={c.sub} /></View><T size={14} style={{ flex: 1 }}>{tr(...n)}</T></Row>)}
        </Card>
      </View>
    </Screen>
  );
}
