/**
 * Sample content so every screen works end to end before the backend exists.
 * Each text is [English, Arabic]. Replace with API calls later (see README).
 */
export type B = [string, string];

export type SportId = 'padel' | 'football' | 'gym' | 'running' | 'tennis' | 'basketball' | 'volleyball' | 'cycling' | 'hiking' | 'pingpong' | 'stretch';

export const SPORTS: { id: SportId; name: B; img: any; color: string }[] = [
  { id: 'padel', name: ['Padel', 'بادل'], img: require('../assets/sports/padel.jpg'), color: '#2F6FD6' },
  { id: 'football', name: ['Football', 'كورة'], img: require('../assets/sports/football.jpg'), color: '#2E9E4F' },
  { id: 'gym', name: ['Gym', 'جيم'], img: require('../assets/sports/gym.jpg'), color: '#141414' },
  { id: 'running', name: ['Run & walk', 'مشي وجري'], img: require('../assets/sports/running.jpg'), color: '#FF6B3D' },
  { id: 'basketball', name: ['Basketball', 'سلة'], img: require('../assets/sports/basketball.jpg'), color: '#E8772E' },
  { id: 'tennis', name: ['Tennis', 'تنس'], img: require('../assets/sports/tennis.jpg'), color: '#C7D93A' },
  { id: 'volleyball', name: ['Volleyball', 'طائرة'], img: require('../assets/sports/volleyball.jpg'), color: '#F2B705' },
  { id: 'cycling', name: ['Cycling', 'دراجات'], img: require('../assets/sports/cycling.jpg'), color: '#7A5AF8' },
  { id: 'hiking', name: ['Hiking', 'هايكنج'], img: require('../assets/sports/hiking.jpg'), color: '#8A6A3B' },
  { id: 'pingpong', name: ['Ping pong', 'تنس طاولة'], img: require('../assets/sports/pingpong.jpg'), color: '#D64545' },
  { id: 'stretch', name: ['Yoga & stretch', 'يوغا وإطالة'], img: require('../assets/sports/stretch.jpg'), color: '#5AAE9B' },
];
export const sport = (id: SportId) => SPORTS.find((s) => s.id === id) ?? SPORTS[0];
/** Sports offered at sign-up (Yoga is a hub panel only). */
export const PICKABLE = SPORTS.filter((s) => s.id !== 'stretch');

export const GYMS: B[] = [['Fitness Time, Al Malqa', 'فتنس تايم، الملقا'], ['Gold’s Gym, Hittin', 'جولدز جيم، حطين'], ['Body Masters, Al Yasmin', 'بودي ماسترز، الياسمين']];

export const VENUES: { name: B; sub: B; km: number }[] = [
  { name: ['Al Malqa Courts', 'ملاعب الملقا'], sub: ['0.4 km · 4 courts · indoor & outdoor', '٠٫٤ كم · ٤ ملاعب · داخلي وخارجي'], km: 0.4 },
  { name: ['Padel In, Hittin', 'بادل إن، حطين'], sub: ['1.3 km · 6 courts · indoor', '١٫٣ كم · ٦ ملاعب · داخلي'], km: 1.3 },
  { name: ['The Padel Club, Al Yasmin', 'ذا بادل كلوب، الياسمين'], sub: ['2 km · 8 courts', '٢ كم · ٨ ملاعب'], km: 2 },
];

export const DAYS: B[] = [['Tonight', 'الليلة'], ['Mon 8', 'الإثنين ٨'], ['Tue 9', 'الثلاثاء ٩'], ['Wed 10', 'الأربعاء ١٠']];
export const TIMES: B[] = [['6:00 pm', '٦:٠٠ م'], ['7:00 pm', '٧:٠٠ م'], ['7:30 pm', '٧:٣٠ م'], ['8:00 pm', '٨:٠٠ م'], ['9:00 pm', '٩:٠٠ م'], ['10:30 pm', '١٠:٣٠ م']];
export const WEEK: B[] = [['S', 'ح'], ['M', 'ن'], ['T', 'ث'], ['W', 'ر'], ['T', 'خ'], ['F', 'ج'], ['S', 'س']];
export const LEVELS: B[] = [['New', 'مبتدئ'], ['Regular', 'متوسط'], ['Strong', 'متقدم']];

