import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Share, StyleSheet, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { CameraView, useCameraPermissions } from 'expo-camera';
import QRCode from 'react-native-qrcode-svg';
import { GYMS, MAIN, NAME, PEOPLE, known, person, SHORT, SPORT, SportId } from '@/data';
import { Icon } from '@/icons';
import { PREVIEW, useApp, useL } from '@/store';
import { useTheme } from '@/theme';
import { back, Chip, Cro, Dot, Fact, Field, Foot, Go, go, H, Line, Next, Num, Pop, Press, Round, Row, S, Screen, Sheet, SwRow, T, T2, TextBtn, useLoop, useStage, Who } from '@/kit';
import { Corners, Radar } from './start';

/* ================= Find: the ring ================= */
const KM: [SportId, string][] = [['padel', '0.4'], ['gym', '1.1'], ['running', '0.9'], ['football', '1.8'], ['swim', '0.6'], ['tennis', '2'], ['basketball', '1.3'], ['cycling', '2.4']];
export function Find() {
  const { tr, b, n } = useL(); const { c } = useTheme(); const sc = useStage(350); const spin = useLoop(48000);
  const turn = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }), un = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '-360deg'] });
  return (
    <Screen tab noBack bare gap={14}>
      <Press label={tr('Search', 'بحث')} onPress={() => go('/search')} style={{ minHeight: 52, borderRadius: 26, backgroundColor: c.card, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 20 }}><Icon name="find" size={20} color={c.sub} /><T sub>{tr('Name, gym or crew code', 'اسم، نادي أو كود شلّة')}</T></Press>
      <View style={{ marginTop: 8 }}><H size={34} align="center">{tr('Find your crew,', 'دوّر على شلّتك،')}</H><T size={tr('a', 'b') === 'a' ? 34 : 31} w={600} sub align="center">{tr('in one tap.', 'بضغطة وحدة.')}</T></View>
      <View style={{ width: 350 * sc, height: 390 * sc, alignSelf: 'center', direction: 'ltr' }}><View style={{ width: 350, height: 390, transformOrigin: 'top left', transform: [{ scale: sc }] }}>
        <View style={{ position: 'absolute', left: 5, top: 25 }}><Radar size={340} /></View>
        <Animated.View style={{ position: 'absolute', width: 350, height: 390, transform: [{ rotate: turn }] }}>
          {KM.map(([k, km], i) => { const a = ((i * 45 - 90) * Math.PI) / 180, w = i ? 66 : 80; return (
            <Animated.View key={k} style={{ position: 'absolute', left: 175 + 134 * Math.cos(a) - 48, top: 195 + 144 * Math.sin(a) - 54, width: 96, height: 108, justifyContent: 'center', transform: [{ rotate: un }] }}>
              <Press label={`${b(SPORT[k])} ${km}`} onPress={() => go('/match', { i: i % PEOPLE.length })} style={{ alignItems: 'center' }}><Cro k={k} size={w} still /><T2 size={14} align="center" style={{ lineHeight: 19 }}>{b(SHORT[k] ?? SPORT[k])}</T2><T size={14} sub align="center" style={{ lineHeight: 19 }}>{`${n(km)} ${tr('km', 'كم')}`}</T></Press>
            </Animated.View>); })}
        </Animated.View>
        <Press label={tr('Scan or share', 'امسح أو شارك')} onPress={() => go('/qr')} style={{ position: 'absolute', left: 121, top: 141, width: 108, height: 108, borderRadius: 40, backgroundColor: c.ink, alignItems: 'center', justifyContent: 'center', gap: 5 }}><Icon name="scan" size={34} color={c.bg} w={2.2} /><T2 size={14} align="center" color={c.bg}>{tr('Scan or share', 'امسح أو شارك')}</T2></Press>
      </View></View>
      <Row><Chip icon="ppl" size={15} label={tr('Clubs near you', 'نوادي قريبة')} onPress={() => go('/clubs')} style={{ flex: 1 }} /><Chip icon="cal" size={15} label={tr('Open games', 'ألعاب مفتوحة')} onPress={() => go('/sports')} style={{ flex: 1 }} /></Row>
    </Screen>
  );
}
export function Search() {
  const { tr, b, n } = useL(); const { blocked } = useApp(); const [q, setQ] = useState(''); const [f, setF] = useState(0);
  const m = (x: [string, string]) => !q || x.some((v) => v.toLowerCase().includes(q.toLowerCase()));
  const G = [{ k: 'gym', n: GYMS[0], m: 38 }, { k: 'padel', n: ['Al Malqa Courts', 'ملاعب الملقا'] as [string, string], m: 29 }, { k: 'gym', n: GYMS[1], m: 20 }, { k: 'gym', n: GYMS[2], m: 11 }].filter((g) => f !== 1 && m(g.n)), P = PEOPLE.filter((p) => f !== 2 && !blocked.includes(p.id) && (m(p.name) || m(p.does)));
  return <Screen gap={12} title={<View />} right={<View />} left={<Row gap={10} style={{ flex: 1 }}><Round icon="back" label={tr('Back', 'رجوع')} onPress={back} /><Field value={q} onChangeText={setQ} autoFocus placeholder={tr('Name, gym or crew code', 'اسم، نادي أو كود شلّة')} accessibilityLabel={tr('Search', 'بحث')} style={{ flex: 1, minWidth: 0, minHeight: 46 }} /></Row>}>
    <Row wrap>{[tr('All', 'الكل'), tr('People', 'أشخاص'), tr('Gyms & courts', 'نوادي وملاعب')].map((x, i) => <Chip key={i} label={x} on={f === i} onPress={() => setF(i)} />)}</Row>
    {G.length ? <S>{tr('Gyms & courts', 'النوادي والملاعب')}</S> : null}{G.map((g, i) => <Who key={i} k={g.k} size={70} t={b(g.n)} sub={`${n(g.m)} ${tr('members on cro', 'عضو في كرو')}`} right={<Next />} onPress={() => go('/venue', { look: 1 })} />)}
    {P.length ? <S style={{ marginTop: 8 }}>{tr('People', 'أشخاص')}</S> : null}{P.map((p) => <Who key={p.id} k={p.k} face size={74} t={b(p.name)} sub={`${b(p.does)}، ${n(p.km)} ${tr('km', 'كم')}`.replace('،', tr(',', '،'))} right={<Next />} onPress={() => go('/buddy', { id: p.id })} />)}
    {!G.length && !P.length ? <View style={{ alignItems: 'center', paddingTop: 40, gap: 6 }}><Cro k="padel" face mood="confused" size={170} /><H align="center">{tr('No one found', 'ما لقينا أحد')}</H><T sub align="center">{tr('Try a gym name.', 'جرّب اسم نادي.')}</T></View> : null}
  </Screen>;
}

