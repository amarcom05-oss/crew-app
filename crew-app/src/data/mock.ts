import type { Message, Notice, Person, Session, Split } from './types';

export const ME: Person = { id: 'me', name: 'Abdullah', initials: 'AH', color: '#C6F432', fg: '#0B0B0F', sport: 'gym', level: 'Regular', gym: 'Fitness Time · Olaya' };

export const PEOPLE: Person[] = [
  { id: 'faisal', name: 'Faisal', initials: 'FA', color: '#0B0B0F', fg: '#FFFFFF', sport: 'gym', level: 'Regular', gym: 'Fitness Time · Olaya' },
  { id: 'khalid', name: 'Khalid', initials: 'KH', color: '#2E5BFF', fg: '#FFFFFF', sport: 'padel', level: 'Pro', gym: 'Fitness Time · Olaya' },
  { id: 'yousef', name: 'Yousef', initials: 'YO', color: '#E8452C', fg: '#FFFFFF', sport: 'run', level: 'Regular', gym: 'Fitness Time · Olaya' },
  { id: 'omar', name: 'Omar', initials: 'OM', color: '#6E6A78', fg: '#FFFFFF', sport: 'gym', level: 'Beginner', gym: 'Fitness Time · Olaya' },
  { id: 'majed', name: 'Majed', initials: 'MA', color: '#9D7BFF', fg: '#FFFFFF', sport: 'padel', level: 'Regular', gym: 'Fitness Time · Olaya' },
  { id: 'saud', name: 'Saud', initials: 'SA', color: '#FF8FB1', fg: '#0B0B0F', sport: 'run', level: 'Pro', gym: 'Fitness Time · Olaya' },
  { id: 'rakan', name: 'Rakan', initials: 'RA', color: '#A8D61F', fg: '#0B0B0F', sport: 'gym', level: 'Pro', gym: 'Fitness Time · Olaya' },
  { id: 'turki', name: 'Turki', initials: 'TU', color: '#FFFFFF', fg: '#0B0B0F', sport: 'pingpong', level: 'Regular', gym: 'Fitness Time · Olaya' },
  { id: 'nawaf', name: 'Nawaf', initials: 'NA', color: '#A9C1DE', fg: '#0B0B0F', sport: 'gym', level: 'Regular', gym: 'Fitness Time · Olaya' },
  { id: 'yazeed', name: 'Yazeed', initials: 'YZ', color: '#C8C2E4', fg: '#0B0B0F', sport: 'tennis', level: 'Pro', gym: 'Fitness Time · Olaya' },
  { id: 'hamad', name: 'Hamad', initials: 'HA', color: '#B7D3C2', fg: '#0B0B0F', sport: 'football', level: 'Regular', gym: 'Fitness Time · Olaya' },
  { id: 'ziyad', name: 'Ziyad', initials: 'ZI', color: '#0B0B0F', fg: '#FFFFFF', sport: 'gym', level: 'Pro', gym: 'Fitness Time · Olaya' },
  { id: 'bandar', name: 'Bandar', initials: 'BA', color: '#A9C1DE', fg: '#0B0B0F', sport: 'swim', level: 'Regular', gym: 'Fitness Time · Olaya' },
  { id: 'fahad', name: 'Fahad', initials: 'FH', color: '#B7D3C2', fg: '#0B0B0F', sport: 'football', level: 'Beginner', gym: 'Fitness Time · Olaya' },
  { id: 'sultan', name: 'Sultan', initials: 'SU', color: '#C8C2E4', fg: '#0B0B0F', sport: 'yoga', level: 'Regular', gym: 'Fitness Time · Olaya' },
  { id: 'mohammed', name: 'Mohammed', initials: 'MO', color: '#A9C1DE', fg: '#0B0B0F', sport: 'padel', level: 'Regular', gym: 'Fitness Time · Olaya' },
  { id: 'nasser', name: 'Nasser', initials: 'NS', color: '#FFFFFF', fg: '#0B0B0F', sport: 'run', level: 'Pro', gym: 'Fitness Time · Olaya' },
];