export type Person = { id: string; name: B; age: number; gym: B; km: B; tone: string; sports: B; play: SportId[]; usually: B; showsUp: number; sessions: number; online?: boolean };
export const PEOPLE: Person[] = [
  { id: 'p1', name: ['Faisal', 'فيصل'], age: 26, gym: GYMS[0], km: ['2.1 km', '٢٫١ كم'], tone: '#CFCFD4', sports: ['Padel · Gym', 'بادل · جيم'], play: ['padel', 'gym'], usually: ['7–9 pm', '٧–٩ م'], showsUp: 98, sessions: 54, online: true },
  { id: 'p2', name: ['Nawaf', 'نواف'], age: 24, gym: GYMS[0], km: ['0.9 km', '٠٫٩ كم'], tone: '#E3E3E8', sports: ['Padel', 'بادل'], play: ['padel'], usually: ['8–10 pm', '٨–١٠ م'], showsUp: 95, sessions: 31 },
  { id: 'p3', name: ['Hamad', 'حمد'], age: 29, gym: GYMS[0], km: ['0.6 km', '٠٫٦ كم'], tone: '#BDBDC2', sports: ['Gym · at the gym now', 'جيم · في النادي الحين'], play: ['gym'], usually: ['6–8 pm', '٦–٨ م'], showsUp: 97, sessions: 88, online: true },
  { id: 'p4', name: ['Yazeed', 'يزيد'], age: 22, gym: GYMS[1], km: ['1.8 km', '١٫٨ كم'], tone: '#D6D6DA', sports: ['Football', 'كورة'], play: ['football'], usually: ['9–11 pm', '٩–١١ م'], showsUp: 91, sessions: 19 },
  { id: 'p5', name: ['Sultan', 'سلطان'], age: 31, gym: GYMS[2], km: ['2.4 km', '٢٫٤ كم'], tone: '#C9C9CE', sports: ['Cycling', 'دراجات'], play: ['cycling'], usually: ['5–7 am', '٥–٧ ص'], showsUp: 99, sessions: 102 },
  { id: 'p6', name: ['Ziyad', 'زياد'], age: 27, gym: GYMS[0], km: ['1.1 km', '١٫١ كم'], tone: '#E3E3E8', sports: ['Run & walk', 'مشي وجري'], play: ['running'], usually: ['6–7 am', '٦–٧ ص'], showsUp: 94, sessions: 40 },
];
export const REQUESTS: Record<string, { name: B; sub: B; tone: string }> = {
  r1: { name: ['Majed', 'ماجد'], sub: ['Wants to train · Gym · same gym', 'يبي يتمرّن معك · جيم · نفس النادي'], tone: '#D6D6DA' },
  r2: { name: ['Omar', 'عمر'], sub: ['Invited you to Friday football', 'دعاك لكورة الجمعة'], tone: '#C9C9CE' },
};
export const BLOCKED: Record<string, B> = { b1: ['Account 4821', 'حساب ٤٨٢١'], b2: ['Account 1290', 'حساب ١٢٩٠'] };
export const person = (id: string) => PEOPLE.find((p) => p.id === id) ?? PEOPLE[0];

