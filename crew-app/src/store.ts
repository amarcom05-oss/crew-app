import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { SportId } from './data';

export type Lang = 'en' | 'ar';
export type Appearance = 'light' | 'dark' | 'auto';
export type Gender = 'male' | 'female';
export type Level = 0 | 1 | 2;
export type Slot = 'morning' | 'afternoon' | 'evening' | 'late';
export type FindMe = 'nearby' | 'gym' | 'crew';

export type MySession = { id: string; sport: SportId; day: number; time: number; venue: number; players: number; level: Level; note: string };
export type Draft = { sport: SportId; day: number; time: number; venue: number; players: number; level: Level; note: string };
export type Post = { id: string; text: string; sport: SportId; at: number };

function deviceLang(): Lang {
  try {
    const loc = Intl.DateTimeFormat().resolvedOptions().locale || '';
    return loc.toLowerCase().startsWith('ar') ? 'ar' : 'en';
  } catch {
    return 'en';
  }
}

const fresh = {
  lang: deviceLang() as Lang,
  appearance: 'auto' as Appearance,
  onboarded: false,
  phone: '',
  gender: null as Gender | null,
  selfie: null as string | null,
  name: '',
  sports: ['padel', 'gym', 'running'] as SportId[],
  level: 1 as Level,
  days: [1, 2, 4] as number[],
  slot: 'evening' as Slot,
  gym: 0,
  ramadan: true,
  reminders: true,
  crewActivity: false,
  findMe: 'gym' as FindMe,
  showAtGym: true,
  showDistance: false,
  joined: [] as string[],
  spots: {} as Record<string, number>,
  hosted: [] as MySession[],
  draft: { sport: 'padel', day: 0, time: 2, venue: 0, players: 4, level: 1, note: '' } as Draft,
  splitClaimed: false,
  mySplit: null as null | { shares: number; flavour: number },
  blocked: ['b1', 'b2'] as string[],
  crew: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'] as string[],
  requests: ['r1', 'r2'] as string[],
  liked: [] as string[],
  posts: [] as Post[],
  streak: 12,
};
type Data = typeof fresh;

type Actions = {
  set: (p: Partial<Data>) => void;
  setDraft: (p: Partial<Draft>) => void;
  toggle: (key: 'sports' | 'days' | 'joined' | 'liked' | 'crew' | 'blocked', value: any) => void;
  reset: () => void;
};

export const useApp = create<Data & Actions>()(
  persist(
    (set, get) => ({
      ...fresh,
      set: (p) => set(p),
      setDraft: (p) => set({ draft: { ...get().draft, ...p } }),
      toggle: (key, value) => {
        const list = get()[key] as any[];
        set({ [key]: list.includes(value) ? list.filter((x) => x !== value) : [...list, value] } as any);
      },
      reset: () => set({ ...fresh, lang: get().lang, appearance: get().appearance }),
    }),
    { name: 'crew-v2', storage: createJSONStorage(() => AsyncStorage) },
  ),
);

/** Text in both languages, picked by the current language. */
export function useL() {
  const lang = useApp((s) => s.lang);
  const rtl = lang === 'ar';
  const tr = (en: string, ar: string) => (rtl ? ar : en);
  return { tr, rtl, lang };
}
