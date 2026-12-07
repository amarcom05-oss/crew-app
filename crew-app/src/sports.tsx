/**
 * Top-down playing areas for every sport (approved canvas V8 "Pick your position").
 * Each sport has its own surface, real markings, and spots you can tap to take.
 */
import type { ReactNode } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Ellipse, G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { B, SportId } from './data';
import { useL } from './store';
import { glow, useTheme } from './theme';
import { Avatar, Press, T } from './ui';
import { Icon } from './icons';

const L = 'rgba(255,255,255,0.8)';

export type Pin = { x: number; y: number; kind: 'spot' | 'taken' | 'opp' | 'mark'; label?: B; tone?: string; role?: number };
export type Tile = { label: B; v: string; u?: B; dark?: boolean };
export type Spec = {
  w: number; h: number; r: number;
  color: string; // solid surface (map sports use the theme instead)
  deep: string; // page colour in dark mode
  code: string; // corner badge
  map?: 'streets' | 'topo';
  acc: string;
  marks: (c: { street: string; trail: string }) => ReactNode;
  pins: Pin[];
  pick?: { label: B; codes: B[]; names: B[]; seg?: boolean; def: number };
  tiles?: Tile[];
  facts: B[];
  notes: { who: B; lines: B[] };
  cta: B;
};

const b = (en: string, ar: string): B => [en, ar];

/* ---- markings, drawn in each field's own coordinate box ---- */
const ball = (x: number, y: number, r: number, c: string) => <Circle cx={x} cy={y} r={r} fill={c} />;
const zone = (x: number, y: number, w: number, h: number, name: string, hot: boolean) => (
  <G key={name}>
    <Rect x={x} y={y} width={w} height={h} rx={12} fill={hot ? 'rgba(48,209,88,0.16)' : 'rgba(255,255,255,0.05)'} stroke={hot ? '#30D158' : 'rgba(255,255,255,0.18)'} strokeWidth={1.5} />
    <SvgText x={x + 8} y={y + 16} fontSize={9} fill={hot ? '#30D158' : 'rgba(255,255,255,0.55)'} letterSpacing={0.8}>{name}</SvgText>
  </G>
);