export type OpenSession = { id: string; sport: SportId; day: B; time: B; where: B; filled: number; size: number; level: B; host: string; price: B };
const T = (en: string, ar: string): B => [en, ar];
const TONIGHT = T('Tonight', 'الليلة');
export const OPEN: OpenSession[] = [
  { id: 's1', sport: 'padel', day: TONIGHT, time: T('7:30 pm · 90 min', '٧:٣٠ م · ٩٠ دقيقة'), where: T('Al Malqa Courts, Court 3 · 0.4 km', 'ملاعب الملقا، ملعب ٣ · ٠٫٤ كم'), filled: 3, size: 4, level: T('B2', 'B2'), host: 'p1', price: T('30 SAR each', '٣٠ ريال للشخص') },
  { id: 's2', sport: 'padel', day: TONIGHT, time: T('9:00 pm · 60 min', '٩:٠٠ م · ٦٠ دقيقة'), where: T('Padel In, Hittin · 1.3 km', 'بادل إن، حطين · ١٫٣ كم'), filled: 2, size: 4, level: T('Any level', 'كل المستويات'), host: 'p2', price: T('35 SAR each', '٣٥ ريال للشخص') },
  { id: 's3', sport: 'padel', day: TONIGHT, time: T('10:30 pm · 90 min', '١٠:٣٠ م · ٩٠ دقيقة'), where: T('The Padel Club, Al Yasmin · 2 km', 'ذا بادل كلوب، الياسمين · ٢ كم'), filled: 1, size: 4, level: T('Strong', 'متقدم'), host: 'p4', price: T('40 SAR each', '٤٠ ريال للشخص') },
  { id: 's4', sport: 'football', day: TONIGHT, time: T('9:00 pm · 60 min', '٩:٠٠ م · ٦٠ دقيقة'), where: T('Al Malqa Arena, Pitch 2 · 5-a-side', 'ملعب الملقا أرينا ٢ · خماسي'), filled: 8, size: 10, level: T('Mixed level', 'مستويات مختلفة'), host: 'p4', price: T('25 SAR each', '٢٥ ريال للشخص') },
  { id: 's5', sport: 'gym', day: T('Today', 'اليوم'), time: T('8:00 pm · 75 min', '٨:٠٠ م · ٧٥ دقيقة'), where: T('Fitness Time, Al Malqa · Legs day', 'فتنس تايم، الملقا · يوم الرجل'), filled: 1, size: 3, level: T('Regular', 'متوسط'), host: 'p3', price: T('Free', 'مجاني') },
  { id: 's6', sport: 'running', day: T('Tomorrow', 'بكرة'), time: T('5:45 am · 5 km', '٥:٤٥ ص · ٥ كم'), where: T('Wadi Hanifa trail · Gate 3', 'ممشى وادي حنيفة · بوابة ٣'), filled: 9, size: 12, level: T('All paces', 'كل السرعات'), host: 'p6', price: T('Free', 'مجاني') },
  { id: 's7', sport: 'tennis', day: T('Sat', 'السبت'), time: T('5:00 pm · 60 min', '٥:٠٠ م · ٦٠ دقيقة'), where: T('DQ Club, Court 1 · clay', 'نادي الحي الدبلوماسي، ملعب ١ · رملي'), filled: 1, size: 2, level: T('NTRP 3.5', 'NTRP 3.5'), host: 'p6', price: T('60 SAR each', '٦٠ ريال للشخص') },
  { id: 's8', sport: 'basketball', day: T('Fri', 'الجمعة'), time: T('8:30 pm · 60 min', '٨:٣٠ م · ٦٠ دقيقة'), where: T('King Fahd Sports City · 3v3 half court', 'مدينة الملك فهد الرياضية · ٣ ضد ٣'), filled: 5, size: 6, level: T('Casual', 'ودّية'), host: 'p6', price: T('15 SAR each', '١٥ ريال للشخص') },
  { id: 's9', sport: 'volleyball', day: TONIGHT, time: T('9:30 pm · 90 min', '٩:٣٠ م · ٩٠ دقيقة'), where: T('Diriyah Sports Park, Court A · 6v6', 'منتزه الدرعية الرياضي، ملعب A · ٦ ضد ٦'), filled: 11, size: 12, level: T('Indoor', 'صالة داخلية'), host: 'p2', price: T('15 SAR each', '١٥ ريال للشخص') },
  { id: 's10', sport: 'cycling', day: T('Sat', 'السبت'), time: T('6:15 am · 22 km', '٦:١٥ ص · ٢٢ كم'), where: T('King Salman Park loop', 'لفة حديقة الملك سلمان'), filled: 7, size: 10, level: T('24 km/h', '٢٤ كم/س'), host: 'p5', price: T('Free', 'مجاني') },
  { id: 's11', sport: 'hiking', day: T('Fri', 'الجمعة'), time: T('3:30 pm · ~4 h', '٣:٣٠ م · ~٤ ساعات'), where: T('Edge of the World · Jebel Tuwaiq', 'حافة العالم · جبل طويق'), filled: 12, size: 15, level: T('Moderate', 'متوسط'), host: 'p5', price: T('Car share', 'مشاركة سيارات') },
  { id: 's12', sport: 'pingpong', day: TONIGHT, time: T('8:00 pm · 45 min', '٨:٠٠ م · ٤٥ دقيقة'), where: T('The Spin Room, Olaya', 'سبن روم، العليا'), filled: 1, size: 2, level: T('First to 11', 'أول واحد يوصل ١١'), host: 'p4', price: T('20 SAR table', '٢٠ ريال الطاولة') },
  { id: 's13', sport: 'stretch', day: T('Tomorrow', 'بكرة'), time: T('7:00 am · 45 min', '٧:٠٠ ص · ٤٥ دقيقة'), where: T('Flow Studio, Hittin', 'فلو ستوديو، حطين'), filled: 5, size: 8, level: T('All levels', 'كل المستويات'), host: 'p6', price: T('40 SAR', '٤٠ ريال') },
  { id: 's14', sport: 'football', day: T('Fri', 'الجمعة'), time: T('10:00 pm · 90 min', '١٠:٠٠ م · ٩٠ دقيقة'), where: T('Al Nakheel pitch · 7-a-side', 'ملعب النخيل · سباعي'), filled: 9, size: 14, level: T('Any level', 'كل المستويات'), host: 'p4', price: T('30 SAR each', '٣٠ ريال للشخص') },
  { id: 's15', sport: 'gym', day: T('Tomorrow', 'بكرة'), time: T('6:00 am · 60 min', '٦:٠٠ ص · ٦٠ دقيقة'), where: T('Fitness Time, Al Malqa · Push day', 'فتنس تايم، الملقا · يوم الدفع'), filled: 1, size: 2, level: T('Strong', 'متقدم'), host: 'p3', price: T('Free', 'مجاني') },
];
export const openFor = (id: SportId) => OPEN.filter((s) => s.sport === id);
export const openById = (id: string) => OPEN.find((s) => s.id === id) ?? OPEN[0];