/* ================= QR: my code, and scanning ================= */
function Beam({ h }: { h: number }) {
  const a = useLoop(1300, 0, true, Easing.inOut(Easing.quad));
  return <Animated.View pointerEvents="none" style={{ position: 'absolute', left: 20, right: 20, top: 18, transform: [{ translateY: a.interpolate({ inputRange: [0, 1], outputRange: [0, h - 40] }) }] }}><View style={{ height: 5, borderRadius: 3, overflow: 'hidden', boxShadow: '0px 0px 24px 6px rgba(69,214,196,0.55)' } as any}><LinearGradient colors={['#A47BFF', '#45D6C4']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={StyleSheet.absoluteFill} /></View></Animated.View>;
}
export function QR() {
  const { tr } = useL(); const { c } = useTheme(); const { name, code: mine, crew, toggle, set } = useApp(); const { scan, add } = useLocalSearchParams<{ scan?: string; add?: string }>();
  const [tab, setTab] = useState(scan ? 1 : 0); const [perm, ask] = useCameraPermissions(); const [hit, setHit] = useState<string | null>(null), [read, setRead] = useState(!!add); const done = useRef(false);
  const code = `CRO-${mine}`, who = hit ? person(hit) : null;
  const share = () => Share.share({ message: tr(`Add me on cro: ${code}`, `ضيفني في كرو: ${code}`) }).catch(() => {});
  const onScan = ({ data }: { data: string }) => {
    if (done.current || !/^(crew|cro):\/\/add\//.test(data)) return; done.current = true;
    // TODO(backend): look the code up. Until then only a sample person's code opens somebody.
    const p = PEOPLE.find((x) => data.toLowerCase().endsWith(`/${x.id}`)); if (!p) return setRead(true);
    if (!crew.includes(p.id)) toggle('crew', p.id); setHit(p.id);
  };
  useEffect(() => { if (tab && !read && perm && !perm.granted && perm.canAskAgain && perm.status === 'undetermined') ask(); }, [tab, read, !!perm]);
  // saves the code, for people who signed up before there was one
  useEffect(() => { set({ code: mine }); }, []);
  const again = () => { done.current = false; setHit(null); setRead(false); };
  return (
    <Screen title={tab ? tr('Scan', 'امسح') : tr('My code', 'كودي')} right={<Round icon="share" label={tr('Share', 'مشاركة')} onPress={share} />}
      footer={!tab ? <Go label={tr('Scan a friend’s code', 'امسح كود صاحبك')} onPress={() => setTab(1)} /> : who ? <Foot sub={tr('Scan another', 'امسح كود ثاني')} onSub={again}><Go k={who.k} label={tr('Open the profile', 'افتح الملف')} onPress={() => go('/buddy', { id: who.id })} /></Foot> : read ? <Go label={tr('Scan another', 'امسح كود ثاني')} onPress={again} /> : !perm?.granted ? <Go label={tr('Allow camera', 'اسمح بالكاميرا')} onPress={ask} /> : undefined}>
      <View style={{ direction: 'inherit' as any }}><SegQ v={tab} set={(i) => { setTab(i); again(); }} /></View>
      {!tab ? (
        <Pop style={{ alignItems: 'center' }}>
          <Cro k="padel" face mood="happy" size={118} />
          <View style={{ marginTop: -14, padding: 28, borderRadius: 46, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: c.edge }}><QRCode value={`crew://add/${code}`} size={196} color="#0E0E11" backgroundColor="#FFFFFF" ecl="M" /></View>
          <T2 size={22} align="center" style={{ marginTop: 14 }}>{name || tr('You', 'أنت')}</T2><T sub ltr align="center" style={{ letterSpacing: 2 }}>{code}</T><S align="center" style={{ marginTop: 10 }}>{PREVIEW ? tr('Friends will scan this to add you once cro opens to everyone.', 'أصحابك بيمسحونه ويضيفونك لما ينفتح كرو للكل.') : tr('Friends scan this at the gym to add you to their crew instantly.', 'خلّ أصحابك يمسحونه في النادي ويضيفونك لشلّتهم على طول.')}</S>
        </Pop>
      ) : (
        <View style={{ alignItems: 'center', gap: 20, marginTop: 10 }}>
          <Corners size={282}>{who ? <Pop><Cro k={who.k} face mood="happy" size={226} /></Pop> : read ? <Pop><Cro k="padel" face mood="listening" size={226} /></Pop> : perm?.granted ? <View style={{ width: 246, height: 246, borderRadius: 44, overflow: 'hidden', backgroundColor: c.card }}><CameraView style={StyleSheet.absoluteFill} facing="back" barcodeScannerSettings={{ barcodeTypes: ['qr'] }} onBarcodeScanned={onScan} /><Beam h={246} /></View> : <Cro k="add" size={170} />}</Corners>
          <View><H align="center">{who ? tr(`That’s ${who.name[0]}`, `هذا كود ${who.name[1]}`) : read ? tr('Code read', 'قرينا الكود') : perm?.granted ? tr('Point at the code', 'وجّه على الكود') : tr('cro needs the camera', 'نحتاج الكاميرا')}</H><T sub align="center" style={{ marginTop: 4 }}>{who ? tr('Added to your crew.', 'انضاف لشلّتك.') : read ? tr('Adding friends by code starts when cro opens to everyone.', 'إضافة الأصحاب بالكود تبدأ لما ينفتح كرو للكل.') : perm?.granted ? tr('Hold still for a second.', 'خلّك ثابت ثانية.') : tr('Only to scan a friend’s code.', 'بس عشان نمسح كود صاحبك.')}</T></View>
        </View>
      )}
    </Screen>
  );
}
import { Seg } from '@/kit';
const SegQ = ({ v, set }: { v: number; set: (i: number) => void }) => { const { tr } = useL(); return <Seg items={[tr('My code', 'كودي'), tr('Scan', 'امسح')]} value={v} onChange={set} />; };

/* ================= one person at a time ================= */
export function Match() {
  const { tr, b, n } = useL(); const { blocked } = useApp(); const list = PEOPLE.filter((p) => !blocked.includes(p.id)); const { i } = useLocalSearchParams<{ i?: string }>(); const [at, setAt] = useState(Number(i ?? 0)); const len = Math.max(1, list.length), p = list[at % len];
  const B3 = ({ icon, t, on, solid }: any) => <Press label={t} onPress={on} style={{ alignItems: 'center', gap: 6 }}><View pointerEvents="none"><Round icon={icon} label={t} size={64} solid={solid} /></View><T2 size={14} align="center">{t}</T2></Press>;
  if (!list.length) return <Screen><View style={{ alignItems: 'center', paddingTop: 40, gap: 6 }}><Cro k="padel" face mood="sleep" size={170} /><H align="center">{tr('No one left to show', 'ما بقى أحد')}</H></View></Screen>;
  return <Screen title={`${n((at % len) + 1)} ${tr('of', 'من')} ${n(len)}`} right={<Round icon="more" label={tr('More', 'المزيد')} onPress={() => go('/report', { id: p.id })} />} gap={22}>
    <Pop k={p.id} style={{ alignItems: 'center' }}><Cro key={p.id} k={p.k} face mood="listening" size={244} /></Pop>
    <View><Row gap={7} style={{ justifyContent: 'center' }}><Dot /><S>{tr('Selfie added', 'السيلفي مضاف')}</S></Row><H size={42} align="center">{`${b(p.name)}${tr(', ', '، ')}${n(p.age)}`}</H><T sub align="center">{`${b(p.gym)}${tr(', ', '، ')}${n(p.km)} ${tr('km', 'كم')}`}</T></View>
    <Row gap={4}><Fact align="center" size={29} v={`${n(p.showsUp)}%`} t={tr('shows up', 'يلتزم')} /><Fact align="center" size={29} v={b(p.usually)} t={tr('usually', 'عادةً')} /><Fact align="center" size={29} v={n(p.sessions)} t={tr('sessions', 'جلسة')} /></Row>
    <Row gap={34} style={{ justifyContent: 'center' }}><B3 icon="close" t={tr('Skip', 'تخطّي')} on={() => setAt(at + 1)} /><B3 icon="chat" solid t={tr('Message', 'رسالة')} on={() => go('/chat', { who: p.id })} /><B3 icon="me" t={tr('Profile', 'الملف')} on={() => go('/buddy', { id: p.id })} /></Row>
    {PREVIEW ? null : <S align="center">{tr('Photos unlock when you both say yes.', 'الصورة تبان إذا وافقتوا أنتم الثنين.')}</S>}
  </Screen>;
}
export function Buddy() {
  const { tr, b, n } = useL(); const { c } = useTheme(); const { id } = useLocalSearchParams<{ id?: string }>(); const p = person(id); const { crew, toggle, setDraft } = useApp(); const mine = crew.includes(p.id);
  return <Screen right={<Round icon="more" label={tr('More', 'المزيد')} onPress={() => go('/report', { id: p.id })} />} footer={<Row gap={10}><Chip label={tr('Message', 'رسالة')} onPress={() => go('/chat', { who: p.id })} style={{ minHeight: 62, borderRadius: 31, paddingHorizontal: 24 }} /><Chip on label={tr('Invite to train', 'ادعه يتمرّن')} onPress={() => { setDraft({ sport: p.k }); go('/create'); }} style={{ flex: 1, minHeight: 62, borderRadius: 31 }} /></Row>}>
    <View style={{ minHeight: 196 }}><Cro k={p.k} face mood={mine ? 'auto' : 'listening'} size={206} style={{ position: 'absolute', end: -52, top: -12 }} /><View style={{ maxWidth: 190, gap: 4 }}><H size={44}>{`${b(p.name)}${tr(', ', '، ')}${n(p.age)}`}</H><T sub>{`${b(p.gym)}${tr(', ', '، ')}${n(p.km)} ${tr('km', 'كم')}`}</T><Row gap={7}><Dot /><T2 size={15}>{tr('Selfie added', 'السيلفي مضاف')}</T2></Row></View></View>
    <Row gap={4}><Fact v={`${n(p.showsUp)}%`} t={tr('shows up', 'يلتزم')} /><Fact v={n(p.sessions)} t={tr('sessions', 'جلسة')} /><Fact v={b(p.usually)} t={tr('usually', 'عادةً')} size={28} /></Row>
    <Row gap={4}>{p.play.map(([k, d]) => <Row key={k} gap={6} style={{ flex: 1 }}><Cro k={k} size={66} style={{ marginStart: -4 }} /><View style={{ flexShrink: 1 }}><T2 size={16}>{b(SHORT[k] ?? SPORT[k])}</T2><S>{b(d)}</S></View></Row>)}</Row>
    <View style={{ gap: 8 }}><S>{tr('Crew says', 'الشلّة تقول')}</S><Row wrap>{[tr('On time, 21', 'ملتزم بالوقت، ٢١'), tr('Good spotter, 14', 'سبوتر ممتاز، ١٤'), tr('Motivating, 9', 'يحمّس، ٩')].map((x) => <Chip key={x} size={15} label={x} />)}</Row></View>
    <SwRow t={mine ? tr('In your crew', 'من شلّتك') : tr('Add to crew', 'أضفه لشلّتك')} on={mine} onChange={() => toggle('crew', p.id)} />
    <View style={{ height: 0, backgroundColor: c.bg }} />
  </Screen>;
}
export function Report() {
  const { tr, b } = useL(); const { id = '' } = useLocalSearchParams<{ id?: string }>(); const p = known(id); const { blocked, set, crew } = useApp();
  const then = (f: () => void) => { router.back(); setTimeout(f, 80); };
  return <Sheet>
    <Row gap={10}><Cro k={p.k} face mood="thinking" size={82} still style={{ marginStart: -8 }} /><H size={27}>{b(p.name)}</H></Row>
    <Line h={78} arrow={false} icon="share" t={tr('Share profile', 'شارك الملف')} sub={tr('Send to someone in your crew', 'أرسله لأحد في شلّتك')} onPress={() => Share.share({ message: tr(`${p.name[0]} on cro`, `${p.name[1]} في كرو`) }).catch(() => {})} />
    <Line h={78} arrow={false} red icon="flag" t={tr('Report', 'بلاغ')} sub={tr('Fake, rude or made you uncomfortable', 'حساب وهمي، مزعج، أو ضايقك')} onPress={() => then(() => go('/problem', { id }))} />
    {id ? <Line h={78} arrow={false} red icon="block" t={tr('Block', 'حظر')} sub={tr('They won’t see you or message you', 'ما راح يشوفك ولا يراسلك')} onPress={() => { set({ blocked: [...new Set([...blocked, id])], crew: crew.filter((x) => x !== id) }); then(() => router.navigate('/find' as any)); }} /> : null}
    <TextBtn label={tr('Cancel', 'إلغاء')} onPress={back} />
  </Sheet>;
}
void Num; void MAIN; void NAME;
