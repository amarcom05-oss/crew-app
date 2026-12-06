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

export type Person = { id: string; name: B; age: number; gym: B; km: B; tone: string; sports: B; usually: B; showsUp: number; sessions: number; online?: boolean };
export const PEOPLE: Person[] = [
  { id: 'p1', name: ['Faisal', 'فيصل'], age: 26, gym: GYMS[0], km: ['2.1 km', '٢٫١ كم'], tone: '#CFCFD4', sports: ['Padel · Gym', 'بادل · جيم'], usually: ['7–9 pm', '٧–٩ م'], showsUp: 98, sessions: 54, online: true },
  { id: 'p2', name: ['Nawaf', 'نواف'], age: 24, gym: GYMS[0], km: ['0.9 km', '٠٫٩ كم'], tone: '#E3E3E8', sports: ['Padel', 'بادل'], usually: ['8–10 pm', '٨–١٠ م'], showsUp: 95, sessions: 31 },
  { id: 'p3', name: ['Hamad', 'حمد'], age: 29, gym: GYMS[0], km: ['0.6 km', '٠٫٦ كم'], tone: '#BDBDC2', sports: ['Gym · at the gym now', 'جيم · في النادي الحين'], usually: ['6–8 pm', '٦–٨ م'], showsUp: 97, sessions: 88, online: true },
  { id: 'p4', name: ['Yazeed', 'يزيد'], age: 22, gym: GYMS[1], km: ['1.8 km', '١٫٨ كم'], tone: '#D6D6DA', sports: ['Football', 'كورة'], usually: ['9–11 pm', '٩–١١ م'], showsUp: 91, sessions: 19 },
  { id: 'p5', name: ['Sultan', 'سلطان'], age: 31, gym: GYMS[2], km: ['2.4 km', '٢٫٤ كم'], tone: '#C9C9CE', sports: ['Cycling', 'دراجات'], usually: ['5–7 am', '٥–٧ ص'], showsUp: 99, sessions: 102 },
  { id: 'p6', name: ['Ziyad', 'زياد'], age: 27, gym: GYMS[0], km: ['1.1 km', '١٫١ كم'], tone: '#E3E3E8', sports: ['Run & walk', 'مشي وجري'], usually: ['6–7 am', '٦–٧ ص'], showsUp: 94, sessions: 40 },
];
export const REQUESTS: Record<string, { name: B; sub: B; tone: string }> = {
  r1: { name: ['Majed', 'ماجد'], sub: ['Wants to train · Gym · same gym', 'يبي يتمرّن معك · جيم · نفس النادي'], tone: '#D6D6DA' },
  r2: { name: ['Omar', 'عمر'], sub: ['Invited you to Friday football', 'دعاك لكورة الجمعة'], tone: '#C9C9CE' },
};
export const BLOCKED: Record<string, B> = { b1: ['Account 4821', 'حساب ٤٨٢١'], b2: ['Account 1290', 'حساب ١٢٩٠'] };
export const person = (id: string) => PEOPLE.find((p) => p.id === id) ?? PEOPLE[0];

export type OpenSession = { id: string; sport: SportId; time: B; where: B; filled: number; size: number; level: B; host: string; price: B };
export const OPEN: OpenSession[] = [
  { id: 's1', sport: 'padel', time: ['7:30 pm · 90 min', '٧:٣٠ م · ٩٠ دقيقة'], where: ['Al Malqa Courts · 0.4 km · 30 SAR', 'ملاعب الملقا · ٠٫٤ كم · ٣٠ ريال'], filled: 3, size: 4, level: ['B2', 'B2'], host: 'p1', price: ['30 SAR each', '٣٠ ريال للشخص'] },
  { id: 's2', sport: 'padel', time: ['9:00 pm · 60 min', '٩:٠٠ م · ٦٠ دقيقة'], where: ['Padel In, Hittin · 1.3 km · 35 SAR', 'بادل إن، حطين · ١٫٣ كم · ٣٥ ريال'], filled: 2, size: 4, level: ['Any level', 'كل المستويات'], host: 'p2', price: ['35 SAR each', '٣٥ ريال للشخص'] },
  { id: 's3', sport: 'padel', time: ['10:30 pm · 90 min', '١٠:٣٠ م · ٩٠ دقيقة'], where: ['The Padel Club, Al Yasmin · 2 km · 40 SAR', 'ذا بادل كلوب، الياسمين · ٢ كم · ٤٠ ريال'], filled: 1, size: 4, level: ['Strong', 'متقدم'], host: 'p4', price: ['40 SAR each', '٤٠ ريال للشخص'] },
  { id: 's4', sport: 'football', time: ['9:30 pm · 60 min', '٩:٣٠ م · ٦٠ دقيقة'], where: ['Al Nakheel pitch · 5-a-side · 25 SAR', 'ملعب النخيل · خماسي · ٢٥ ريال'], filled: 8, size: 10, level: ['Any level', 'كل المستويات'], host: 'p4', price: ['25 SAR each', '٢٥ ريال للشخص'] },
  { id: 's5', sport: 'gym', time: ['8:00 pm · 75 min', '٨:٠٠ م · ٧٥ دقيقة'], where: ['Fitness Time, Al Malqa · Legs', 'فتنس تايم، الملقا · رجل'], filled: 1, size: 2, level: ['Regular', 'متوسط'], host: 'p3', price: ['Free', 'مجاني'] },
  { id: 's6', sport: 'running', time: ['5:30 am · 8 km', '٥:٣٠ ص · ٨ كم'], where: ['Wadi Hanifa trail', 'ممشى وادي حنيفة'], filled: 4, size: 8, level: ['5:30 /km', '٥:٣٠ للكيلو'], host: 'p6', price: ['Free', 'مجاني'] },
];
/** Sessions for a sport; sports without sample data borrow the padel times. */
export const openFor = (id: SportId) => {
  const own = OPEN.filter((s) => s.sport === id);
  return own.length ? own : OPEN.filter((s) => s.sport === 'padel').map((s) => ({ ...s, id: `${id}-${s.id}`, sport: id }));
};
export const openById = (id: string) => {
  const direct = OPEN.find((s) => s.id === id);
  if (direct) return direct;
  const [sp, sid] = id.split('-');
  const base = OPEN.find((s) => s.id === sid) ?? OPEN[0];
  return { ...base, id, sport: (sp as SportId) || base.sport };
};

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