export type Msg = { id: string; me: boolean; text: B; voice?: boolean; invite?: boolean };
export const CHAT: Msg[] = [
  { id: 'm1', me: false, text: ['', ''], voice: true },
  { id: 'm2', me: true, text: ['Same, legs are my weak day. Tuesday works?', 'نفس الشي، تمرين الرجل نقطة ضعفي. يناسبك الثلاثاء؟'] },
  { id: 'm3', me: false, text: ['', ''], invite: true },
];

export const THREADS: { id: string; who: string; msg: B; time: B; unread: boolean; group?: boolean; name?: B }[] = [
  { id: 't1', who: 'p1', msg: ['Session invite · Legs Tue 8:00 pm', 'دعوة جلسة · رجل الثلاثاء ٨:٠٠ م'], time: ['8:05 pm', '٨:٠٥ م'], unread: true },
  { id: 't2', who: 'p2', msg: ['Nawaf: court 3 is booked ✔', 'نواف: حجزنا ملعب ٣ ✔'], time: ['7:40 pm', '٧:٤٠ م'], unread: true, group: true, name: ['Padel crew', 'شلّة البادل'] },
  { id: 't3', who: 'p3', msg: ['See you at the squat racks', 'نشوفك عند السكوات'], time: ['Yesterday', 'أمس'], unread: false },
  { id: 't4', who: 'p6', msg: ['Voice note · 0:14', 'رسالة صوتية · ٠:١٤'], time: ['Fri', 'الجمعة'], unread: false },
  { id: 't5', who: 'p5', msg: ['Ride Saturday? 6:15 am', 'طلعة السبت؟ ٦:١٥ ص'], time: ['Thu', 'الخميس'], unread: false },
];

export const FEED = [
  { id: 'f1', who: 'p2', kind: 'score' as const, where: ['Padel · Al Malqa Courts · 2h', 'بادل · ملاعب الملقا · قبل ساعتين'] as B, title: ['Won with Faisal', 'فاز مع فيصل'] as B, big: '6–4 6–3', sub: ['74 min · golden point', '٧٤ دقيقة · نقطة ذهبية'] as B, likes: 48, comments: 12 },
  { id: 'f2', who: 'p1', kind: 'run' as const, where: ['Morning run · Wadi Hanifa · 5h', 'جري الصباح · وادي حنيفة · قبل ٥ ساعات'] as B, title: ['Morning run', 'جري الصباح'] as B, big: '8.2', sub: ['km · 5:12 /km', 'كم · ٥:١٢ للكيلو'] as B, likes: 21, comments: 3 },
];
export const COMMENTS: { who: string; text: B; ago: B }[] = [
  { who: 'p1', text: ['That golden point though 🔥', 'النقطة الذهبية كانت نار 🔥'], ago: ['1h', 'ساعة'] },
  { who: 'p3', text: ['Rematch Thursday?', 'نعيدها الخميس؟'], ago: ['45m', '٤٥ د'] },
  { who: 'p4', text: ['Count me in next time', 'حسبوني معكم المرة الجاية'], ago: ['20m', '٢٠ د'] },
];

export const NOTICES = [
  { id: 'n1', kind: 'invite', who: 'p1', text: ['<b>Faisal</b> sent you a session invite · Legs Tue 8:00 pm', '<b>فيصل</b> أرسل لك دعوة جلسة · رجل الثلاثاء ٨:٠٠ م'] as B, ago: ['8:05 pm', '٨:٠٥ م'] as B, today: true },
  { id: 'n2', kind: 'padel', who: 'p2', text: ['<b>Nawaf</b> joined your padel session. 1 spot left.', '<b>نواف</b> انضم لجلسة البادل. باقي مكان واحد.'] as B, ago: ['7:40 pm', '٧:٤٠ م'] as B, today: true },
  { id: 'n3', kind: 'split', who: '', text: ['Split a tub · 3 of 4 shares claimed', 'قسّم علبة · ٣ من ٤ حصص محجوزة'] as B, ago: ['6:12 pm', '٦:١٢ م'] as B, today: true },
  { id: 'n4', kind: 'rate', who: 'p3', text: ['<b>Hamad</b> gave you <b>On time</b> and <b>Good spotter</b>', '<b>حمد</b> قيّمك <b>ملتزم بالوقت</b> و<b>سبوتر ممتاز</b>'] as B, ago: ['Yesterday', 'أمس'] as B, today: false },
  { id: 'n5', kind: 'streak', who: '', text: ['12-day streak! Keep it going tonight.', '١٢ يوم متتالية! كمّل الليلة.'] as B, ago: ['Yesterday', 'أمس'] as B, today: false },
];
