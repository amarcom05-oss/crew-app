/**
 * Sample content so every screen works end to end before the backend exists.
 * Each text is [English, Arabic]. Replace with API calls later (see README).
 */
export type B = [string, string];
export type SportId = 'padel' | 'football' | 'gym' | 'running' | 'tennis' | 'basketball' | 'cycling' | 'swim' | 'volleyball' | 'hiking' | 'pingpong' | 'stretch';
const L = (en: string, ar: string): B => [en, ar];

export const SPORT: Record<SportId, B> = {
  padel: L('Padel', 'بادل'), football: L('Football', 'كورة'), gym: L('Gym', 'جيم'), running: L('Run & walk', 'مشي وجري'), tennis: L('Tennis', 'تنس'), basketball: L('Basketball', 'سلة'),
  cycling: L('Cycling', 'دراجات'), swim: L('Swimming', 'سباحة'), volleyball: L('Volleyball', 'طائرة'), hiking: L('Hiking', 'هايكنج'), pingpong: L('Ping pong', 'تنس طاولة'), stretch: L('Yoga & stretch', 'يوغا وإطالة'),
};
/** Short names for tight places. */
export const SHORT: Partial<Record<SportId, B>> = { running: L('Run, walk', 'مشي وجري'), swim: L('Swim', 'سباحة'), stretch: L('Yoga', 'يوغا') };
/** Sports that have their own character, then the ones that don't have one yet. */
export const MAIN: SportId[] = ['padel', 'football', 'gym', 'running', 'tennis', 'basketball', 'cycling', 'swim'];
export const MORE: SportId[] = ['volleyball', 'hiking', 'pingpong', 'stretch'];

export const NAME = { you: L('You', 'أنت'), saud: L('Saud', 'سعود'), mishal: L('Mishal', 'مشعل'), turki: L('Turki', 'تركي'), faisal: L('Faisal', 'فيصل'), noura: L('Noura', 'نورة'), reem: L('Reem', 'ريم'), lama: L('Lama', 'لمى') };
export const GYMS: B[] = [L('Fitness Time, Al Malqa', 'فتنس تايم، الملقا'), L('Gold’s Gym, Hittin', 'جولدز جيم، حطين'), L('Body Masters, Al Yasmin', 'بودي ماسترز، الياسمين')];
export type Person = { id: string; k: SportId; name: B; age: number; gym: B; km: string; does: B; play: [SportId, B][]; usually: B; showsUp: number; sessions: number; online?: boolean; /** who sees this profile and can write to it */ who?: For };
export const PEOPLE: Person[] = [
  { id: 'saud', k: 'tennis', name: NAME.saud, age: 27, gym: GYMS[0], km: '2.1', does: L('Tennis, padel', 'تنس، بادل'), play: [['tennis', L('NTRP 3.5', 'NTRP 3.5')], ['padel', L('B2, left side', 'B2، يسار')]], usually: L('7–9 pm', '٧–٩ م'), showsUp: 98, sessions: 54, online: true },
  { id: 'mishal', k: 'basketball', name: NAME.mishal, age: 24, gym: GYMS[0], km: '0.9', does: L('Basketball, padel', 'سلة، بادل'), play: [['basketball', L('Point guard', 'صانع ألعاب')], ['padel', L('B1, right side', 'B1، يمين')]], usually: L('8–10 pm', '٨–١٠ م'), showsUp: 95, sessions: 31 },
  { id: 'reem', k: 'gym', name: NAME.reem, age: 29, gym: GYMS[0], km: '0.6', does: L('Gym, there right now', 'جيم، في النادي الحين'), play: [['gym', L('Legs and back', 'أرجل وظهر')], ['swim', L('Easy lanes', 'سباحة خفيفة')]], usually: L('6–8 pm', '٦–٨ م'), showsUp: 97, sessions: 88, online: true },
  { id: 'faisal', k: 'football', name: NAME.faisal, age: 22, gym: GYMS[1], km: '1.8', does: L('Football', 'كورة'), play: [['football', L('Keeper', 'حارس')], ['tennis', L('Beginner', 'مبتدئ')]], usually: L('9–11 pm', '٩–١١ م'), showsUp: 91, sessions: 19 },
  { id: 'turki', k: 'cycling', name: NAME.turki, age: 31, gym: GYMS[2], km: '2.4', does: L('Cycling, padel', 'دراجات، بادل'), play: [['cycling', L('24 km/h', '٢٤ كم/س')], ['padel', L('B2, right side', 'B2، يمين')]], usually: L('5–7 am', '٥–٧ ص'), showsUp: 99, sessions: 102 },
  { id: 'noura', k: 'running', name: NAME.noura, age: 27, gym: GYMS[0], km: '1.1', does: L('Run & walk', 'مشي وجري'), play: [['running', L('5:12 per km', '٥:١٢ للكيلو')], ['stretch', L('Mornings', 'الصبح')]], usually: L('6–7 am', '٦–٧ ص'), showsUp: 94, sessions: 40 },
  { id: 'lama', k: 'swim', name: NAME.lama, age: 26, gym: GYMS[0], km: '0.8', does: L('Swimming, gym', 'سباحة، جيم'), play: [['swim', L('Easy lanes', 'سباحة خفيفة')], ['gym', L('Light weights', 'أوزان خفيفة')]], usually: L('7–9 pm', '٧–٩ م'), showsUp: 96, sessions: 27, who: 'women' },
];
const WOMEN = ['reem', 'noura', 'lama'];
export const isWoman = (id: string) => WOMEN.includes(id);
/** The Arabic word for a host changes with who it is said of. */
export const hostAr = (she: boolean) => (she ? 'المنظّمة' : 'المنظّم');
export const person = (id?: string) => PEOPLE.find((p) => p.id === id) ?? PEOPLE[0];
export const REQUESTS: Record<string, { k: SportId; name: B; sub: B }> = {
  r1: { k: 'basketball', name: L('Majed', 'ماجد'), sub: L('Wants to train at your gym', 'يبي يتمرّن معك، نفس النادي') }, r2: { k: 'swim', name: L('Omar', 'عمر'), sub: L('Invited you to Friday football', 'دعاك لكورة الجمعة') },
};
export const BLOCKED: Record<string, { k: SportId; name: B }> = { b1: { k: 'swim', name: L('Account 4821', 'حساب ٤٨٢١') }, b2: { k: 'football', name: L('Account 1290', 'حساب ١٢٩٠') } };
/** Anyone you can report or block, also someone who only sent a request. Never falls back to another person. */
export const known = (id = ''): { k: SportId; name: B } => PEOPLE.find((p) => p.id === id) ?? REQUESTS[id] ?? BLOCKED[id] ?? { k: 'gym', name: L('This person', 'هذا الشخص') };