export const SESSIONS: Session[] = [
  {
    id: 's-legs', sport: 'gym', title: 'Leg day', time: '7:30 pm', day: 'Tonight', place: 'Squat racks · Fitness Time Olaya', hostId: 'faisal',
    memberIds: ['faisal', 'khalid', 'omar'], spots: 6, level: 'Regular', sameGender: true,
    plan: [{ name: 'Warm-up bike', detail: '10 min' }, { name: 'Back squat', detail: '4 × 8' }, { name: 'Leg press', detail: '3 × 12' }, { name: 'Walking lunges', detail: '3 × 20' }],
  },
  {
    id: 's-padel', sport: 'padel', title: 'Padel doubles', time: '8:30 pm', day: 'Tonight', place: 'Court 3 · Olaya', hostId: 'khalid',
    memberIds: ['khalid', 'majed'], spots: 4, level: 'Regular', sameGender: true,
    plan: [{ name: 'Warm-up rally', detail: '10 min' }, { name: 'Best of 3 sets', detail: 'Golden point' }],
  },
  {
    id: 's-run', sport: 'run', title: 'Night run', time: '10:00 pm', day: 'Tonight', place: 'Wadi Hanifa · Gate 3', hostId: 'yousef',
    memberIds: ['yousef', 'saud'], spots: 10, level: 'Regular', sameGender: true,
    plan: [{ name: 'Easy 1 km', detail: '6:30 /km' }, { name: 'Steady 4 km', detail: '5:45 /km' }, { name: 'Cool down', detail: '5 min walk' }],
  },
  {
    id: 's-push', sport: 'gym', title: 'Push day', time: '9:30 pm', day: 'Tonight', place: 'Bench area · Fitness Time Olaya', hostId: 'omar',
    memberIds: ['omar'], spots: 3, level: 'Beginner', sameGender: true,
    plan: [{ name: 'Bench press', detail: '4 × 8' }, { name: 'Shoulder press', detail: '3 × 10' }, { name: 'Dips', detail: '3 × max' }],
  },
  {
    id: 's-pp', sport: 'pingpong', title: 'Ping pong singles', time: '8:00 pm', day: 'Thu', place: 'Table 1 · lounge', hostId: 'turki',
    memberIds: ['turki'], spots: 2, level: 'Regular', sameGender: true,
    plan: [{ name: 'Best of 5', detail: 'Games to 11' }],
  },
  {
    id: 's-tennis', sport: 'tennis', title: 'Tennis singles', time: '7:00 pm', day: 'Tonight', place: 'Court 1 · Olaya', hostId: 'yazeed',
    memberIds: ['yazeed'], spots: 2, level: 'Pro', sameGender: true,
    plan: [{ name: 'Warm-up rally', detail: '10 min' }, { name: 'Best of 3 sets', detail: 'Tiebreak at 6–6' }],
  },
  {
    id: 's-foot', sport: 'football', title: '5-a-side', time: '9:00 pm', day: 'Tonight', place: 'Pitch B · Olaya', hostId: 'hamad',
    memberIds: ['hamad', 'fahad', 'khalid', 'omar', 'majed', 'saud', 'rakan'], spots: 10, level: 'Regular', sameGender: true,
    plan: [{ name: 'Warm-up', detail: '10 min' }, { name: 'Two halves', detail: '2 × 20 min' }],
  },
  {
    id: 's-swim', sport: 'swim', title: 'Swim laps', time: '6:30 pm', day: 'Tonight', place: 'Pool · lanes 3–4', hostId: 'bandar',
    memberIds: ['bandar'], spots: 4, level: 'Regular', sameGender: true,
    plan: [{ name: 'Easy laps', detail: '4 × 50 m' }, { name: 'Main set', detail: '10 × 100 m' }, { name: 'Cool down', detail: '200 m' }],
  },
  {
    id: 's-yoga', sport: 'yoga', title: 'Yoga flow', time: '8:00 pm', day: 'Tonight', place: 'Studio 2', hostId: 'sultan',
    memberIds: ['sultan', 'nawaf'], spots: 8, level: 'Beginner', sameGender: true,
    plan: [{ name: 'Breathwork', detail: '5 min' }, { name: 'Flow', detail: '30 min' }, { name: 'Stretch', detail: '10 min' }],
  },
];

// "Tonight" tiles: one per person who is training tonight.
export const TONIGHT: { personId: string; sessionId: string }[] = [
  { personId: 'faisal', sessionId: 's-legs' },
  { personId: 'khalid', sessionId: 's-padel' },
  { personId: 'yousef', sessionId: 's-run' },
  { personId: 'omar', sessionId: 's-push' },
  { personId: 'majed', sessionId: 's-padel' },
  { personId: 'saud', sessionId: 's-run' },
  { personId: 'rakan', sessionId: 's-legs' },
];

export const CHAT: Message[] = [
  { id: 'm1', from: 'faisal', text: 'Squat rack at 7:30?', at: '17:42' },
  { id: 'm2', from: 'me', text: 'Yalla, I will be there', at: '17:43' },
  { id: 'm3', from: 'khalid', text: 'Started a split for whey, 2 kg', at: '17:50', kind: 'split' },
  { id: 'm4', from: 'omar', text: 'Bringing chalk', at: '17:58' },
];

export const SPLIT: Split = { id: 'whey', product: 'Whey isolate', detail: '2 kg · chocolate', total: 270, shares: 4, paidBy: ['khalid', 'faisal'], pickup: 'Front desk · Thu' };

export const NOTICES: Notice[] = [
  { id: 'n1', title: 'Faisal said Yalla', body: 'Leg day at 7:30 pm. 3 spots left.', at: '2m', unread: true, kind: 'yalla' },
  { id: 'n2', title: 'Khalid joined Padel doubles', body: 'One more spot before the match is full.', at: '18m', unread: true, kind: 'join' },
  { id: 'n3', title: 'Split almost done', body: 'Whey isolate · 135 SAR left.', at: '1h', unread: false, kind: 'split' },
  { id: 'n4', title: '21-day streak', body: 'Keep it going tonight.', at: '5h', unread: false, kind: 'streak' },
];
