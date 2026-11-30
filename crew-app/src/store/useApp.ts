import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '@/data/api';
import { CHAT, ME, NOTICES, PEOPLE, SESSIONS, SPLIT, TONIGHT } from '@/data/mock';
import type { Level, Message, Notice, Person, Session, Split } from '@/data/types';
import type { SportId } from '@/theme/sports';

export type Lang = 'en' | 'ar';
export type Gender = 'male' | 'female';
type Settings = { ramadan: boolean; showMe: boolean; alerts: boolean };
type Profile = { gym: string; sports: SportId[]; level: Level; days: number[]; time: 'Morning' | 'Evening' | 'Night' };

// First launch follows the phone's language; after that the user's choice is saved.
function deviceLang(): Lang {
  try {
    const loc = Intl.DateTimeFormat().resolvedOptions().locale || '';
    return loc.toLowerCase().startsWith('ar') ? 'ar' : 'en';
  } catch {
    return 'en';
  }
}

type Data = {
  lang: Lang;
  onboarded: boolean;
  phone: string;
  gender: Gender | null;
  selfie: string | null; // local photo uri until uploaded
  me: Person;
  profile: Profile;
  people: Person[];
  sessions: Session[];
  tonight: { personId: string; sessionId: string }[];
  chat: Message[];
  split: Split;
  notices: Notice[];
  settings: Settings;
  points: number;
  streak: number;
  blocked: string[];
  waitlist: string[];
  crew: string[];
};

type Actions = {
  setLang: (l: Lang) => void;
  setPhone: (p: string) => void;
  setGender: (g: Gender) => void;
  setSelfie: (uri: string) => void;
  setName: (name: string) => void;
  saveProfile: (p: Partial<Profile>) => void;
  finishOnboarding: () => void;
  logOut: () => void;
  deleteAccount: () => Promise<void>;
  join: (sessionId: string) => void;
  leave: (sessionId: string) => void;
  joinWaitlist: (sessionId: string) => void;
  createSession: (input: { sport: SportId; time: string; spots: number; level: Level; crewOnly: boolean }) => string;
  send: (text: string) => void;
  claimSplit: () => void;
  toggle: (k: keyof Settings) => void;
  readAll: () => void;
  finishSession: (sessionId: string) => void;
  block: (personId: string) => void;
  unblock: (personId: string) => void;
  report: (personId: string, reason: string, note: string) => Promise<void>;
  addToCrew: (personId: string) => void;
};

const initial = (): Data => ({
  lang: deviceLang(),
  onboarded: false,
  phone: '',
  gender: null,
  selfie: null,
  me: ME,
  profile: { gym: 'Fitness Time · Olaya', sports: ['gym', 'padel'], level: 'Regular', days: [0, 2, 4], time: 'Night' },
  people: PEOPLE,
  sessions: SESSIONS,
  tonight: TONIGHT,
  chat: CHAT,
  split: SPLIT,
  notices: NOTICES,
  settings: { ramadan: true, showMe: true, alerts: true },
  points: 2340,
  streak: 21,
  blocked: [],
  waitlist: [],
  crew: [],
});

const initialsOf = (name: string) => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const s = parts.length > 1 ? parts[0][0] + parts[1][0] : name.trim().slice(0, 2);
  return s.toUpperCase();
};

export const useApp = create<Data & Actions>()(
  persist(
    (set, get) => ({
      ...initial(),

      setLang: (lang) => set({ lang }),
      setPhone: (phone) => set({ phone }),
      setGender: (gender) => set({ gender }),
      setSelfie: (selfie) => set({ selfie }),
      setName: (name) => set({ me: { ...get().me, name: name.trim(), initials: initialsOf(name) } }),
      saveProfile: (p) => set({ profile: { ...get().profile, ...p } }),
      finishOnboarding: () => set({ onboarded: true }),
      logOut: () => set({ onboarded: false, phone: '' }),
      deleteAccount: async () => {
        await api.deleteAccount();
        set({ ...initial(), lang: get().lang });
      },

      join: (id) => {
        set({ sessions: get().sessions.map((s) => (s.id === id && !s.memberIds.includes('me') ? { ...s, memberIds: [...s.memberIds, 'me'] } : s)) });
        api.joinSession(id);
      },
      leave: (id) => {
        set({ sessions: get().sessions.map((s) => (s.id === id ? { ...s, memberIds: s.memberIds.filter((m) => m !== 'me') } : s)) });
        api.leaveSession(id);
      },
      joinWaitlist: (id) => { if (!get().waitlist.includes(id)) set({ waitlist: [...get().waitlist, id] }); },
      createSession: ({ sport, time, spots, level }) => {
        const id = 's-' + Date.now().toString(36);
        const titles: Record<SportId, string> = { gym: 'Gym session', padel: 'Padel doubles', run: 'Group run', tennis: 'Tennis', pingpong: 'Ping pong', swim: 'Swim laps', football: '5-a-side', yoga: 'Yoga flow' };
        const s: Session = { id, sport, title: titles[sport], time, day: 'Tonight', place: get().profile.gym, hostId: 'me', memberIds: ['me'], spots, level, sameGender: true, plan: [{ name: 'Warm-up', detail: '10 min' }] };
        set({ sessions: [s, ...get().sessions] });
        api.createSession(s);
        return id;
      },
      send: (text) => {
        const at = new Date().toTimeString().slice(0, 5);
        set({ chat: [...get().chat, { id: 'm' + Date.now(), from: 'me', text, at }] });
        api.sendMessage('crew', text);
      },
      claimSplit: () => {
        const sp = get().split;
        if (!sp.paidBy.includes('me')) set({ split: { ...sp, paidBy: [...sp.paidBy, 'me'] } });
        api.claimSplitShare(sp.id);
      },
      toggle: (k) => set({ settings: { ...get().settings, [k]: !get().settings[k] } }),
      readAll: () => set({ notices: get().notices.map((n) => ({ ...n, unread: false })) }),
      finishSession: () => set({ points: get().points + 140, streak: get().streak + 1 }),
      block: (id) => { if (!get().blocked.includes(id)) set({ blocked: [...get().blocked, id] }); api.blockMember(id); },
      unblock: (id) => { set({ blocked: get().blocked.filter((x) => x !== id) }); api.unblockMember(id); },
      report: async (id, reason, note) => { await api.reportMember(id, reason, note); },
      addToCrew: (id) => { if (!get().crew.includes(id)) set({ crew: [...get().crew, id] }); },
    }),
    {
      name: 'crew-app',
      version: 3,
      storage: createJSONStorage(() => AsyncStorage),
      // Keep the member's own account and choices; refresh the demo people and sessions.
      migrate: (old: any) => {
        const keep = ['lang', 'onboarded', 'phone', 'gender', 'selfie', 'me', 'profile', 'settings', 'points', 'streak', 'blocked', 'crew'];
        const next: any = initial();
        if (old && typeof old === 'object') for (const k of keep) if (old[k] !== undefined) next[k] = old[k];
        return next;
      },
    },
  ),
);

export const personById = (people: Person[], id: string): Person => {
  if (id === 'me') return useApp.getState().me;
  return people.find((p) => p.id === id) ?? ME;
};