/** Sports with no court: people meet at one spot and go from there. */
export const OUT: SportId[] = ['running', 'cycling', 'hiking'];
export type Place = { name: B; sub: B; /** the spot where people meet */ meet?: B; /** its pin on the map */ link?: string; /** typed in by the host */ own?: boolean };
/** A meeting point someone typed in. */
export type Meet = { name: string; link: string };
/** Where each sport is played. */
export const VENUES: Record<SportId, Place[]> = {
  padel: [
    { name: L('Al Malqa Courts', 'ملاعب الملقا'), sub: L('0.4 km, 4 courts, indoor and outdoor', '٠٫٤ كم، ٤ ملاعب، داخلي وخارجي') },
    { name: L('Padel In, Hittin', 'بادل إن، حطين'), sub: L('1.3 km, 6 courts, indoor', '١٫٣ كم، ٦ ملاعب، داخلي') },
    { name: L('The Padel Club, Al Yasmin', 'ذا بادل كلوب، الياسمين'), sub: L('2 km, 8 courts', '٢ كم، ٨ ملاعب') },
  ],
  football: [{ name: L('Al Malqa Arena', 'الملقا أرينا'), sub: L('5-a-side pitches', 'ملاعب خماسية') }, { name: L('Al Nakheel', 'النخيل'), sub: L('7-a-side pitch', 'ملعب سباعي') }],
  gym: [{ name: GYMS[0], sub: L('Gym', 'نادي رياضي') }, { name: GYMS[1], sub: L('Gym', 'نادي رياضي') }, { name: GYMS[2], sub: L('Gym', 'نادي رياضي') }],
  running: [{ name: L('Wadi Hanifa trail', 'ممشى وادي حنيفة'), sub: L('5 km loop', 'لفة ٥ كم'), meet: L('Gate 3', 'بوابة ٣') }],
  tennis: [{ name: L('DQ Club', 'نادي الحي الدبلوماسي'), sub: L('Clay court', 'ملعب ترابي') }],
  basketball: [{ name: L('King Fahd Sports City', 'مدينة الملك فهد الرياضية'), sub: L('Half court', 'نص ملعب') }],
  cycling: [{ name: L('King Salman Park', 'حديقة الملك سلمان'), sub: L('The loop, 22 km', 'اللفة، ٢٢ كم'), meet: L('Main gate', 'البوابة الرئيسية') }],
  swim: [{ name: L('Al Nakheel pool', 'مسبح النخيل'), sub: L('25 m', '٢٥ متر') }],
  volleyball: [{ name: L('Diriyah Sports Park', 'منتزه الدرعية الرياضي'), sub: L('Indoor court', 'صالة داخلية') }],
  hiking: [{ name: L('Edge of the World', 'حافة العالم'), sub: L('Jebel Tuwaiq, share cars', 'جبل طويق، مشاركة سيارات'), meet: L('Trail car park', 'مواقف بداية المسار') }],
  pingpong: [{ name: L('The Spin Room, Olaya', 'سبن روم، العليا'), sub: L('Tables by the hour', 'طاولات بالساعة') }],
  stretch: [{ name: L('Flow Studio, Hittin', 'فلو ستوديو، حطين'), sub: L('Studio', 'ستوديو') }],
};
/** A saved number may be from another sport's list, so it falls back to the first place. */
export const placeAt = (s: SportId, i: number): Place => VENUES[s][i] ?? VENUES[s][0];
/** The place of a session you make. A `venue` of -1 is your own meeting point. */
export const spotOf = (d: { sport: SportId; venue: number; meet?: Meet }): Place => (d.venue < 0 && d.meet && OUT.includes(d.sport)
  ? { name: [d.meet.name, d.meet.name], sub: d.meet.link ? L('Your pin on Maps', 'مكانك على الخرائط') : L('Your meeting point', 'مكان التجمّع اللي حطيته'), link: d.meet.link || undefined, own: true } : placeAt(d.sport, d.venue));
