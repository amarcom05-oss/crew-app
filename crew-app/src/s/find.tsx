import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Share, StyleSheet, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { CameraView, useCameraPermissions } from 'expo-camera';
import QRCode from 'react-native-qrcode-svg';
import { around, fits, GYMS, isWoman, MAIN, NAME, ONLY, Person, PEOPLE, known, person, reaches, THEIRS, SHORT, SPORT, SportId } from '@/data';
import { Icon } from '@/icons';
import { PREVIEW, useApp, useL } from '@/store';
import { useTheme } from '@/theme';
import { Idea } from './home';
import { Shut, Tag, tagsOf, useHidden } from './play';
import { back, Block, Chip, Cro, Dot, Fact, Field, Fill, Foot, Mark, Go, go, H, Line, Next, Num, OneOf, Pop, Press, Round, Row, S, Screen, Sheet, SwRow, T, T2, TextBtn, useAside, useLoop, useStage, Who } from '@/kit';
import { Corners, Radar } from './start';

/* ================= Find: the ring ================= */
/** The people who play a sport, the nearest first. */
const playing = (k: SportId, list: Person[]) => list.filter((p) => (p.k === k || p.play.some(([x]) => x === k))).sort((x, y) => +x.km - +y.km);
/** Everyone you can see and did not block. */
const useAround = () => { const { me, crew, chats, blocked } = useApp(); return around(me, (id) => crew.includes(id) || !!chats[id]?.length).filter((p) => !blocked.includes(p.id)); };
const RING: SportId[] = ['padel', 'gym', 'running', 'football', 'swim', 'tennis', 'basketball', 'cycling'];
export function Find() {
  const { tr, b, n } = useL(); const all = useAround(); const { c } = useTheme(); const sc = useStage(350); const near = [...all].sort((x, y) => +x.km - +y.km).slice(0, 4);
  return (
    <Screen tab noBack bare gap={14}>
      <Press label={tr('Search', 'بحث')} onPress={() => go('/search')} style={{ minHeight: 52, borderRadius: 26, backgroundColor: c.card, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 20 }}><Icon name="find" size={20} color={c.sub} /><T sub>{tr('Name of a person or a gym', 'اسم شخص أو نادي')}</T></Press>
      <View style={{ marginTop: 8 }}><H size={34} align="center">{tr('People who play near you', 'ناس يلعبون قريب منك')}</H><T sub align="center">{tr('Tap a sport to see who plays it.', 'اضغط على رياضة وشف مين يلعبها.')}</T></View>
      <View style={{ width: 350 * sc, height: 390 * sc, alignSelf: 'center', direction: 'ltr' }}><View style={{ width: 350, height: 390, transformOrigin: 'top left', transform: [{ scale: sc }] }}>
        <View style={{ position: 'absolute', left: 5, top: 25 }}><Radar size={340} /></View>
        <View style={{ position: 'absolute', width: 350, height: 390 }}>{/* it stands still: a sport that moves away from the finger opens the wrong one */}
          {RING.map((k, i) => { const km = playing(k, all)[0]?.km, a = ((i * 45 - 90) * Math.PI) / 180, w = 64; return (
            <View key={k} style={{ position: 'absolute', left: 175 + 134 * Math.cos(a) - 48, top: 195 + 144 * Math.sin(a) - 54, width: 96, height: 108, justifyContent: 'center' }}>
              <Press label={`${b(SPORT[k])}${km ? ` ${n(km)} ${tr('km', 'كم')}` : ''}`} onPress={() => go('/match', { sport: k })} style={{ alignItems: 'center' }}><Cro k={k} size={w} still /><T2 size={14} align="center" style={{ lineHeight: 19 }}>{b(SHORT[k] ?? SPORT[k])}</T2><T size={14} sub align="center" style={{ lineHeight: 19 }}>{km ? `${n(km)} ${tr('km', 'كم')}` : ' '}</T></Press>
            </View>); })}
        </View>
        <Press label={tr('Add a friend', 'أضف صديق')} onPress={() => go('/qr')} style={{ position: 'absolute', left: 121, top: 141, width: 108, height: 108, borderRadius: 40, backgroundColor: c.ink, alignItems: 'center', justifyContent: 'center', gap: 5 }}><Icon name="scan" size={34} color={c.bg} w={2.2} /><T2 size={14} align="center" color={c.bg}>{tr('Add a friend', 'أضف صديق')}</T2></Press>
      </View></View>
      <Row><Chip icon="flag" size={15} label={tr('Clubs', 'نوادي قريبة')} onPress={() => go('/clubs')} style={{ flex: 1 }} /><Chip icon="ppl" size={15} label={tr('My crew', 'شلّتي')} onPress={() => go('/crew')} style={{ flex: 1 }} /></Row>
      <View style={{ marginTop: 14 }}><T2 size={25}>{tr('Closest to you', 'الأقرب لك')}</T2>{near.map((p) => <Who key={p.id} k={p.k} face size={74} h={92} t={b(p.name)} sub={`${b(p.does)}${tr(', ', '، ')}${n(p.km)} ${tr('km', 'كم')}`} right={<Next />} onPress={() => go('/buddy', { id: p.id })}><Tag who={p.who} /></Who>)}</View>
      <Block style={{ minHeight: 214, marginTop: 34 }}><Idea /></Block>
    </Screen>
  );
}
export function Search() {
  const { tr, b, n } = useL(); const all = useAround(); const [q, setQ] = useState(''); const [f, setF] = useState(0);
  const m = (x: [string, string]) => !q || x.some((v) => v.toLowerCase().includes(q.toLowerCase()));
  const G = [{ k: 'gym', at: 0, n: GYMS[0], m: 38 }, { k: 'padel', at: 0, n: ['Al Malqa Courts', 'ملاعب الملقا'] as [string, string], m: 29 }, { k: 'gym', at: 1, n: GYMS[1], m: 20 }, { k: 'gym', at: 2, n: GYMS[2], m: 11 }].filter((g) => f !== 1 && m(g.n)), P = all.filter((p) => f !== 2 && (m(p.name) || m(p.does)));
  return <Screen gap={12} title={<View />} right={<View />} left={<Row gap={10} style={{ flex: 1 }}><Round icon="back" label={tr('Back', 'رجوع')} onPress={back} /><Field value={q} onChangeText={setQ} autoFocus placeholder={tr('Name of a person or a gym', 'اسم شخص أو نادي')} accessibilityLabel={tr('Search', 'بحث')} style={{ flex: 1, minWidth: 0, minHeight: 46 }} /></Row>}>
    <OneOf wrap gap={8} size={16} items={[tr('All', 'الكل'), tr('People', 'أشخاص'), tr('Gyms & courts', 'نوادي وملاعب')]} value={f} onChange={setF} />
    {G.length ? <S>{tr('Gyms & courts', 'النوادي والملاعب')}</S> : null}{G.map((g, i) => <Who key={i} k={g.k} size={70} t={b(g.n)} sub={`${n(g.m)} ${tr('members on cro', 'عضو في كرو')}`} right={<Next />} onPress={() => go('/venue', { look: 'place', sport: g.k, at: g.at })} />)}
    {P.length ? <S style={{ marginTop: 8 }}>{tr('People', 'أشخاص')}</S> : null}{P.map((p) => <Who key={p.id} k={p.k} face size={74} t={b(p.name)} sub={`${b(p.does)}، ${n(p.km)} ${tr('km', 'كم')}`.replace('،', tr(',', '،'))} right={<Next />} onPress={() => go('/buddy', { id: p.id })}><Tag who={p.who} /></Who>)}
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
const SegQ = ({ v, set }: { v: number; set: (i: number) => void }) => { const { tr } = useL(); return <Seg items={[tr('My code', 'كودي'), tr('Scan', 'امسح')]} value={v} onChange={set} page />; };

/* ================= one person at a time ================= */
export function Match() {
  const { tr, b, n } = useL(); const all = useAround(), { seenBy, crew, chats } = useApp(); const { sport } = useLocalSearchParams<{ sport?: SportId }>(); const k = sport && SPORT[sport] ? sport : null, list = k ? playing(k, all) : all; const [at, setAt] = useState(0); const mine = [...list].sort((x, y) => +reaches(y.id, seenBy) - +reaches(x.id, seenBy)) /* the ones who can see you come first */, len = Math.max(1, list.length), p = mine[at % len], does = p?.play.find(([x]) => x === k) ?? p?.play[0]; /* what they do in this sport */
  const B3 = ({ icon, t, on, solid }: any) => <Press label={t} onPress={on} style={{ alignItems: 'center', gap: 6 }}><View pointerEvents="none"><Round icon={icon} label={t} size={64} solid={solid} /></View><T2 size={14} align="center">{t}</T2></Press>;
  if (!list.length) return <Screen><View style={{ alignItems: 'center', paddingTop: 40, gap: 6 }}><Cro k="padel" face mood="sleep" size={170} /><H align="center">{tr('No one left to show', 'ما بقى أحد')}</H></View></Screen>;
  return <Screen title={[k ? b(SPORT[k]) : '', len > 1 ? `${n((at % len) + 1)} ${tr('of', 'من')} ${n(len)}` : ''].filter(Boolean).join(tr(', ', '، '))} right={<Round icon="more" label={tr('More', 'المزيد')} onPress={() => go('/report', { id: p.id })} />} gap={22}>
    <Pop k={p.id} style={{ alignItems: 'center' }}><Cro key={p.id} k={p.k} face mood="listening" size={244} /></Pop>
    <View><Row gap={7} style={{ justifyContent: 'center' }}><Dot /><S>{tr('Selfie added', 'السيلفي مضاف')}</S></Row><H size={42} align="center">{`${b(p.name)}${tr(', ', '، ')}${n(p.age)}`}</H><Tag mid who={p.who} />{reaches(p.id, seenBy) || crew.includes(p.id) || chats[p.id]?.length ? null : <S align="center">{seenBy === 'women' ? tr('He can’t see your profile', 'ملفك ما يطلع له') : tr('She can’t see your profile', 'ملفك ما يطلع لها')}</S>}{does ? <T2 align="center">{`${b(SHORT[does[0]] ?? SPORT[does[0]])}${tr(', ', '، ')}${b(does[1])}`}</T2> : null}<T sub align="center">{`${b(p.gym)}${tr(', ', '، ')}${n(p.km)} ${tr('km', 'كم')}`}</T></View>
    <Row gap={4}><Fact align="center" size={29} v={`${n(p.showsUp)}%`} t={tr('shows up', isWoman(p.id) ? 'تلتزم' : 'يلتزم')} /><Fact align="center" size={29} v={b(p.usually)} t={tr('usually', 'عادةً')} /><Fact align="center" size={29} v={n(p.sessions)} t={tr('sessions', 'جلسة')} /></Row>
    <Row gap={34} style={{ justifyContent: 'center' }}>{len > 1 ? <B3 icon="undo" t={tr('Next person', 'اللي بعده')} on={() => setAt(at + 1)} /> : null}<B3 icon="chat" solid t={tr('Message', 'رسالة')} on={() => go('/chat', { who: p.id })} /><B3 icon="me" t={tr('Profile', 'الملف')} on={() => go('/buddy', { id: p.id })} /></Row>
    {PREVIEW ? null : <S align="center">{tr('Photos unlock when you both say yes.', 'الصورة تبان إذا وافقتوا أنتم الثنين.')}</S>}
  </Screen>;
}
export function Buddy() { const { id } = useLocalSearchParams<{ id?: string }>(), shut = useHidden(id); return shut ? <Shut person who={shut} /> : <OnePerson />; }
function OnePerson() {
  const { tr, b, n } = useL(); const { c } = useTheme(); const { id } = useLocalSearchParams<{ id?: string }>(); const p = person(id); const { crew, toggle, setDraft, seenBy, me } = useApp(); const mine = crew.includes(p.id), she = isWoman(p.id), { size, end, maxWidth } = useAside(190, 206);
  return <Screen right={<Round icon="more" label={tr('More', 'المزيد')} onPress={() => go('/report', { id: p.id })} />} footer={<Row gap={10}><Chip label={tr('Message', 'رسالة')} onPress={() => go('/chat', { who: p.id })} style={{ minHeight: 62, borderRadius: 31, paddingHorizontal: 24 }} /><Chip on label={tr('Invite to play', she ? 'ادعها تلعب معك' : 'ادعه يلعب معك')} onPress={() => { setDraft({ sport: p.k }); go('/create', { guest: p.id }); }} style={{ flex: 1, minHeight: 62, borderRadius: 31 }} /></Row>}>
    <View style={{ minHeight: 196 }}><Cro k={p.k} face mood={mine ? 'auto' : 'listening'} size={size} style={{ position: 'absolute', end, top: -12 }} /><View style={{ maxWidth, gap: 4 }}><H size={44}>{`${b(p.name)}${tr(', ', '، ')}${n(p.age)}`}</H><T sub>{`${b(p.gym)}${tr(', ', '، ')}${n(p.km)} ${tr('km', 'كم')}`}</T><Row gap={7}><Dot /><T2 size={15}>{tr('Selfie added', 'السيلفي مضاف')}</T2></Row></View></View>
    {p.who && p.who !== 'all' ? <Row gap={10} style={{ minHeight: 58 }}><Mark icon="lock" /><Fill><T2>{b(ONLY[p.who])}</T2><S>{fits(p.who, me) ? b(THEIRS[p.who]) : tr('You see this profile because you’re in touch.', she ? 'تطلع لك لأنها من شلّتك أو راسلتها.' : 'يطلع لك لأنه من شلّتك أو راسلته.')}</S></Fill></Row> : null}
    <Row gap={4}><Fact v={`${n(p.showsUp)}%`} t={tr('shows up', she ? 'تلتزم' : 'يلتزم')} /><Fact v={n(p.sessions)} t={tr('sessions', 'جلسة')} /><Fact v={b(p.usually)} t={tr('usually', 'عادةً')} size={28} /></Row>
    <Row gap={4}>{p.play.map(([k, d]) => <Row key={k} gap={6} style={{ flex: 1 }}><Cro k={k} size={66} style={{ marginStart: -4 }} /><View style={{ flexShrink: 1 }}><T2 size={16}>{b(SHORT[k] ?? SPORT[k])}</T2><S>{b(d)}</S></View></Row>)}</Row>
    <View style={{ gap: 8 }}><S>{tr('What players say', 'الشلّة تقول')}</S><Row wrap>{([[0, 21], [p.play.some(([x]) => x === 'gym') ? 1 : 4, 14], [2, 9]] as const).map(([i, v]) => `${b(tagsOf(she)[i])}${tr(', ', '، ')}${n(v)}`).map((x) => <Chip key={x} size={15} label={x} />)}</Row></View>
    <SwRow t={mine ? tr('In my crew', 'من شلّتك') : tr('Add to my crew', she ? 'أضفها لشلّتك' : 'أضفه لشلّتك')} sub={reaches(p.id, seenBy) ? undefined : mine ? (seenBy === 'women' ? tr('He sees your profile and can message you.', 'يشوف ملفك ويقدر يراسلك.') : tr('She sees your profile and can message you.', 'تشوف ملفك وتقدر تراسلك.')) : seenBy === 'women' ? tr('Then he sees your profile and can message you.', 'وقتها يشوف ملفك ويقدر يراسلك.') : tr('Then she sees your profile and can message you.', 'وقتها تشوف ملفك وتقدر تراسلك.')} on={mine} onChange={() => toggle('crew', p.id)} />
    <View style={{ height: 0, backgroundColor: c.bg }} />
  </Screen>;
}
export function Report() {
  const { tr, b } = useL(); const { id = '' } = useLocalSearchParams<{ id?: string }>(); const hid = useHidden(id), [shut] = useState(hid) /* a block also takes someone out of your crew, and the name stays until the sheet is gone */, p = known(shut ? '' : id), she = !shut && isWoman(id); const { blocked, set, crew } = useApp();
  const then = (f: () => void) => { router.back(); setTimeout(f, 80); };
  return <Sheet>
    <Row gap={10}><Cro k={p.k} face mood="thinking" size={82} still style={{ marginStart: -8 }} /><H size={27}>{b(p.name)}</H></Row>
    <Line h={78} arrow={false} icon="share" t={tr('Share profile', 'شارك الملف')} sub={tr('Send to someone in your crew', 'أرسله لأحد في شلّتك')} onPress={() => Share.share({ message: tr(`${p.name[0]} on cro`, `${p.name[1]} في كرو`) }).catch(() => {})} />
    <Line h={78} arrow={false} red icon="flag" t={tr('Report', 'بلاغ')} sub={tr('Fake, rude or made you uncomfortable', 'حساب وهمي، مزعج، أو ضايقك')} onPress={() => then(() => go('/problem', { id }))} />
    {id ? <Line h={78} arrow={false} red icon="block" t={tr('Block', 'حظر')} sub={tr('They won’t see you or message you', she ? 'ما راح تشوفك ولا تراسلك' : 'ما راح يشوفك ولا يراسلك')} onPress={() => { set({ blocked: [...new Set([...blocked, id])], crew: crew.filter((x) => x !== id) }); then(() => router.dismissTo('/find' as any)); }} /> : null}
    <TextBtn label={tr('Cancel', 'إلغاء')} onPress={back} />
  </Sheet>;
}
void Num; void MAIN; void NAME;