export const SPECS: Record<SportId, Spec> = {
  football: {
    deep: '#0A2416', code: 'LW',
    w: 190, h: 250, r: 18, color: '#1E9E58', acc: '#30D158',
    marks: () => (
      <>
        {[0, 1, 2, 3, 4].map((i) => <Rect key={i} x={0} y={i * 50} width={190} height={25} fill="rgba(255,255,255,0.05)" />)}
        <Rect x={8} y={8} width={174} height={234} rx={6} stroke={L} strokeWidth={1.5} fill="none" />
        <Line x1={8} y1={125} x2={182} y2={125} stroke={L} strokeWidth={1.5} />
        <Circle cx={95} cy={125} r={25} stroke={L} strokeWidth={1.5} fill="none" />
        <Path d="M57 8V42H133V8M57 242V208H133V242" stroke={L} strokeWidth={1.5} fill="none" />
      </>
    ),
    pins: [
      { x: 95, y: 228, kind: 'taken', label: b('GK', 'حارس'), tone: '#D6D6D0' },
      { x: 52, y: 186, kind: 'taken', tone: '#E3E3DE' },
      { x: 138, y: 186, kind: 'spot', label: b('DEF', 'دفاع'), role: 1 },
      { x: 46, y: 146, kind: 'spot', label: b('LW', 'جناح'), role: 2 },
      { x: 140, y: 146, kind: 'taken', tone: '#C9C9C3' },
      { x: 95, y: 22, kind: 'opp' }, { x: 55, y: 62, kind: 'opp' }, { x: 135, y: 62, kind: 'opp' }, { x: 70, y: 100, kind: 'opp' }, { x: 125, y: 100, kind: 'opp' },
    ],
    pick: { label: b('Your position', 'مركزك'), codes: [b('GK', 'حارس'), b('DF', 'دفاع'), b('LW', 'جناح'), b('ST', 'هجوم')], names: [b('Goalkeeper', 'حارس مرمى'), b('Defender', 'مدافع'), b('Left wing', 'جناح أيسر'), b('Striker', 'مهاجم')], def: 2 },
    facts: [b('Mixed level', 'مستويات مختلفة'), b('Bring a dark and a white shirt', 'جيب تيشيرت غامق وأبيض')],
    notes: { who: b('Yazeed', 'يزيد'), lines: [b('Outdoor pitch — if it rains we move to Pitch 4 (covered).', 'الملعب مكشوف — إذا مطرت ننتقل لملعب ٤ المغطى.'), b('Pay at the gate, cash or card.', 'الدفع عند البوابة، كاش أو شبكة.')] },
    cta: b('Lock my position', 'ثبّت مركزي'),
  },
  padel: {
    deep: '#0A1934', code: 'L',
    w: 290, h: 160, r: 14, color: '#2F6FD6', acc: '#FFD60A',
    marks: () => (
      <>
        <Rect x={1} y={1} width={288} height={158} rx={14} stroke={L} strokeWidth={2} fill="none" />
        <Line x1={70} y1={0} x2={70} y2={160} stroke={L} strokeWidth={1.5} />
        <Line x1={220} y1={0} x2={220} y2={160} stroke={L} strokeWidth={1.5} />
        <Line x1={70} y1={80} x2={220} y2={80} stroke={L} strokeWidth={1.5} />
        <Line x1={145} y1={-4} x2={145} y2={164} stroke="#FFFFFF" strokeWidth={3} />
        {ball(174, 51, 4.5, '#FFD60A')}
      </>
    ),
    pins: [
      { x: 40, y: 50, kind: 'spot', label: b('Left', 'يسار'), role: 0 },
      { x: 40, y: 112, kind: 'taken', label: b('Faisal', 'فيصل'), tone: '#E3E3DE' },
      { x: 250, y: 50, kind: 'taken', label: b('Yazeed', 'يزيد'), tone: '#C9C9C3' },
      { x: 250, y: 112, kind: 'taken', label: b('Nawaf', 'نواف'), tone: '#D6D6D0' },
    ],
    pick: { label: b('Your side', 'جهتك'), codes: [b('Left', 'يسار'), b('Right', 'يمين')], names: [b('Left', 'يسار'), b('Right', 'يمين')], seg: true, def: 0 },
    facts: [b('B1–B2', 'B1–B2'), b('Rackets 15 SAR at reception', 'مضارب بـ١٥ ريال عند الاستقبال')],
    notes: { who: b('Faisal', 'فيصل'), lines: [b('Court booked under Faisal, pay at the desk.', 'الملعب محجوز باسم فيصل، والدفع عند الاستقبال.'), b('Cancel 3h before or your share still counts.', 'إذا بتعتذر، اعتذر قبل ٣ ساعات وإلا تنحسب عليك حصتك.')] },
    cta: b('Take the last spot', 'احجز آخر مكان'),
  },
  tennis: {
    deep: '#2A1209', code: 'S',
    w: 300, h: 150, r: 10, color: '#D2643A', acc: '#E4F24A',
    marks: () => (
      <>
        <Rect x={6} y={6} width={288} height={138} stroke={L} strokeWidth={1.5} fill="none" />
        <Line x1={6} y1={22} x2={294} y2={22} stroke={L} strokeWidth={1.5} />
        <Line x1={6} y1={128} x2={294} y2={128} stroke={L} strokeWidth={1.5} />
        <Line x1={84} y1={22} x2={84} y2={128} stroke={L} strokeWidth={1.5} />
        <Line x1={216} y1={22} x2={216} y2={128} stroke={L} strokeWidth={1.5} />
        <Line x1={84} y1={75} x2={216} y2={75} stroke={L} strokeWidth={1.5} />
        <Line x1={150} y1={-3} x2={150} y2={153} stroke="#FFFFFF" strokeWidth={3} />
        {ball(108, 60, 4, '#E4F24A')}
      </>
    ),
    pins: [
      { x: 26, y: 75, kind: 'taken', label: b('Ziyad', 'زياد'), tone: '#E3E3E8' },
      { x: 274, y: 75, kind: 'spot', label: b('Opponent', 'خصم'), role: 0 },
    ],
    pick: { label: b('Format', 'النوع'), codes: [b('Singles', 'فردي'), b('Doubles', 'زوجي')], names: [b('Singles · best of 3', 'فردي · أفضل من ٣'), b('Doubles', 'زوجي')], seg: true, def: 0 },
    facts: [b('NTRP 3.5', 'NTRP 3.5'), b('New balls provided', 'كرات جديدة')],
    notes: { who: b('Ziyad', 'زياد'), lines: [b('Clay court — clay or all-court shoes please.', 'ملعب رملي — جيب جزمة مناسبة.'), b('If it rains we move it to Sunday, same time.', 'إذا مطرت نأجلها للأحد بنفس الوقت.')] },
    cta: b('Be the opponent', 'العب ضده'),
  },
  pingpong: {
    deep: '#081633', code: '11',
    w: 260, h: 146, r: 8, color: '#2557C7', acc: '#FF9F0A',
    marks: () => (
      <>
        <Rect x={5} y={5} width={250} height={136} rx={4} stroke="#FFFFFF" strokeWidth={2.5} fill="none" />
        <Line x1={5} y1={73} x2={255} y2={73} stroke="#FFFFFF" strokeWidth={1.5} />
        <Line x1={130} y1={-6} x2={130} y2={152} stroke="#F2F2F7" strokeWidth={4} />
        {ball(172, 53, 5, '#FF9F0A')}
      </>
    ),
    pins: [
      { x: -14, y: 73, kind: 'taken', label: b('Yazeed', 'يزيد'), tone: '#D6D6DA' },
      { x: 274, y: 73, kind: 'spot', label: b('Rival', 'المنافس'), role: 0 },
    ],
    tiles: [{ label: b('Last game', 'آخر قيم'), v: '11 : 9', dark: true }],
    facts: [b('First to 11', 'أول واحد يوصل ١١'), b('Paddles at the counter', 'المضارب عند الكاونتر')],
    notes: { who: b('Yazeed', 'يزيد'), lines: [b('Paddles at the counter, or bring your own.', 'المضارب عند الكاونتر، أو جيب حقك.'), b('Best of 5 games, then we swap.', 'أفضل من ٥ قيمات، وبعدها نبدّل.')] },
    cta: b('Challenge Yazeed', 'تحدّى يزيد'),
  },
  basketball: {
    deep: '#26150A', code: 'PG',
    w: 250, h: 200, r: 14, color: '#E07B2A', acc: '#FF9F0A',
    marks: () => (
      <>
        {Array.from({ length: 9 }).map((_, i) => <Rect key={i} x={i * 28} y={0} width={14} height={200} fill="rgba(255,255,255,0.05)" />)}
        <Rect x={1} y={1} width={248} height={198} rx={14} stroke={L} strokeWidth={1.5} fill="none" />
        <Rect x={90} y={0} width={70} height={76} fill="rgba(160,70,30,0.55)" stroke={L} strokeWidth={1.5} />
        <Circle cx={125} cy={76} r={27} stroke={L} strokeWidth={1.5} fill="none" />
        <Ellipse cx={125} cy={15} rx={100} ry={125} stroke={L} strokeWidth={1.5} fill="none" />
        <Circle cx={125} cy={18} r={8} stroke="#FF6B1A" strokeWidth={2.5} fill="none" />
      </>
    ),
    pins: [
      { x: 125, y: 168, kind: 'taken', label: b('PG', 'صانع'), tone: '#D6D6D0' },
      { x: 48, y: 120, kind: 'taken', tone: '#E3E3DE' },
      { x: 202, y: 120, kind: 'spot', label: b('Big', 'سنتر'), role: 4 },
      { x: 125, y: 70, kind: 'opp' }, { x: 70, y: 52, kind: 'opp' }, { x: 180, y: 52, kind: 'opp' },
    ],
    pick: { label: b('Your role', 'دورك'), codes: [b('PG', 'PG'), b('SG', 'SG'), b('SF', 'SF'), b('PF', 'PF'), b('C', 'C')], names: [b('Point guard', 'صانع ألعاب'), b('Shooting guard', 'مسدد'), b('Small forward', 'جناح صغير'), b('Power forward', 'جناح قوي'), b('Center', 'سنتر')], def: 4 },
    facts: [b('First to 21, winners stay on', 'أول واحد يوصل ٢١، والفايز يكمّل')],
    notes: { who: b('Ziyad', 'زياد'), lines: [b('Outdoor court — off if wind is above 30 km/h.', 'الملعب مكشوف — نلغي إذا الرياح فوق ٣٠ كم/س.'), b('Water and karak at the court café.', 'موية وكرك في كافيه الملعب.')] },
    cta: b('Take the last spot', 'احجز آخر مكان'),
  },
  volleyball: {
    deep: '#261E0B', code: 'OH',
    w: 300, h: 160, r: 12, color: '#E8B54F', acc: '#0A84FF',
    marks: () => (
      <>
        <Rect x={1} y={1} width={298} height={158} rx={12} stroke={L} strokeWidth={2} fill="none" />
        <Line x1={100} y1={0} x2={100} y2={160} stroke={L} strokeWidth={1.5} />
        <Line x1={200} y1={0} x2={200} y2={160} stroke={L} strokeWidth={1.5} />
        <Line x1={150} y1={-6} x2={150} y2={166} stroke="#FFFFFF" strokeWidth={4} />
        {ball(174, 42, 6, '#FFD60A')}
      </>
    ),
    pins: [
      { x: 40, y: 32, kind: 'taken', tone: '#E3E3DE' }, { x: 40, y: 80, kind: 'taken', tone: '#C9C9C3' },
      { x: 40, y: 128, kind: 'spot', label: b('Back', 'خلفي'), role: 3 },
      { x: 112, y: 32, kind: 'taken', tone: '#D6D6D0' }, { x: 112, y: 80, kind: 'taken', tone: '#E3E3DE' }, { x: 112, y: 128, kind: 'taken', tone: '#C9C9C3' },
      { x: 188, y: 40, kind: 'opp' }, { x: 188, y: 80, kind: 'opp' }, { x: 188, y: 120, kind: 'opp' }, { x: 260, y: 40, kind: 'opp' }, { x: 260, y: 80, kind: 'opp' }, { x: 260, y: 120, kind: 'opp' },
    ],
    pick: { label: b('Your spot', 'مكانك'), codes: [b('S', 'S'), b('OH', 'OH'), b('MB', 'MB'), b('L', 'L')], names: [b('Setter', 'معدّ'), b('Outside hitter', 'ضارب'), b('Middle blocker', 'حائط صد'), b('Libero', 'ليبرو')], def: 3 },
    facts: [b('Indoor hall', 'صالة داخلية'), b('Knee pads recommended', 'يفضّل واقي ركبة')],
    notes: { who: b('Nawaf', 'نواف'), lines: [b('Indoor hall — indoor shoes only.', 'صالة داخلية — جزمة صالات بس.'), b('Warm-up at 9:15, first serve 9:30.', 'الإحماء ٩:١٥ وأول إرسال ٩:٣٠.')] },
    cta: b('Take the last spot', 'احجز آخر مكان'),
  },
  running: {
    deep: '#171A07', code: '5K',
    w: 330, h: 250, r: 26, color: '', map: 'streets', acc: '#30D158',
    marks: ({ street, trail }) => {
      const d = 'M40 230C60 190 110 200 120 170S90 110 150 90 240 100 250 60 230 20 290 16';
      return (
        <>
          <Path d="M0 70H330M0 170H330M90 0V250M220 0V250M0 240 330 120" stroke={street} strokeWidth={14} />
          <Path d={d} fill="none" stroke="#30D158" strokeWidth={16} strokeLinecap="round" opacity={0.25} />
          <Path d={d} fill="none" stroke="#30D158" strokeWidth={6} strokeLinecap="round" />
          <Path d={d} fill="none" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeDasharray="6 14" />
          <Circle cx={290} cy={16} r={7} fill={trail} />
        </>
      );
    },
    pins: [
      { x: 40, y: 230, kind: 'spot', label: b('Start', 'البداية'), role: 0 },
      { x: 120, y: 170, kind: 'mark', label: b('1 KM', '١ كم') },
      { x: 150, y: 90, kind: 'mark', label: b('2.5 KM', '٢٫٥ كم') },
      { x: 290, y: 16, kind: 'mark', label: b('FINISH', 'النهاية') },
    ],
    pick: { label: b('Pace', 'السرعة'), codes: [b('Walk', 'مشي'), b('Easy', 'خفيف'), b('Tempo', 'سريع')], names: [b('Walk', 'مشي'), b('Easy run', 'جري خفيف'), b('Tempo', 'سريع')], seg: true, def: 0 },
    tiles: [{ label: b('Meet at', 'نتجمّع عند'), v: 'Gate 3' }],
    facts: [b('5 km loop', 'لفة ٥ كم'), b('Free', 'مجاني')],
    notes: { who: b('Ziyad', 'زياد'), lines: [b('Walkers start 5 minutes earlier, everyone finishes together.', 'اللي يمشون يبدون قبل ٥ دقايق، ونخلّص كلنا مع بعض.'), b('No shops on the loop — bring water.', 'ما فيه محلات على الطريق — جيب موية.')] },
    cta: b('Join the group', 'انضم للمجموعة'),
  },
  cycling: {
    deep: '#04162C', code: '22',
    w: 330, h: 250, r: 26, color: '', map: 'streets', acc: '#0A84FF',
    marks: ({ street }) => {
      const d = 'M70 200C40 150 50 70 110 50S240 30 270 80 290 190 230 205 120 230 70 200Z';
      return (
        <>
          <Path d="M0 60H330M0 190H330M70 0V250M250 0V250M0 0 330 250" stroke={street} strokeWidth={14} />
          <Path d={d} fill="none" stroke="#0A84FF" strokeWidth={16} opacity={0.2} />
          <Path d={d} fill="none" stroke="#0A84FF" strokeWidth={6} />
          <Path d={d} fill="none" stroke="#FFFFFF" strokeWidth={2} strokeDasharray="6 14" />
        </>
      );
    },
    pins: [
      { x: 70, y: 200, kind: 'spot', label: b('Start', 'البداية'), role: 0 },
      { x: 110, y: 50, kind: 'mark', label: b('8 KM', '٨ كم') },
      { x: 270, y: 80, kind: 'mark', label: b('CAFÉ STOP', 'وقفة كافيه') },
      { x: 230, y: 205, kind: 'mark', label: b('18 KM', '١٨ كم') },
    ],
    pick: { label: b('Ride type', 'نوع الطلعة'), codes: [b('Chill', 'رايقة'), b('Steady', 'ثابتة'), b('Fast', 'سريعة')], names: [b('Chill', 'رايقة'), b('Steady', 'ثابتة'), b('Fast', 'سريعة')], seg: true, def: 1 },
    tiles: [{ label: b('Group pace', 'سرعة المجموعة'), v: '24', u: b(' km/h', ' كم/س'), dark: true }, { label: b('Loop', 'اللفة'), v: '22', u: b(' km', ' كم') }],
    facts: [b('Helmet required', 'الخوذة إلزامية'), b('No-drop ride', 'ما نترك أحد ورانا')],
    notes: { who: b('Sultan', 'سلطان'), lines: [b('Helmet required, no exceptions.', 'الخوذة إلزامية بدون استثناء.'), b('Café stop at 12 km, everyone pays their own.', 'وقفة كافيه عند ١٢ كم، وكل واحد يدفع حسابه.')] },
    cta: b('Ride with them', 'اطلع معهم'),
  },
  hiking: {
    deep: '#21160A', code: '4H',
    w: 330, h: 250, r: 26, color: '', map: 'topo', acc: '#FFD60A',
    marks: ({ trail }) => {
      const d = 'M30 230C70 220 80 180 120 176S160 150 170 130 200 110 210 92 226 72 232 66';
      return (
        <>
          {Array.from({ length: 8 }).map((_, i) => (
            <Ellipse key={i} cx={230 - i * 6} cy={70 + i * 9} rx={30 + i * 26} ry={18 + i * 17} fill="none" stroke="#C9BFA9" strokeWidth={1.2} opacity={1 - i * 0.1} transform={`rotate(-14 230 70)`} />
          ))}
          <Path d={d} fill="none" stroke="#FFD60A" strokeWidth={14} strokeLinecap="round" opacity={0.3} />
          <Path d={d} fill="none" stroke={trail} strokeWidth={3} strokeLinecap="round" strokeDasharray="6 6" />
          <Path d="M222 60 232 44 242 60Z" fill={trail} />
        </>
      );
    },
    pins: [
      { x: 30, y: 230, kind: 'spot', label: b('Trailhead', 'بداية المسار'), role: 0 },
      { x: 120, y: 176, kind: 'mark', label: b('2 KM', '٢ كم') },
      { x: 170, y: 130, kind: 'mark', label: b('VIEWPOINT', 'الإطلالة') },
      { x: 232, y: 30, kind: 'mark', label: b('SUMMIT · 1,131 M', 'القمة · ١١٣١ م') },
    ],
    pick: { label: b('Difficulty', 'الصعوبة'), codes: [b('Easy', 'سهل'), b('Moderate', 'متوسط'), b('Hard', 'صعب')], names: [b('Easy', 'سهل'), b('Moderate', 'متوسط'), b('Hard', 'صعب')], seg: true, def: 1 },
    tiles: [{ label: b('Elevation gain', 'الارتفاع'), v: '340', u: b(' m', ' م'), dark: true }, { label: b('Distance', 'المسافة'), v: '6.4', u: b(' km', ' كم') }],
    facts: [b('Car share from Hittin', 'نروح مع بعض من حطين')],
    notes: { who: b('Sultan', 'سلطان'), lines: [b('Cars leave Hittin at 2:00 pm — tell us if you need a seat.', 'السيارات تطلع من حطين ٢:٠٠ م — قل لنا إذا تبي مكان.'), b('Bring 2 L of water and a head torch.', 'جيب ٢ لتر موية وكشاف راس.'), b('Called off if there is a dust storm warning.', 'نلغي إذا فيه تحذير غبار.')] },
    cta: b('Join the hike', 'انضم للهايكنج'),
  },
  gym: {
    deep: '#111316', code: 'L',
    w: 250, h: 240, r: 22, color: '#2C2C2E', acc: '#30D158',
    marks: () => (
      <>
        {zone(10, 10, 110, 80, 'SQUAT', true)}
        {zone(130, 10, 110, 80, 'BENCH', false)}
        {zone(10, 100, 230, 50, 'DUMBBELLS', false)}
        {zone(10, 160, 110, 70, 'LEG PRESS', true)}
        {zone(130, 160, 110, 70, 'CABLES', false)}
      </>
    ),
    pins: [
      { x: 52, y: 62, kind: 'spot', label: b('Lifter', 'رافع'), role: 2 },
      { x: 88, y: 62, kind: 'taken', label: b('Hamad', 'حمد'), tone: '#E3E3DE' },
      { x: 65, y: 205, kind: 'spot', label: b('Spotter', 'سبوتر'), role: 2 },
      { x: 185, y: 50, kind: 'opp' }, { x: 125, y: 125, kind: 'opp' },
    ],
    pick: { label: b('Today', 'اليوم'), codes: [b('P', 'دفع'), b('PL', 'سحب'), b('L', 'رجل'), b('FB', 'كامل')], names: [b('Push', 'دفع'), b('Pull', 'سحب'), b('Legs', 'رجل'), b('Full body', 'جسم كامل')], def: 2 },
    tiles: [{ label: b('Main lift', 'التمرين الأساسي'), v: '4×8', dark: true }],
    facts: [b('Spotter needed', 'نحتاج سبوتر')],
    notes: { who: b('Hamad', 'حمد'), lines: [b('Bring your own belt and chalk.', 'جيب حزامك وطباشيرك.'), b('Members only — guest pass 50 SAR at the desk.', 'للأعضاء بس — تذكرة زائر ٥٠ ريال عند الاستقبال.')] },
    cta: b('Train together', 'تمرّنوا مع بعض'),
  },
  stretch: {
    deep: '#0B201B', code: '45',
    w: 280, h: 200, r: 22, color: '#5AAE9B', acc: '#FFFFFF',
    marks: () => (
      <>
        <Rect x={110} y={10} width={60} height={34} rx={10} fill="rgba(255,255,255,0.28)" />
        {[0, 1, 2, 3].map((i) => <Rect key={`a${i}`} x={14 + i * 66} y={70} width={54} height={50} rx={10} fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.35)" strokeWidth={1.2} />)}
        {[0, 1, 2, 3].map((i) => <Rect key={`b${i}`} x={14 + i * 66} y={136} width={54} height={50} rx={10} fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.35)" strokeWidth={1.2} />)}
      </>
    ),
    pins: [
      { x: 140, y: 27, kind: 'mark', label: b('COACH', 'المدرّب') },
      { x: 41, y: 95, kind: 'taken', tone: '#E3E3DE' }, { x: 107, y: 95, kind: 'taken', tone: '#C9C9C3' }, { x: 173, y: 95, kind: 'spot', label: b('Front', 'قدّام'), role: 0 }, { x: 239, y: 95, kind: 'taken', tone: '#D6D6D0' },
      { x: 41, y: 161, kind: 'spot', label: b('Back', 'ورا'), role: 1 }, { x: 107, y: 161, kind: 'taken', tone: '#E3E3DE' }, { x: 173, y: 161, kind: 'taken', tone: '#C9C9C3' }, { x: 239, y: 161, kind: 'spot', label: b('Back', 'ورا'), role: 1 },
    ],
    pick: { label: b('Your mat', 'مكانك'), codes: [b('Front', 'قدّام'), b('Back', 'ورا')], names: [b('Front row', 'الصف الأمامي'), b('Back row', 'الصف الخلفي')], seg: true, def: 0 },
    facts: [b('Mats provided', 'المات متوفر'), b('All levels', 'كل المستويات')],
    notes: { who: b('Ziyad', 'زياد'), lines: [b('Arrive 10 minutes early to set up.', 'تعال قبلها بـ١٠ دقايق.'), b('Comfortable clothes, no shoes on the mats.', 'لبس مريح، وبدون جزمة على المات.')] },
    cta: b('Book my mat', 'احجز مكاني'),
  },
};

/** Index of the spots you can take (kind 'spot'). */
export const spotsOf = (s: Spec) => s.pins.map((p, i) => (p.kind === 'spot' ? i : -1)).filter((i) => i >= 0);

/** The field with its pins. `sel` is the spot you picked; tapping another spot calls onPick. */
export function SportField({ id, sel, onPick, joined, badge }: { id: SportId; sel: number; onPick: (i: number) => void; joined: boolean; badge?: string }) {
  const { tr } = useL();
  const { dark } = useTheme();
  const s = SPECS[id];
  const surface = s.map === 'topo' ? (dark ? '#2A251A' : '#F2ECDD') : s.map ? (dark ? '#1E1E21' : '#F1F1F4') : s.color;
  const street = dark ? '#2E2E33' : '#E2E2E6';
  const trail = dark ? '#F2F2F7' : '#141414';
  const tag = (txt: string, light = false) => (
    <View style={{ marginTop: 3, paddingVertical: 2, paddingHorizontal: 7, borderRadius: 999, backgroundColor: light ? '#FFFFFF' : 'rgba(0,0,0,0.32)' }}>
      <T size={10} w={light ? 600 : 400} color={light ? '#141414' : '#FFFFFF'} align="center" lines={1}>{txt}</T>
    </View>
  );
  return (
    <View style={{ height: s.h + 44, borderRadius: 40, alignItems: 'center', justifyContent: 'center', direction: 'ltr' }}>
      <View style={{ position: 'absolute', width: 300, height: 220, borderRadius: 150, backgroundColor: s.acc, opacity: 0.12 }} />
      <View style={[{ width: s.w, height: s.h, borderRadius: s.r, backgroundColor: surface }, s.map ? null : { shadowColor: s.color, shadowOpacity: 0.4, shadowRadius: 16, shadowOffset: { width: 0, height: 10 }, elevation: 6 }]}>
        <View style={{ position: 'absolute', top: 0, left: 0, width: s.w, height: s.h, borderRadius: s.r, overflow: 'hidden' }}>
          <Svg width={s.w} height={s.h} viewBox={`0 0 ${s.w} ${s.h}`}>{s.marks({ street, trail })}</Svg>
        </View>
        {s.pins.map((p, i) => {
          const at = { position: 'absolute' as const, left: p.x - 40, top: p.y - 13, width: 80, alignItems: 'center' as const };
          if (p.kind === 'opp') return <View key={i} style={{ position: 'absolute', left: p.x - 5, top: p.y - 5, width: 10, height: 10, borderRadius: 5, backgroundColor: 'rgba(255,255,255,0.55)' }} />;
          if (p.kind === 'mark') return (
            <View key={i} style={{ position: 'absolute', left: p.x - 60, top: p.y - 11, width: 120, alignItems: 'center' }}>
              <View style={{ paddingVertical: 3, paddingHorizontal: 8, borderRadius: 999, backgroundColor: '#FFFFFF' }}><T size={10} w={600} color="#141414" align="center" lines={1}>{tr(...p.label!)}</T></View>
            </View>
          );
          if (p.kind === 'taken') return (
            <View key={i} style={at}>
              <View style={{ borderRadius: 14, borderWidth: 2, borderColor: '#FFFFFF' }}><Avatar size={24} tone={p.tone} /></View>
              {p.label ? tag(tr(...p.label)) : null}
            </View>
          );
          const mine = i === sel;
          return (
            <Press key={i} label={p.label ? tr(...p.label) : ''} onPress={() => onPick(i)} style={at}>
              {mine ? (
                <View style={[{ width: 26, height: 26, borderRadius: 13, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', borderWidth: 4, borderColor: s.acc === '#FFFFFF' ? '#141414' : s.acc }, glow(s.acc, 12)]}>
                  <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: s.acc === '#FFFFFF' ? '#141414' : s.acc }} />
                </View>
              ) : (
                <View style={{ width: 26, height: 26, borderRadius: 13, borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#FFFFFF', backgroundColor: 'rgba(255,255,255,0.16)', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="plus" size={11} stroke={3} color="#FFFFFF" />
                </View>
              )}
              {tag(mine ? (joined ? tr('You', 'أنت') : tr('Your spot', 'مكانك')) : p.label ? tr(...p.label) : '', mine)}
            </Press>
          );
        })}
      </View>
      {badge ? (
        <View style={{ position: 'absolute', right: 14, top: 8, minWidth: 40, paddingVertical: 9, paddingHorizontal: 10, borderRadius: 999, backgroundColor: dark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)' }}>
          <T size={12} w={600} align="center" lines={1}>{badge}</T>
        </View>
      ) : null}
    </View>
  );
}

/** "8:30 pm" → "20:30" for the clock pill. */
export function clock24(en: string) {
  const m = en.match(/(\d{1,2}):(\d{2})\s*(am|pm)/i);
  if (!m) return '';
  let h = Number(m[1]) % 12;
  if (m[3].toLowerCase() === 'pm') h += 12;
  return `${String(h).padStart(2, '0')}:${m[2]}`;
}