/** The map link inside pasted text, from Google or Apple Maps, or nothing. Only the maps themselves: not another site, and not a page of theirs that sends you on to one. */
const MAP = /(?:^|[^\w.-])((?:maps\.app\.goo\.gl\/|goo\.gl\/maps\/|(?:www\.|maps\.)?google\.(?:com(?:\.(?:sa|kw|qa|bh|om|eg|lb))?|ae|jo|iq|co\.uk)\/maps[/?]|maps\.google\.com\/?\?|maps\.apple\.com\/?\?|maps\.apple\.com\/(?:place|p|search|directions|look-around|guides)[/?]|maps\.apple\/p\/)\S+)/i;
export const mapLink = (t: string) => { const u = t.match(MAP)?.[1].replace(/[)\]}>.,،؛;:!'"»”]+$/, ''); return u && !/[/\\](?:\.|%2e){1,2}(?:[/\\?#]|$)/i.test(u.split('?')[0]) ? `https://${u}` : ''; };
const WD: B[] = [L('Sun', 'الأحد'), L('Mon', 'الإثنين'), L('Tue', 'الثلاثاء'), L('Wed', 'الأربعاء'), L('Thu', 'الخميس'), L('Fri', 'الجمعة'), L('Sat', 'السبت')];
/** The day `add` days from now, as [weekday, date]. */
export const dayAt = (add: number): [B, number] => { const d = new Date(); d.setDate(d.getDate() + add); return [WD[d.getDay()], d.getDate()]; };
/** Days until the next given weekday (0 = Sunday), never today. */
export const until = (wd: number) => ((wd - new Date().getDay() + 6) % 7) + 1;
const named = (add: number): B => { const [w, d] = dayAt(add); return L(`${w[0]} ${d}`, `${w[1]} ${String(d).replace(/[0-9]/g, (x) => '٠١٢٣٤٥٦٧٨٩'[+x])}`); };
export const DAYS: B[] = [L('Today', 'اليوم'), ...[1, 2, 3].map(named)];
/** How many days away an open session is: tonight, tomorrow, and the first day of the weekend that comes after them. */
const AWAY = [0, 1, until(5) > 1 ? until(5) : until(6)];
let today = new Date().toDateString();
/** After midnight the days get their new names. Says whether a new day has begun. */
export const newDay = () => { const now = new Date().toDateString(); if (now === today) return false; today = now; AWAY[2] = until(5) > 1 ? until(5) : until(6); WHEN[2] = named(AWAY[2]); [1, 2, 3].forEach((i) => { DAYS[i] = named(i); }); return true; };
/** The moment a day and a time come to, the day counted from today. */
export const momentOf = (days: number, t: B) => { const d = new Date(); d.setHours(0, clock(t), 0, 0); d.setDate(d.getDate() + days); return d.getTime(); };
/** How many days from today a moment is. */
export const daysTo = (at: number) => Math.round((new Date(at).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 864e5);
/** What to call the day of a moment. */
export const dayName = (at: number): B => { const days = daysTo(at); return days === 0 ? (new Date(at).getHours() >= 17 ? L('Tonight', 'الليلة') : L('Today', 'اليوم')) : days === 1 ? L('Tomorrow', 'بكرة') : named(days); };
/** The same, with its date: for people who read it later. */
export const dayInFull = (at: number): B => { const days = daysTo(at), a = dayName(at), d = named(days); return days > 1 || days < 0 ? d : L(`${a[0]}, ${d[0]}`, `${a[1]} ${d[1]}`); };
export const WHEN: B[] = [L('Tonight', 'الليلة'), L('Tomorrow', 'بكرة'), named(AWAY[2])];
export const TIMES: B[] = [L('6:00 pm', '٦:٠٠ م'), L('7:00 pm', '٧:٠٠ م'), L('7:30 pm', '٧:٣٠ م'), L('8:00 pm', '٨:٠٠ م'), L('9:00 pm', '٩:٠٠ م'), L('10:30 pm', '١٠:٣٠ م'),
  /* saved sessions keep the number of their time, so new ones go at the end */ L('5:30 am', '٥:٣٠ ص'), L('6:30 am', '٦:٣٠ ص'), L('8:00 am', '٨:٠٠ ص'), L('10:00 am', '١٠:٠٠ ص'), L('4:00 pm', '٤:٠٠ م'), L('5:00 pm', '٥:٠٠ م')];
/** Minutes since midnight. */
export const clock = (t: B) => { const [, h, m, half] = t[0].match(/(\d+):(\d+) (am|pm)/)!; return ((+h % 12) + (half === 'pm' ? 12 : 0)) * 60 + +m; };
/** The times from morning to night, as places in TIMES. */
export const FROM_MORNING = TIMES.map((_, i) => i).sort((x, y) => clock(TIMES[x]) - clock(TIMES[y]));
/** Too early for Ramadan mode. The sun sets a little before 6 in Riyadh in the coming Ramadans, and people eat first. */
export const beforeIftar = (t: number) => clock(TIMES[t]) < 19 * 60;
export const WEEK: B[] = [L('S', 'ح'), L('M', 'ن'), L('T', 'ث'), L('W', 'ر'), L('T', 'خ'), L('F', 'ج'), L('S', 'س')];
export const LEVELS: B[] = [L('New', 'مبتدئ'), L('Regular', 'متوسط'), L('Strong', 'متقدم')];

/* ---------- who a session is for ---------- */
/** Who sees a session and can join it. */
export type For = 'all' | 'women' | 'men';
/** What you said about yourself. Empty until you say it, and never shown to anyone. */
export type Me = '' | 'woman' | 'man';
/** The sessions that are only for people like you. */
export const yours = (me: Me): For => (me === 'woman' ? 'women' : me === 'man' ? 'men' : 'all');
/** Whether you see a session and can join it. One saved before there was a choice is for everyone. */
export const fits = (who: For | undefined, me: Me) => !who || who === 'all' || who === yours(me);
export const ONLY: Record<For, B> = { all: L('For everyone', 'للكل'), women: L('Women only', 'للنساء بس'), men: L('Men only', 'للرجال بس') };
/** The same, as the answer to "who sees it and can join?" */
export const WHOM: Record<For, B> = { all: L('Everyone', 'الكل'), women: L('Women', 'النساء بس'), men: L('Men', 'الرجال بس') };
export const SEES: Record<For, B> = { all: L('Anyone sees it and can join, men and women.', 'يشوفها وينضم لها أي أحد، رجال ونساء.'), women: L('Men don’t see it and can’t join.', 'ما تطلع للرجال، وما يقدرون ينضمون لها.'), men: L('Women don’t see it and can’t join.', 'ما تطلع للنساء، وما يقدرون ينضمون لها.') };

/** Who sees your profile and your posts, and can write to you. Someone in your crew, and someone you wrote to first, always can. */
export const reaches = (id: string, seenBy: For) => seenBy === 'all' || seenBy === (isWoman(id) ? 'women' : 'men');
/** The people whose profiles you see. `near`: the ones in your crew or your chats, who stay even if you are not who they show themselves to. */
export const around = (me: Me, near: (id: string) => boolean = () => false) => PEOPLE.filter((p) => fits(p.who, me) || near(p.id));
export const YOURS: Record<For, B> = { all: L('Men and women. Someone new has to send you a request first.', 'رجال ونساء، واللي ما تعرفه يرسل لك طلب أول.'), women: L('You and your posts don’t show to men, and they can’t message you.', 'الرجال ما يشوفونك ولا منشوراتك، ولا يقدرون يراسلونك.'), men: L('You and your posts don’t show to women, and they can’t message you.', 'النساء ما يشوفونك ولا منشوراتك، ولا يقدرون يراسلونك.') };
/** Who someone only shows themselves to, if that leaves you out. Being in your crew or having written to them keeps their page open. */
export const veiled = (id: string, me: Me, crew: string[], chats: Record<string, unknown[]>): For | null => { const p = PEOPLE.find((x) => x.id === id); return p?.who && !fits(p.who, me) && !crew.includes(id) && !chats[id]?.length ? p.who : null; };
/** Whether only your crew can see you: you chose that, or you chose your gym and have not said which. */
export const crewOnly = (findMe: string, gym: number) => findMe === 'crew' || (findMe === 'gym' && gym < 0);
/** In a session open to everyone, what the ones you keep your profile from can still see. */
export const NAMED: Record<For, B> = { all: L('', ''), women: L('Men see your name, not your profile.', 'الرجال يشوفون اسمك بس، مو ملفك.'), men: L('Women see your name, not your profile.', 'النساء يشوفون اسمك بس، مو ملفك.') };
/** The same, on someone else's profile. */
export const THEIRS: Record<For, B> = { all: L('', ''), women: L('Men don’t see this profile and can’t message her.', 'الرجال ما يشوفون ملفها، وما يقدرون يراسلونها.'), men: L('Women don’t see this profile and can’t message him.', 'النساء ما يشوفون ملفه، وما يقدرون يراسلونه.') };

/* ---------- open sessions: time, length and price, place, players in, places, level, day (0 tonight, 1 tomorrow, 2 weekend), and who it is for ---------- */
const G: Record<SportId, [B, B, B, number, number, B | string, number, For?][]> = { padel: [[L('7:30 pm', '٧:٣٠ م'), L('90 min, 90 SAR each', '٩٠ دقيقة، ٩٠ ريال للشخص'), L('Al Malqa Courts, 0.4 km', 'ملاعب الملقا، ٠٫٤ كم'), 3, 4, L('Regular, B2', 'متوسط، B2'), 0], [L('9:00 pm', '٩:٠٠ م'), L('60 min, 70 SAR each', '٦٠ دقيقة، ٧٠ ريال للشخص'), L('Padel In, Hittin, 1.3 km', 'بادل إن، حطين، ١٫٣ كم'), 2, 4, L('Any level', 'كل المستويات'), 0], [L('10:30 pm', '١٠:٣٠ م'), L('90 min, 80 SAR each', '٩٠ دقيقة، ٨٠ ريال للشخص'), L('The Padel Club, Al Yasmin, 2 km', 'ذا بادل كلوب، الياسمين، ٢ كم'), 1, 4, L('Strong', 'متقدم'), 0], [L('8:00 pm', '٨:٠٠ م'), L('90 min, 85 SAR each', '٩٠ دقيقة، ٨٥ ريال للشخص'), L('Al Malqa Courts, 0.4 km', 'ملاعب الملقا، ٠٫٤ كم'), 2, 4, L('Any level', 'كل المستويات'), 1], [L('8:30 pm', '٨:٣٠ م'), L('90 min, 75 SAR each', '٩٠ دقيقة، ٧٥ ريال للشخص'), L('Padel In, Hittin, 1.3 km', 'بادل إن، حطين، ١٫٣ كم'), 2, 4, L('Regular', 'متوسط'), 1, 'men']],
  football: [[L('9:00 pm', '٩:٠٠ م'), L('60 min, 25 SAR each', '٦٠ دقيقة، ٢٥ ريال للشخص'), L('Al Malqa Arena, 5-a-side', 'الملقا أرينا، خماسي'), 8, 10, L('Mixed level', 'مستويات مختلفة'), 1], [L('10:00 pm', '١٠:٠٠ م'), L('90 min, 30 SAR each', '٩٠ دقيقة، ٣٠ ريال للشخص'), L('Al Nakheel, 7-a-side', 'النخيل، سباعي'), 9, 14, L('Any level', 'كل المستويات'), 2], [L('9:30 pm', '٩:٣٠ م'), L('60 min, 25 SAR each', '٦٠ دقيقة، ٢٥ ريال للشخص'), L('Al Malqa Arena, 5-a-side', 'الملقا أرينا، خماسي'), 8, 10, L('Any level', 'كل المستويات'), 0, 'men']], gym: [[L('8:00 pm', '٨:٠٠ م'), L('75 min, free', '٧٥ دقيقة، مجاني'), L('Fitness Time, legs day', 'فتنس تايم، تمرين أرجل'), 1, 3, L('Regular', 'متوسط'), 0], [L('6:00 am', '٦:٠٠ ص'), L('60 min, free', '٦٠ دقيقة، مجاني'), L('Fitness Time, push day', 'فتنس تايم، يوم الدفع'), 1, 2, L('Strong', 'متقدم'), 1], [L('8:30 pm', '٨:٣٠ م'), L('60 min, free', '٦٠ دقيقة، مجاني'), L('Fitness Time, women’s section', 'فتنس تايم، قسم السيدات'), 1, 3, L('Any level', 'كل المستويات'), 0, 'women']],
  running: [[L('5:45 am', '٥:٤٥ ص'), L('5 km, free', '٥ كم، مجاني'), L('Wadi Hanifa, Gate 3', 'وادي حنيفة، بوابة ٣'), 9, 12, L('All paces', 'كل السرعات'), 1], [L('5:00 pm', '٥:٠٠ م'), L('3 km walk, free', 'مشي ٣ كم، مجاني'), L('Wadi Hanifa, Gate 3', 'وادي حنيفة، بوابة ٣'), 4, 8, L('Easy pace', 'على مهل'), 1, 'women']], basketball: [[L('8:30 pm', '٨:٣٠ م'), L('60 min, 15 SAR each', '٦٠ دقيقة، ١٥ ريال للشخص'), L('King Fahd Sports City, 3v3', 'مدينة الملك فهد، ٣ ضد ٣'), 5, 6, L('Casual', 'ودّية'), 0]], tennis: [[L('5:00 pm', '٥:٠٠ م'), L('60 min, 60 SAR each', '٦٠ دقيقة، ٦٠ ريال للشخص'), L('DQ Club, court 1, clay', 'الحي الدبلوماسي، ملعب ١'), 1, 2, L('Regular, NTRP 3.5', 'متوسط، NTRP 3.5'), 1]], cycling: [[L('6:15 am', '٦:١٥ ص'), L('22 km, free', '٢٢ كم، مجاني'), L('King Salman Park loop', 'لفة حديقة الملك سلمان'), 7, 10, L('24 km/h', '٢٤ كم/س'), 1]],
  swim: [[L('8:00 pm', '٨:٠٠ م'), L('45 min, 35 SAR each', '٤٥ دقيقة، ٣٥ ريال للشخص'), L('Al Nakheel pool, 25 m', 'مسبح النخيل، ٢٥ متر'), 4, 6, L('Any level', 'كل المستويات'), 0], [L('7:00 pm', '٧:٠٠ م'), L('45 min, 35 SAR each', '٤٥ دقيقة، ٣٥ ريال للشخص'), L('Al Nakheel pool, 25 m', 'مسبح النخيل، ٢٥ متر'), 3, 6, L('Any level', 'كل المستويات'), 0, 'women']], volleyball: [[L('9:30 pm', '٩:٣٠ م'), L('90 min, 15 SAR each', '٩٠ دقيقة، ١٥ ريال للشخص'), L('Diriyah Sports Park, 6v6', 'منتزه الدرعية، ٦ ضد ٦'), 11, 12, L('Indoor', 'صالة داخلية'), 0]], hiking: [[L('3:30 pm', '٣:٣٠ م'), L('about 4 h, share cars', '٤ ساعات، مشاركة سيارات'), L('Edge of the World', 'حافة العالم'), 12, 15, L('Moderate', 'متوسط'), 2]], pingpong: [[L('8:00 pm', '٨:٠٠ م'), L('45 min, 20 SAR a table', '٤٥ دقيقة، ٢٠ ريال للطاولة'), L('The Spin Room, Olaya', 'سبن روم، العليا'), 1, 2, L('First to 11', 'أول واحد يوصل ١١'), 0]], stretch: [[L('7:00 am', '٧:٠٠ ص'), L('45 min, 40 SAR each', '٤٥ دقيقة، ٤٠ ريال للشخص'), L('Flow Studio, Hittin', 'فلو ستوديو، حطين'), 5, 8, L('All levels', 'كل المستويات'), 1]] };
export type OpenSession = { id: string; sport: SportId; time: B; about: B; where: B; filled: number; size: number; level: B | string; day: number; who: For };
export const OPEN: OpenSession[] = (Object.keys(G) as SportId[]).flatMap((sport) => G[sport].map((g, i) => ({ id: `${sport}-${i}`, sport, time: g[0], about: g[1], where: g[2], filled: g[3], size: g[4], level: g[5], day: g[6], who: g[7] ?? 'all' })));
/** The sessions of a sport that you can join, the soonest first. */
export const openFor = (s: SportId, me: Me) => SOONEST.filter((o) => o.sport === s && fits(o.who, me));
/** The place of an open session: its text starts with the place's name. */
export const placeOf = (o: OpenSession): Place => VENUES[o.sport].find((v) => o.where[0].startsWith(v.name[0].split(',')[0])) ?? VENUES[o.sport][0];
/** The examples come back every day. The plain id is the one on offer now, and one you joined for another day is kept as `id~moment`. */
export const openById = (id?: string) => { const plain = id?.split('~')[0]; return OPEN.find((o) => o.id === plain); };
/** When an open session starts. */
export const dueFor = (o: OpenSession) => momentOf(AWAY[o.day], o.time);
/** When the session behind an id starts: a kept one says so itself, and `due` has the moment of the ones you joined. */
export const momentIn = (id: string, due: Record<string, number> = {}) => { const o = openById(id), kept = +(id.split('~')[1] ?? 0); return kept || due[id] || (o ? dueFor(o) : 0); };
type Yours = { joined: string[]; due: Record<string, number>; spots: Record<string, number>; roles: Record<string, number>; chats: Record<string, any[]> };
/** Once the example on offer is for another day than the one you joined, yours moves to an id of its own, with your place and your chat, so that you can join the next one too. */
export const pinned = (st: Yours): Yours | null => {
  const old = st.joined.filter((id) => { const o = openById(id); return !!o && !id.includes('~') && !!st.due[id] && daysTo(st.due[id]) !== daysTo(dueFor(o)); }); if (!old.length) return null;
  const to = (id: string) => (old.includes(id) ? `${id}~${st.due[id]}` : id), move = <T,>(r: Record<string, T> = {}, p = '') => Object.fromEntries(Object.entries(r).map(([k, v]) => [k.startsWith(p) ? p + to(k.slice(p.length)) : k, v])) as Record<string, T>;
  return { joined: st.joined.map(to), due: Object.fromEntries(Object.entries(st.due).filter(([id]) => !old.includes(id))), spots: move(st.spots), roles: move(st.roles), chats: move(st.chats, 'g-') };
};
/** All of them, the soonest first. */
export const SOONEST = [...OPEN].sort((x, y) => x.day - y.day || clock(x.time) - clock(y.time));
/** The people we know who are in an open session, its host first. */
export const inIt = (o: OpenSession): Person[] => { const q = specOf(o); return [...new Set([PEOPLE.find((p) => p.name[0] === q.by[0]), ...q.p.map((p) => (p[0] === 't' ? PEOPLE.find((x) => x.k === p[4]) : undefined))])].filter((p): p is Person => !!p).slice(0, o.filled); };
/** When a session of yours starts. One saved without its moment has the time it was made in its id. */
type Mine = { id: string; sport: SportId; day: number; time: number; venue: number; meet?: Meet; due?: number; who?: For };
export const dueOf = (h: Mine) => { if (h.due) return h.due; const made = +h.id.slice(1), d = new Date(made > 1e12 ? made : Date.now()); d.setHours(0, clock(TIMES[h.time]), 0, 0); d.setDate(d.getDate() + h.day); return d.getTime(); };
/** On how many days you played. */
export const daysPlayed = (past: { at: number }[]) => new Set(past.map((x) => new Date(x.at).toDateString())).size;
/** How many minutes a session takes, read from what we say about it. A run or a ride says its length instead: an hour and a half. */
export const lasts = (k: SportId, o?: OpenSession) => { const m = (o ? o.about[0] : SPECS[k].du[0]).match(/(\d+) (min|h)(?:ours?)?\b/); return m ? +m[1] * (m[2] === 'h' ? 60 : 1) : 90; };
/** Once its time has passed we ask how it was. */
export const isOver = (at: number | undefined, mins: number) => !!at && Date.now() > at + mins * 6e4;
/** Whether an open session is the very one you joined. The examples come back every day, so the day has to match too. */
export const joinedIt = (o: OpenSession, joined: string[], due: Record<string, number>) => joined.includes(o.id) && (!due[o.id] || daysTo(due[o.id]) === daysTo(dueFor(o)));
export const started = (id: string) => momentIn(id) < Date.now();
/** Everything you said yes to, your own sessions and the ones you joined, the soonest first. `due` keeps the moment of the ones you joined. */
export type Ahead = { id: string; k: SportId; when: B; time: B; at: Place; own: boolean; on: number; over: boolean; who: For };
const all = (joined: string[], hosted: Mine[], due: Record<string, number>): Ahead[] => [
  ...hosted.map((h) => { const on = dueOf(h); return { id: h.id, k: h.sport, when: dayName(on), time: TIMES[h.time], at: spotOf(h), own: true, on, over: isOver(on, lasts(h.sport)), who: h.who ?? 'all' }; }),
  ...joined.flatMap((id) => { const o = openById(id), on = momentIn(id, due); return o ? [{ id, k: o.sport, when: dayName(on), time: o.time, at: placeOf(o), own: false, on, over: isOver(on, lasts(o.sport, o)), who: o.who }] : []; }),
].sort((x, y) => x.on - y.on);
/** Changes when a game starts or one of yours ends: time to draw the pages again. */
export const timeMark = (joined: string[], hosted: Mine[], due: Record<string, number>) => `${OPEN.filter((o) => dueFor(o) > Date.now()).length} ${all(joined, hosted, due).filter((x) => x.over).length}`;
/** What is still to come. */
export const ahead = (joined: string[], hosted: Mine[], due: Record<string, number>) => all(joined, hosted, due).filter((x) => !x.over);
/** What is over and was not rated, the last one first. */
export const behind = (joined: string[], hosted: Mine[], due: Record<string, number>) => all(joined, hosted, due).filter((x) => x.over).reverse();

/* ---------- the court, route or room of every sport, 342 wide ---------- */
export type Pin = ['t', number, number, B | string, SportId] | ['s', number, number, B, number] | ['o', number, number] | ['m', number, number, B];
export type Spec = { t: B; tm: B; du: B; w: B; f: number; z: number; H: number; g: [string, number?][]; p: Pin[]; r: [B, (B | string)[], B[], number] | null; x: [B | string, B][]; c: (B | string)[]; by: B; no: B[]; cta: B };
const f = (k: SportId, x: number, y: number, n: B | string = ''): Pin => ['t', x, y, n, k], sp_ = (x: number, y: number, n: B, r: number): Pin => ['s', x, y, n, r], o = (x: number, y: number): Pin => ['o', x, y], mk = (x: number, y: number, n: B): Pin => ['m', x, y, n];
export const SPECS: Record<SportId, Spec> = {
  padel: { t: L('Tonight', 'الليلة'), tm: L('7:30 pm', '٧:٣٠ م'), du: L('90 min, 90 SAR each at the desk', '٩٠ دقيقة، ٩٠ ريال للشخص عند الاستقبال'), w: L('Al Malqa Courts, court 3', 'ملاعب الملقا، ملعب ٣'), f: 3, z: 4, H: 216, g: [['M44 8H298a36 36 0 0 1 36 36V172a36 36 0 0 1 -36 36H44a36 36 0 0 1 -36 -36V44a36 36 0 0 1 36 -36z', 1], ['M171 0V216', 1], ['M86 8V208M256 8V208M86 108H256']], p: [sp_(46, 58, L('Left', 'يسار'), 0), f('tennis', 46, 150, NAME.saud), f('basketball', 296, 58, NAME.mishal), f('cycling', 296, 150, NAME.turki)], r: [L('Your side', 'جهتك'), [L('Left', 'يسار'), L('Right', 'يمين')], [L('Left', 'يسار'), L('Right', 'يمين')], 0], x: [], c: [L('Rackets 15 SAR at reception', 'مضارب بـ١٥ ريال عند الاستقبال')], by: NAME.saud, no: [L('Court booked under Saud, pay at the desk.', 'الملعب محجوز باسم سعود، والدفع عند الاستقبال.'), L('Cancel 3 hours before, or your share still counts.', 'إذا بتعتذر، اعتذر قبل ٣ ساعات وإلا تنحسب عليك حصتك.')], cta: L('Take the last spot', 'احجز آخر مكان') },
  football: { t: L('Tomorrow', 'بكرة'), tm: L('9:00 pm', '٩:٠٠ م'), du: L('60 min, 25 SAR each', '٦٠ دقيقة، ٢٥ ريال للشخص'), w: L('Al Malqa Arena, pitch 2, 5-a-side', 'الملقا أرينا، ملعب ٢، خماسي'), f: 8, z: 10, H: 320, g: [['M69 8H273a38 38 0 0 1 38 38V274a38 38 0 0 1 -38 38H69a38 38 0 0 1 -38 -38V46a38 38 0 0 1 38 -38z', 1], ['M31 160H311M126 8V40a12 12 0 0 0 12 12H204a12 12 0 0 0 12-12V8M126 312V280a12 12 0 0 1 12-12H204a12 12 0 0 1 12 12V312M171 120a40 40 0 1 1 0 80 40 40 0 1 1 0-80']], p: [f('football', 171, 262, L('GK', 'حارس')), f('running', 100, 228), sp_(242, 228, L('DF', 'دفاع'), 1), sp_(92, 158, L('LW', 'جناح'), 2), f('gym', 250, 158), o(171, 34), o(110, 82), o(232, 82), o(140, 122), o(202, 122)], r: [L('Your position', 'مركزك'), [L('GK', 'حارس'), L('DF', 'دفاع'), L('LW', 'جناح'), L('ST', 'هجوم')], [L('Goalkeeper', 'حارس مرمى'), L('Defender', 'مدافع'), L('Left wing', 'جناح أيسر'), L('Striker', 'مهاجم')], 2], x: [], c: [L('Bring a dark and a white shirt', 'جيب تيشيرت غامق وأبيض')], by: NAME.faisal, no: [L('Outdoor pitch. If it rains we move to pitch 4, covered.', 'الملعب مكشوف. إذا مطرت ننتقل لملعب ٤ المغطى.'), L('Pay at the gate, cash or card.', 'الدفع عند البوابة، كاش أو شبكة.')], cta: L('Lock my position', 'ثبّت مركزي') },
  gym: { t: L('Today', 'اليوم'), tm: L('8:00 pm', '٨:٠٠ م'), du: L('75 min, free', '٧٥ دقيقة، مجاني'), w: L('Fitness Time, Al Malqa', 'فتنس تايم، الملقا'), f: 1, z: 3, H: 290, g: [['M26 8H150a18 18 0 0 1 18 18V96a18 18 0 0 1-18 18H26a18 18 0 0 1-18-18V26A18 18 0 0 1 26 8zM26 186H150a18 18 0 0 1 18 18V264a18 18 0 0 1-18 18H26a18 18 0 0 1-18-18V204a18 18 0 0 1 18-18z', 1], ['M200 8H316a18 18 0 0 1 18 18V96a18 18 0 0 1-18 18H200a18 18 0 0 1-18-18V26a18 18 0 0 1 18-18zM26 128H316a18 18 0 0 1 18 18v8a18 18 0 0 1-18 18H26a18 18 0 0 1-18-18v-8a18 18 0 0 1 18-18zM200 186H316a18 18 0 0 1 18 18v60a18 18 0 0 1-18 18H200a18 18 0 0 1-18-18V204a18 18 0 0 1 18-18z']], p: [sp_(50, 58, L('Lifter', 'رافع'), 2), f('gym', 124, 58, NAME.reem), sp_(88, 232, L('Spotter', 'سبوتر'), 2), mk(258, 61, L('Bench', 'بنش')), mk(171, 150, L('Dumbbells', 'دمبلز')), mk(258, 234, L('Cables', 'كيبل'))], r: [L('Training', 'التمرين'), [L('Push', 'دفع'), L('Pull', 'سحب'), L('Legs', 'أرجل'), L('Full', 'كامل')], [L('Push', 'دفع'), L('Pull', 'سحب'), L('Legs', 'أرجل'), L('Full body', 'جسم كامل')], 2], x: [['4×8', L('main lift', 'التمرين الأساسي')]], c: [L('Spotter needed', 'نحتاج سبوتر')], by: NAME.reem, no: [L('Bring your own belt and chalk.', 'جيب حزامك وطباشيرك.'), L('Members only. Guest pass is 50 SAR at the desk.', 'للأعضاء بس. تذكرة زائر ٥٠ ريال عند الاستقبال.')], cta: L('Train together', 'تمرّنوا مع بعض') },
  running: { t: L('Tomorrow', 'بكرة'), tm: L('5:45 am', '٥:٤٥ ص'), du: L('5 km loop, about an hour on foot, free', 'لفة ٥ كم، تاخذ ساعة مشي تقريباً، مجاني'), w: L('Wadi Hanifa trail, Gate 3', 'ممشى وادي حنيفة، بوابة ٣'), f: 9, z: 12, H: 270, g: [['M46 226C66 186 116 196 126 166S96 106 156 86 246 96 256 56 236 26 296 26', 1]], p: [sp_(46, 210, L('Start', 'البداية'), 0), mk(158, 176, L('1 km', '١ كم')), mk(206, 112, L('2.5 km', '٢٫٥ كم')), mk(296, 52, L('Finish', 'النهاية')), f('running', 246, 200), f('gym', 304, 200)], r: [L('Pace', 'السرعة'), [L('Walk', 'مشي'), L('Easy', 'خفيف'), L('Tempo', 'سريع')], [L('Walk', 'مشي'), L('Easy run', 'جري خفيف'), L('Tempo', 'سريع')], 0], x: [], c: [L('5 km loop', 'لفة ٥ كم'), L('Free', 'مجاني')], by: NAME.noura, no: [L('Walkers set off at 5:40, runners at 5:45, and everyone finishes together.', 'المشي يبدأ ٥:٤٠، والجري ٥:٤٥، ونخلّص كلنا مع بعض.'), L('No shops on the loop, so bring water.', 'ما فيه محلات على الطريق، جيب موية.')], cta: L('Join the group', 'انضم للمجموعة') },
  basketball: { t: L('Tonight', 'الليلة'), tm: L('8:30 pm', '٨:٣٠ م'), du: L('60 min, 15 SAR each', '٦٠ دقيقة، ١٥ ريال للشخص'), w: L('King Fahd Sports City, half court', 'مدينة الملك فهد الرياضية، نص ملعب'), f: 5, z: 6, H: 270, g: [['M44 8H298a36 36 0 0 1 36 36V226a36 36 0 0 1 -36 36H44a36 36 0 0 1 -36 -36V44a36 36 0 0 1 36 -36z', 1], ['M126 8V96H216V8M126 96a45 45 0 0 0 90 0M38 8V40a133 133 0 0 0 266 0V8'], ['M159 34a12 12 0 1 0 24 0a12 12 0 1 0 -24 0', 1]], p: [f('basketball', 171, 212, L('PG', 'صانع')), f('football', 66, 176), sp_(276, 176, L('Center', 'سنتر'), 4), o(171, 74), o(92, 60), o(250, 60)], r: [L('Your role', 'دورك'), ['PG', 'SG', 'SF', 'PF', 'C'], [L('Point guard', 'صانع ألعاب'), L('Shooting guard', 'مسدد'), L('Small forward', 'جناح صغير'), L('Power forward', 'جناح قوي'), L('Center', 'سنتر')], 4], x: [], c: [L('First to 21, winners stay on', 'أول واحد يوصل ٢١، والفايز يكمّل')], by: NAME.mishal, no: [L('Outdoor court. Off if wind is above 30 km/h.', 'الملعب مكشوف. نلغي إذا الرياح فوق ٣٠ كم/س.'), L('Water and karak at the court café.', 'موية وكرك في كافيه الملعب.')], cta: L('Take the last spot', 'احجز آخر مكان') },
  tennis: { t: L('Saturday', 'السبت'), tm: L('5:00 pm', '٥:٠٠ م'), du: L('60 min, 60 SAR each', '٦٠ دقيقة، ٦٠ ريال للشخص'), w: L('DQ Club, court 1, clay', 'نادي الحي الدبلوماسي، ملعب ١'), f: 1, z: 2, H: 200, g: [['M44 8H298a36 36 0 0 1 36 36V156a36 36 0 0 1 -36 36H44a36 36 0 0 1 -36 -36V44a36 36 0 0 1 36 -36z', 1], ['M171 0V200', 1], ['M10 32H332M10 168H332M100 32V168M242 32V168M100 100H242']], p: [f('tennis', 48, 100, NAME.saud), sp_(294, 100, L('Opponent', 'خصم'), 0)], r: [L('Format', 'النوع'), [L('Singles', 'فردي'), L('Doubles', 'زوجي')], [L('Singles, best of 3', 'فردي، أفضل من ٣'), L('Doubles', 'زوجي')], 0], x: [], c: ['NTRP 3.5', L('New balls provided', 'كرات جديدة')], by: NAME.saud, no: [L('Clay court, so clay or all-court shoes please.', 'ملعب رملي، جيب جزمة مناسبة.'), L('If it rains we move it to Sunday, same time.', 'إذا مطرت نأجلها للأحد بنفس الوقت.')], cta: L('Be the opponent', 'العب ضده') },
  cycling: { t: L('Saturday', 'السبت'), tm: L('6:15 am', '٦:١٥ ص'), du: L('22 km, free', '٢٢ كم، مجاني'), w: L('King Salman Park loop', 'لفة حديقة الملك سلمان'), f: 7, z: 10, H: 270, g: [['M76 214C46 164 56 84 116 64S246 44 276 94 296 204 236 219 126 244 76 214Z', 1]], p: [sp_(76, 200, L('Start', 'البداية'), 0), mk(118, 40, L('8 km', '٨ كم')), mk(306, 44, L('Café stop', 'وقفة كافيه')), mk(256, 244, L('18 km', '١٨ كم')), f('cycling', 140, 130), f('basketball', 202, 130)], r: [L('Ride type', 'نوع الطلعة'), [L('Chill', 'رايقة'), L('Steady', 'ثابتة'), L('Fast', 'سريعة')], [L('Chill', 'رايقة'), L('Steady', 'ثابتة'), L('Fast', 'سريعة')], 1], x: [['24', L('km/h together', 'كم/س مع بعض')], ['22', L('km loop', 'كم اللفة')]], c: [L('Helmet required', 'الخوذة إلزامية'), L('No-drop ride', 'ما نترك أحد ورانا')], by: NAME.turki, no: [L('Helmet required, no exceptions.', 'الخوذة إلزامية بدون استثناء.'), L('Café stop at 12 km, everyone pays their own.', 'وقفة كافيه عند ١٢ كم، وكل واحد يدفع حسابه.')], cta: L('Ride with them', 'اطلع معهم') },
  swim: { t: L('Tonight', 'الليلة'), tm: L('8:00 pm', '٨:٠٠ م'), du: L('45 min, 35 SAR each', '٤٥ دقيقة، ٣٥ ريال للشخص'), w: L('Al Nakheel pool, 25 m', 'مسبح النخيل، ٢٥ متر'), f: 4, z: 6, H: 250, g: [['M48 8H294a40 40 0 0 1 40 40V202a40 40 0 0 1 -40 40H48a40 40 0 0 1 -40 -40V48a40 40 0 0 1 40 -40z', 1], ['M8 87H334M8 164H334']], p: [f('running', 70, 47), f('gym', 150, 47), sp_(250, 47, L('Lane 1', 'حارة ١'), 0), f('tennis', 110, 125), sp_(210, 125, L('Lane 2', 'حارة ٢'), 1), f('basketball', 70, 203)], r: [L('Your lane', 'حارتك'), [L('Easy', 'خفيفة'), L('Steady', 'ثابتة'), L('Fast', 'سريعة')], [L('Easy', 'خفيفة'), L('Steady', 'ثابتة'), L('Fast', 'سريعة')], 0], x: [], c: [L('Cap required', 'القبعة إلزامية')], by: NAME.reem, no: [L('Lockers take a 5 SAR coin.', 'الخزائن بخمسة ريال معدن.'), L('Be in the water by 8:05.', 'كونوا في الموية ٨:٠٥.')], cta: L('Take a lane', 'خذ حارة') },
  volleyball: { t: L('Tonight', 'الليلة'), tm: L('9:30 pm', '٩:٣٠ م'), du: L('90 min, 15 SAR each', '٩٠ دقيقة، ١٥ ريال للشخص'), w: L('Diriyah Sports Park, court A', 'منتزه الدرعية الرياضي، ملعب A'), f: 11, z: 12, H: 250, g: [['M48 8H294a40 40 0 0 1 40 40V202a40 40 0 0 1 -40 40H48a40 40 0 0 1 -40 -40V48a40 40 0 0 1 40 -40z', 1], ['M190 0V250', 1], ['M112 8V242M262 8V242']], p: [f('tennis', 58, 46), f('gym', 58, 122), sp_(58, 200, L('Back', 'خلفي'), 3), f('football', 146, 46), f('running', 146, 122), f('cycling', 146, 200), o(226, 50), o(226, 125), o(226, 200), o(300, 50), o(300, 125), o(300, 200)], r: [L('Your spot', 'مكانك'), ['S', 'OH', 'MB', 'L'], [L('Setter', 'معدّ'), L('Outside hitter', 'ضارب'), L('Middle blocker', 'حائط صد'), L('Libero', 'ليبرو')], 3], x: [], c: [L('Indoor hall', 'صالة داخلية'), L('Knee pads recommended', 'يفضّل واقي ركبة')], by: NAME.mishal, no: [L('Indoor hall, indoor shoes only.', 'صالة داخلية، جزمة صالات بس.'), L('Warm-up at 9:15, first serve 9:30.', 'الإحماء ٩:١٥ وأول إرسال ٩:٣٠.')], cta: L('Take the last spot', 'احجز آخر مكان') },
  hiking: { t: L('Friday', 'الجمعة'), tm: L('3:30 pm', '٣:٣٠ م'), du: L('about 4 hours, share cars', 'تقريبًا ٤ ساعات، مشاركة سيارات'), w: L('Edge of the World, Jebel Tuwaiq', 'حافة العالم، جبل طويق'), f: 12, z: 15, H: 280, g: [['M20 250L96 168l34 30 62-96 40 44 30-40 62 96'], ['M40 246C80 236 90 196 130 192S170 166 180 146 200 122 214 112', 1]], p: [sp_(46, 226, L('Trailhead', 'بداية المسار'), 0), mk(176, 206, L('2 km', '٢ كم')), mk(246, 150, L('Viewpoint', 'الإطلالة')), mk(206, 66, L('Summit, 1,131 m', 'القمة، ١١٣١ م')), f('cycling', 250, 224), f('running', 306, 224)], r: [L('Your pace', 'سرعتك'), [L('Easy', 'خفيف'), L('Moderate', 'متوسط'), L('Hard', 'صعب')], [L('Easy', 'خفيف'), L('Moderate', 'متوسط'), L('Hard', 'صعب')], 1], x: [], c: [L('Bring 3 litres of water', 'جيب ٣ لتر موية'), L('Hiking shoes', 'جزمة هايكنج')], by: NAME.turki, no: [L('We share cars, and meet at the trail car park.', 'نتشارك السيارات، ونتجمّع عند مواقف بداية المسار.'), L('Back before 8 pm.', 'نرجع قبل ٨ م.')], cta: L('Hike with them', 'اطلع معهم') },
  pingpong: { t: L('Tonight', 'الليلة'), tm: L('8:00 pm', '٨:٠٠ م'), du: L('45 min, 20 SAR a table', '٤٥ دقيقة، ٢٠ ريال الطاولة'), w: L('The Spin Room, Olaya', 'سبن روم، العليا'), f: 1, z: 2, H: 190, g: [['M94 20H248a28 28 0 0 1 28 28V142a28 28 0 0 1 -28 28H94a28 28 0 0 1 -28 -28V48a28 28 0 0 1 28 -28z', 1], ['M171 8V182', 1], ['M66 95H276']], p: [f('football', 34, 95, NAME.faisal), sp_(308, 95, L('Rival', 'المنافس'), 0)], r: null, x: [['11 : 9', L('last game', 'آخر قيم')]], c: [L('First to 11', 'أول واحد يوصل ١١'), L('Paddles at the counter', 'المضارب عند الكاونتر')], by: NAME.faisal, no: [L('Paddles at the counter, or bring your own.', 'المضارب عند الكاونتر، أو جيب حقك.'), L('Best of 5 games, then we swap.', 'أفضل من ٥ قيمات، وبعدها نبدّل.')], cta: L('Challenge Faisal', 'تحدّى فيصل') },
  stretch: { t: L('Tomorrow', 'بكرة'), tm: L('7:00 am', '٧:٠٠ ص'), du: L('45 min, 40 SAR', '٤٥ دقيقة، ٤٠ ريال'), w: L('Flow Studio, Hittin', 'فلو ستوديو، حطين'), f: 5, z: 8, H: 270, g: [['M130 8h82a14 14 0 0 1 14 14v20a14 14 0 0 1-14 14h-82a14 14 0 0 1-14-14V22a14 14 0 0 1 14-14z', 1], ['M34 78H66a12 12 0 0 1 12 12V150a12 12 0 0 1 -12 12H34a12 12 0 0 1 -12 -12V90a12 12 0 0 1 12 -12zM118 78H150a12 12 0 0 1 12 12V150a12 12 0 0 1 -12 12H118a12 12 0 0 1 -12 -12V90a12 12 0 0 1 12 -12zM202 78H234a12 12 0 0 1 12 12V150a12 12 0 0 1 -12 12H202a12 12 0 0 1 -12 -12V90a12 12 0 0 1 12 -12zM286 78H318a12 12 0 0 1 12 12V150a12 12 0 0 1 -12 12H286a12 12 0 0 1 -12 -12V90a12 12 0 0 1 12 -12zM34 178H66a12 12 0 0 1 12 12V250a12 12 0 0 1 -12 12H34a12 12 0 0 1 -12 -12V190a12 12 0 0 1 12 -12zM118 178H150a12 12 0 0 1 12 12V250a12 12 0 0 1 -12 12H118a12 12 0 0 1 -12 -12V190a12 12 0 0 1 12 -12zM202 178H234a12 12 0 0 1 12 12V250a12 12 0 0 1 -12 12H202a12 12 0 0 1 -12 -12V190a12 12 0 0 1 12 -12zM286 178H318a12 12 0 0 1 12 12V250a12 12 0 0 1 -12 12H286a12 12 0 0 1 -12 -12V190a12 12 0 0 1 12 -12z']], p: [mk(171, 32, L('Coach', 'المدرّب')), f('running', 50, 120), f('gym', 134, 120), sp_(218, 120, L('Front', 'قدّام'), 0), f('tennis', 302, 120), sp_(50, 220, L('Back', 'ورا'), 1), f('cycling', 134, 220), f('football', 218, 220), sp_(302, 220, L('Back', 'ورا'), 1)], r: [L('Your mat', 'مكانك'), [L('Front', 'قدّام'), L('Back', 'ورا')], [L('Front row', 'الصف الأمامي'), L('Back row', 'الصف الخلفي')], 0], x: [], c: [L('Mats provided', 'المات متوفر'), L('All levels', 'كل المستويات')], by: NAME.noura, no: [L('Come 10 minutes early to set up.', 'تعال قبلها بـ١٠ دقايق.'), L('Quiet room, phones off.', 'القاعة هادية، الجوال صامت.')], cta: L('Take a mat', 'خذ مكانك') } };

/** Sessions with other people in them than the usual ones of their sport. The places on the drawing keep their order. */
const OTHER: Record<string, Partial<Spec>> = {
  'swim-1': { p: [f('gym', 70, 47), f('running', 150, 47), sp_(250, 47, L('Lane 1', 'حارة ١'), 0), f('swim', 110, 125), sp_(210, 125, L('Lane 2', 'حارة ٢'), 1), sp_(70, 203, L('Lane 3', 'حارة ٣'), 2)], no: [L('The lifeguards are women too.', 'حتى المنقذات نساء.'), L('Be in the water by 7:05.', 'كونوا في الموية ٧:٠٥.')] },
  'gym-2': { p: SPECS.gym.p.map((x) => (x[0] === 's' && x[1] === 88 ? sp_(88, 232, L('Machines', 'الأجهزة'), 2) : x)), x: [], c: [L('Bring a towel', 'جيبوا منشفة')], no: [L('Machines and light weights. New to the gym is fine.', 'أجهزة وأوزان خفيفة، ومناسبة للمبتدئات.'), L('You need a gym membership. The session itself is free.', 'لازم اشتراك في النادي. الجلسة نفسها مجانية.')] },
  'running-1': { c: [L('Free', 'مجاني')], no: [L('An easy walk, and prams are welcome.', 'مشي على مهل، وعربيات الأطفال مسموحة.'), L('No shops on the way, so bring water.', 'ما فيه محلات على الطريق، جيبوا موية.')] },
  'football-2': { p: SPECS.football.p.map((x) => (x[0] === 't' && x[4] !== 'football' ? f(x[4] === 'running' ? 'basketball' : 'cycling', x[1], x[2]) : x)) },
};
/** A new session made with someone in mind, a person, a group or a club: could a session for people like you leave them out? */
export const leavesOut = (guest: string, me: Me) => { const who = guest.startsWith('g-') ? openById(guest.slice(2))?.who ?? 'all' : guest in NAME ? (isWoman(guest) ? 'women' : 'men') : 'all'; return who !== yours(me); };
/** Everything about an open session that its row does not say. */
export const specOf = (o: OpenSession): Spec => ({ ...SPECS[o.sport], ...OTHER[o.id] });
/** Sports where your role is a place on the drawing: the role that goes with every pin of SPECS, in the same order. */
export const STAND: Partial<Record<SportId, number[]>> = {
  padel: [0, 1, 1, 0], football: [0, 1, 1, 2, 3], basketball: [0, 1, 4], swim: [0, 0, 0, 1, 1, 2], volleyball: [1, 2, 3, 1, 2, 0], stretch: [-1, 0, 0, 0, 0, 1, 1, 1, 1],
};

/* ---------- talk ---------- */
export type Thread = { id: string; k: SportId; face: boolean; name: B; msg: B; time: B; unread?: boolean };
export const BUDDY_THREADS: Thread[] = [
  { id: 'saud', k: 'tennis', face: true, name: NAME.saud, msg: L('Session invite: legs, tonight 8:00 pm', 'دعوة جلسة: تمرين أرجل، الليلة ٨:٠٠ م'), time: L('8:05 pm', '٨:٠٥ م'), unread: true },
  { id: 'reem', k: 'gym', face: true, name: NAME.reem, msg: L('Want to train together? Write to me.', 'إذا ودّك نتمرّن سوا، راسلني.'), time: L('Yesterday', 'أمس') },
  { id: 'noura', k: 'running', face: true, name: NAME.noura, msg: L('Voice note, 0:14', 'رسالة صوتية، ٠:١٤'), time: L('Wed', 'الأربعاء') },
  { id: 'turki', k: 'cycling', face: true, name: NAME.turki, msg: L('Ride Saturday? 6:15 am', 'طلعة السبت؟ ٦:١٥ ص'), time: L('Thu', 'الخميس') },
];
export const CREW_THREADS: Thread[] = [
  { id: 'g-padel', k: 'padel', face: false, name: L('Padel group', 'قروب البادل'), msg: L('Mishal: court 3 is booked', 'مشعل: حجزنا ملعب ٣'), time: L('7:40 pm', '٧:٤٠ م'), unread: true },
  { id: 'g-football', k: 'football', face: false, name: L('Friday football', 'كورة الجمعة'), msg: L('Faisal: we need a keeper', 'فيصل: نبي حارس'), time: L('6:20 pm', '٦:٢٠ م') },
  { id: 'g-running', k: 'running', face: false, name: L('Wadi Runners', 'عدّائين الوادي'), msg: L('Meet at Gate 3, 5:40 am', 'نتجمّع عند بوابة ٣، ٥:٤٠ ص'), time: L('Yesterday', 'أمس') },
];
export const FIRST: Record<string, { who: string; text?: B; voice?: string; invite?: boolean }[]> = {
  saud: [{ who: 'saud', voice: '0:14' }, { who: 'saud', invite: true }],
  mishal: [{ who: 'mishal', text: L('Need one more for tonight', 'نبي واحد زيادة الليلة') }],
  reem: [{ who: 'reem', text: L('Want to train together? Write to me.', 'إذا ودّك نتمرّن سوا، راسلني.') }],
  noura: [{ who: 'noura', voice: '0:14' }],
  turki: [{ who: 'turki', text: L('Ride Saturday? 6:15 am', 'طلعة السبت؟ ٦:١٥ ص') }],
  faisal: [{ who: 'faisal', text: L('Can you keep goal tomorrow?', 'تقدر تمسك حارس بكرة؟') }],
  'g-padel': [{ who: 'mishal', text: L('Court 3 booked for 7:30. Who’s in?', 'حجزنا ملعب ٣ الساعة ٧:٣٠. مين معنا؟') }],
  'g-football': [{ who: 'faisal', text: L('We need a keeper for tomorrow', 'نبي حارس بكرة') }],
  'g-running': [{ who: 'noura', text: L('Meet at Gate 3, 5:40 am', 'نتجمّع عند بوابة ٣، ٥:٤٠ ص') }],
};
/** The example invite: which session, what and when, and where. A woman's is to a session for women. */
export const inviteTo = (me: Me): { id: string; what: B; at: B } => (me === 'woman' ? { id: 'gym-2', what: L('Gym, tonight 8:30 pm', 'جيم، الليلة ٨:٣٠ م'), at: L('Fitness Time, women’s section, 60 min', 'فتنس تايم، قسم السيدات، ٦٠ دقيقة') } : { id: 'gym-0', what: L('Legs, tonight 8:00 pm', 'تمرين أرجل، الليلة ٨:٠٠ م'), at: L('Fitness Time, 75 min', 'فتنس تايم، ٧٥ دقيقة') });
/** The messages already in a new account are examples. A woman's come from women: Reem sends her the invite that Saud sends anyone else. None come from someone who cannot write to you. The ones you wrote to are always there. */
export const threadsFor = (me: Me, seenBy: For, wrote: string[]): Thread[] => {
  const yours = (id: string): Thread => ({ id, k: known(id).k, face: true, name: known(id).name, msg: L('Your messages', 'رسائلك'), time: L('', '') }), open = (id: string) => (me === 'woman' ? isWoman(id) : reaches(id, seenBy));
  const first = BUDDY_THREADS.filter((t) => open(t.id)).map((t) => (me === 'woman' && t.id === 'reem' ? { ...BUDDY_THREADS[0], id: t.id, k: t.k, name: t.name, msg: L(`Session invite: ${inviteTo(me).what[0]}`, `دعوة جلسة: ${inviteTo(me).what[1]}`) } : t));
  return [...first, ...wrote.filter((id) => !first.some((t) => t.id === id)).map(yours)];
};
export const firstOf = (id: string, me: Me, seenBy: For) => (me !== 'woman' ? (id.startsWith('g-') || reaches(id, seenBy) ? FIRST[id] : undefined) : id === 'reem' ? FIRST.saud.map((m) => (m.who === 'saud' ? { ...m, who: 'reem' } : m)) : isWoman(id) || id.startsWith('g-') ? FIRST[id] : undefined) ?? [];
export const STICKERS: { k: SportId; face: boolean; mood: 'happy' | 'auto' | 'sleep'; name: B }[] = [
  { k: 'padel', face: true, mood: 'happy', name: L('Yalla!', 'يلا!') }, { k: 'tennis', face: false, mood: 'auto', name: L('Good game', 'لعب نظيف') }, { k: 'running', face: false, mood: 'auto', name: L('On my way', 'في الطريق') },
  { k: 'swim', face: true, mood: 'sleep', name: L('Can’t today', 'ما أقدر اليوم') }, { k: 'football', face: false, mood: 'auto', name: L('Let’s go!!', 'يلا يلا!!') }, { k: 'gym', face: true, mood: 'happy', name: L('Thanks!', 'مشكور!') },
];
export const FEED: { id: string; who: string; k: SportId; at: B; what: B; big: B; sub: B; likes: number; comments: number }[] = [
  { id: 'f1', who: 'mishal', k: 'padel', at: L('Padel, Al Malqa Courts, 2h', 'بادل، ملاعب الملقا، قبل ساعتين'), what: L('Won with Saud', 'فاز مع سعود'), big: L('6–4 6–3', '6–4 6–3'), sub: L('74 min, golden point', '٧٤ دقيقة، نقطة ذهبية'), likes: 48, comments: 12 },
  { id: 'f2', who: 'noura', k: 'running', at: L('Wadi Hanifa, 5h', 'وادي حنيفة، قبل ٥ ساعات'), what: L('Morning run', 'جري الصباح'), big: L('8.2 km', '٨٫٢ كم'), sub: L('5:12 per km', '٥:١٢ للكيلو'), likes: 21, comments: 3 },
];
export const COMMENTS: { who: string; ago: B; text: B }[] = [
  { who: 'saud', ago: L('1h', 'ساعة'), text: L('That golden point though', 'النقطة الذهبية كانت نار') }, { who: 'reem', ago: L('45m', '٤٥ د'), text: L('Rematch Thursday?', 'نعيدها الخميس؟') }, { who: 'faisal', ago: L('20m', '٢٠ د'), text: L('Count me in next time', 'حسبوني معكم المرة الجاية') },
];
export const STORIES: { who: string; k: SportId; f: SportId; n: B; ago: B; tag: B; t: B; to: string; /** it looks for people, so it goes when the game has started or you are in it */ ask?: boolean }[] = [
  { who: 'mishal', k: 'padel', f: 'basketball', n: L('Mishal', 'مشعل'), ago: L('1 hour ago', 'قبل ساعة'), tag: L('Court 3, 7:30 pm', 'ملعب ٣، ٧:٣٠ م'), t: L('Need one more for tonight', 'نبي واحد زيادة الليلة'), to: 'padel-0', ask: true },
  { who: 'reem', k: 'gym', f: 'gym', n: NAME.reem, ago: L('3h', 'قبل ٣ ساعات'), tag: L('Leg day', 'تمرين أرجل'), t: L('New best: 140 kg squat', 'رقم جديد: سكوات ١٤٠ كجم'), to: 'gym-0' },
  { who: 'noura', k: 'running', f: 'running', n: NAME.noura, ago: L('5h', 'قبل ٥ ساعات'), tag: L('5:30 am', '٥:٣٠ ص'), t: L('Who’s in for Wadi Hanifa?', 'مين معنا وادي حنيفة؟'), to: 'running-0', ask: true },
];
/** The stories there are for you right now. */
export const storiesFor = (blocked: string[], joined: string[], due: Record<string, number>) => STORIES.filter((s) => { const o = openById(s.to); return !blocked.includes(s.who) && !(s.ask && (started(s.to) || (!!o && joinedIt(o, joined, due)))); });
export const CLUBS: { id: string; k: SportId; n: B; m: number; next: B }[] = [
  { id: 'c1', k: 'running', n: L('Wadi Runners', 'عدّائين الوادي'), m: 412, next: L('Thu 5:45 am, 8 km', 'الخميس ٥:٤٥ ص، ٨ كم') }, { id: 'c2', k: 'cycling', n: L('Night Riders', 'دراجين الليل'), m: 236, next: L('Sat 6:15 am, 22 km', 'السبت ٦:١٥ ص، ٢٢ كم') },
  { id: 'c3', k: 'swim', n: L('Riyadh Swim Club', 'نادي سباحة الرياض'), m: 140, next: L('Fri 7:00 am, 1.5 km', 'الجمعة ٧:٠٠ ص، ١٫٥ كم') }, { id: 'c4', k: 'padel', n: L('Malqa Padel Society', 'مجتمع بادل الملقا'), m: 96, next: L('Mon and Wed, 9 pm', 'الإثنين والأربعاء، ٩ م') },
];
export const PRODUCTS: { n: B; price: number }[] = [{ n: L('Whey Isolate, 2 kg', 'واي آيزوليت، ٢ كجم'), price: 280 }, { n: L('Creatine, 500 g', 'كرياتين، ٥٠٠ جم'), price: 120 }, { n: L('Pre-workout, 30 servings', 'بري ورك أوت، ٣٠ حصة'), price: 160 }];
export const FLAVOURS: B[] = [L('Vanilla', 'فانيلا'), L('Chocolate', 'شوكولاتة'), L('Unflavoured', 'بدون نكهة')];
