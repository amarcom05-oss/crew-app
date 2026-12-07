import { useState } from 'react';
import { Share, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useApp, useL } from '@/store';
import { DAYS, LEVELS, openById, OpenSession, sport, TIMES, VENUES } from '@/data';
import { useTheme } from '@/theme';
import { Icon } from '@/icons';
import { clock24, SPECS, spotsOf, SportField } from '@/sports';
import { Btn, Card, Col, CTA, GDot, H1, Label, Num, Pill, Row, Screen, Seg, Slots, T, TopBar } from '@/ui';

export default function Session() {
  const { tr } = useL();
  const { c, dark } = useTheme();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { joined, toggle, hosted, set, spots } = useApp();

  const mineH = hosted.find((h) => h.id === id);
  const s: OpenSession = mineH
    ? { id: mineH.id, sport: mineH.sport, day: DAYS[mineH.day], time: [`${TIMES[mineH.time][0]} · 90 min`, `${TIMES[mineH.time][1]} · ٩٠ دقيقة`], where: VENUES[mineH.venue].name, filled: 0, size: mineH.players, level: LEVELS[mineH.level], host: 'me', price: ['Pay at the desk', 'الدفع عند الاستقبال'] }
    : openById(id ?? 's1');
  const sp = sport(s.sport);
  const spec = SPECS[s.sport];
  const isIn = !!mineH || joined.includes(s.id);
  const locked = isIn && !mineH; // booked: leave first to move spots
  const open = spotsOf(spec);
  const acc = spec.acc === '#FFFFFF' ? sp.color : spec.acc;

  const [sel, setSel] = useState<number>(spots[s.id] ?? open[0] ?? -1);
  const [role, setRole] = useState<number>(spec.pick ? spec.pins[sel]?.role ?? spec.pick.def : 0);
  const filled = Math.min(s.size, s.filled + (isIn ? 1 : 0));
  const full = !isIn && s.filled >= s.size;
  const [when, dur] = tr(...s.time).split(' · ');

  const pickSpot = (i: number) => {
    if (locked) return;
    setSel(i);
    const r = spec.pins[i]?.role;
    if (r != null && spec.pick) setRole(r);
  };
  const pickRole = (r: number) => {
    setRole(r);
    const i = spec.pins.findIndex((p, k) => p.kind === 'spot' && p.role === r && open.includes(k));
    if (i >= 0 && !locked) setSel(i);
  };
  const book = () => {
    set({ spots: { ...spots, [s.id]: sel } });
    router.push({ pathname: '/booked', params: { id: s.id } });
  };
  const share = () => Share.share({ message: tr(`${sp.name[0]} ${s.day[0]} ${s.time[0]} — join on Crew`, `${sp.name[1]} ${s.day[1]} ${s.time[1]} — انضم في كرو`) });
  const badge = spec.pick && !spec.pick.seg ? tr(...spec.pick.codes[role]) : spec.code;

  const footer = mineH
    ? <CTA label={tr('Invite your crew', 'ادعُ شلّتك')} onPress={share} secondary={tr('Cancel session', 'ألغِ الجلسة')} onSecondary={() => { set({ hosted: hosted.filter((h) => h.id !== mineH.id) }); router.navigate('/home'); }} />
    : isIn
      ? <CTA label={tr('Leave session', 'انسحب من الجلسة')} dot={false} danger onPress={() => toggle('joined', s.id)} secondary={tr('Session over? Rate it', 'خلصت الجلسة؟ قيّمها')} onSecondary={() => router.push({ pathname: '/done', params: { id: s.id } })} />
      : <CTA label={full ? tr('Session is full', 'الجلسة مكتملة') : tr(...spec.cta)} disabled={full} onPress={book} />;

  const clock = clock24(s.time[0]);
  return (
    <Screen footer={footer} bg={dark ? spec.deep : c.bg}>
      <TopBar right={
        <Row>
          {clock ? (
            <Row gap={8} style={{ paddingVertical: 8, paddingHorizontal: 14, borderRadius: 999, backgroundColor: c.card }}>
              <GDot c={acc} s={7} /><T size={13} w={500} style={{ writingDirection: 'ltr' }}>{clock}</T>
            </Row>
          ) : null}
          <Btn icon="share" label={tr('Share', 'مشاركة')} solid={false} onPress={share} />
        </Row>
      } />
      <View style={{ marginTop: 12 }}>
        <H1>{tr(...sp.name)}</H1>
        <T size={14} sub>{tr(...s.where)}</T>
      </View>

      <View style={{ marginTop: 10 }}>
        <SportField id={s.sport} sel={sel} onPick={pickSpot} joined={isIn} badge={badge} />
        {!isIn && open.length > 1 ? <T size={12} sub align="center">{tr('Tap a free spot to take it', 'اضغط على مكان فاضي عشان تاخذه')}</T> : null}
      </View>

      <View style={{ marginTop: 10, gap: 8 }}>
        <Card radius={26} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Col gap={2} style={{ flex: 1 }}>
            <T size={22} w={600}>{`${tr(...s.day)} · ${when}`}</T>
            <Label>{[dur, tr(...s.price)].filter(Boolean).join(' · ')}</Label>
          </Col>
          <Btn icon="pin" label={tr('Location', 'الموقع')} size={44} onPress={() => router.push('/venue')} />
        </Card>

        {spec.pick ? (
          <Card radius={26} style={{ gap: 10 }}>
            <Col gap={2}>
              <Label>{tr(...spec.pick.label)}</Label>
              <T size={24} w={600}>{tr(...(spec.pick.names[role] ?? spec.pick.names[0]))}</T>
            </Col>
            {spec.pick.seg
              ? <Seg items={spec.pick.codes.map((x) => tr(...x))} value={role} onChange={pickRole} />
              : <Row wrap gap={6}>{spec.pick.codes.map((x, i) => <Pill key={i} label={tr(...x)} on={role === i} onPress={() => pickRole(i)} style={role === i ? undefined : { backgroundColor: c.card2 }} />)}</Row>}
          </Card>
        ) : null}

        <Row wrap style={{ alignItems: 'stretch' }}>
          <Card dark radius={26} style={{ flexGrow: 1, flexDirection: 'row', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            <Num v={`${filled}/${s.size}`} u={tr('in', 'منضم')} color="#FFFFFF" size={28} />
            <View style={{ maxWidth: 200 }}><Slots f={filled} n={s.size} color={acc} /></View>
          </Card>
          {(spec.tiles ?? []).map((t, i) => (
            <Card key={i} dark={t.dark} radius={26} style={{ flexGrow: 1, gap: 4 }}>
              <T size={12} color={t.dark ? '#98989D' : c.sub}>{tr(...t.label)}</T>
              <Num v={t.v} u={t.u ? tr(...t.u).trim() : undefined} color={t.dark ? '#FFFFFF' : undefined} />
            </Card>
          ))}
        </Row>

        <Row wrap>
          <Pill label={tr(...s.level)} />
          {spec.facts.map((f, i) => <Pill key={i} label={tr(...f)} />)}
        </Row>

        <Card radius={26} style={{ gap: 10, padding: 16 }}>
          <Row style={{ justifyContent: 'space-between' }}>
            <T size={15} w={600}>{tr('Good to know', 'معلومات مهمة')}</T>
            <Label>{mineH ? tr('from you', 'منك') : tr(`from ${spec.notes.who[0]}`, `من ${spec.notes.who[1]}`)}</Label>
          </Row>
          {(mineH && mineH.note ? [[mineH.note, mineH.note] as [string, string]] : spec.notes.lines).map((n, i) => (
            <Row key={i} gap={10} style={{ alignItems: 'flex-start' }}>
              <View style={{ paddingTop: 3 }}><Icon name="info" size={16} color={c.sub} /></View>
              <T size={14} style={{ flex: 1 }}>{tr(...n)}</T>
            </Row>
          ))}
        </Card>
      </View>
    </Screen>
  );
}
