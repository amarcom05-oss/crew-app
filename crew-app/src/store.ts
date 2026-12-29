import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Directory, File, Paths } from 'expo-file-system';
import type { SportId } from './data';

/** There is no server yet: no text messages, reports, friend codes, reminders or voice notes, and the people are samples.
 *  Set to false once there is one, and read these again: the selfie texts in start.tsx promise it never leaves the phone,
 *  while me.tsx (Privacy) and find.tsx (Match) then speak of a photo that unlocks. */
export const PREVIEW: boolean = true;
/** The support address, once there is one that somebody reads. */
export const SUPPORT: string = '';

export type Lang = 'en' | 'ar';
export type Appearance = 'light' | 'dark' | 'auto';
export type Level = 0 | 1 | 2;
export type Slot = 'morning' | 'afternoon' | 'evening' | 'late';
export type FindMe = 'nearby' | 'gym' | 'crew';

export type MySession = { id: string; sport: SportId; day: number; time: number; venue: number; players: number; level: Level; note: string };
export type Draft = { sport: SportId; day: number; time: number; venue: number; players: number; level: Level; note: string };
/** One thing said in a chat: words, a voice note or a sticker. */
export type Said = { me: boolean; who?: string; text?: string; voice?: string; sticker?: number; invite?: boolean };
export type Post = { id: string; text: string; sport: SportId; at: number };

function deviceLang(): Lang {
  try {
    const loc = Intl.DateTimeFormat().resolvedOptions().locale || '';
    return loc.toLowerCase().startsWith('ar') ? 'ar' : 'en';
  } catch {
    return 'en';
  }
}

/** A friend code says nothing about the phone number. */
const newCode = () => String(Math.floor(100000 + Math.random() * 900000));
/** Where a selfie is now: iOS can move the app's folder on an update, so only the part after Caches/ holds. */
export function photoAt(uri: string) {
  const rest = uri.split('/Caches/')[1];
  return rest ? Paths.cache.uri.replace(/\/?$/, '/') + rest : uri;
}
/** Takes one selfie off the phone for good. */
export function dropPhoto(uri: string | null) {
  if (uri) try { new File(photoAt(uri)).delete(); } catch { /* already gone */ }
}
/** Takes every photo the camera left here off the phone. */
export function dropPhotos() {
  try { new Directory(Paths.cache, 'ImagePicker').delete(); } catch { /* none taken */ }
}

const fresh = {
  lang: deviceLang() as Lang,
  appearance: 'auto' as Appearance,
  onboarded: false,
  phone: '',
  code: newCode(),
  selfie: null as string | null,
  name: '',
  sports: ['padel', 'gym', 'running'] as SportId[],
  pains: [] as number[],
  goals: [0] as number[],
  onlyVerified: false,
  clubs: ['c1'] as string[],
  going: ['e1'] as string[],
  chats: {} as Record<string, Said[]>,
  level: 1 as Level,
  days: [1, 3, 5] as number[],
  slot: 'evening' as Slot,
  gym: 0,
  ramadan: false,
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
  mySplit: null as null | { product: number; shares: number; flavour: number },
  blocked: ['b1', 'b2'] as string[],
  crew: ['saud', 'mishal', 'reem', 'faisal', 'turki', 'noura'] as string[],
  requests: ['r1', 'r2'] as string[],
  liked: [] as string[],
  posts: [] as Post[],
  streak: 12,
};
type Data = typeof fresh;

type Actions = {
  set: (p: Partial<Data>) => void;
  setDraft: (p: Partial<Draft>) => void;
  toggle: (key: 'sports' | 'days' | 'joined' | 'liked' | 'crew' | 'blocked' | 'clubs' | 'going' | 'pains' | 'goals', value: any) => void;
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
      reset: () => {
        dropPhotos();
        set({ ...fresh, code: newCode(), lang: get().lang, appearance: get().appearance });
      },
    }),
    { name: 'cro-v3', storage: createJSONStorage(() => AsyncStorage) },
  ),
);

/** Text in both languages, picked by the current language. */
export function useL() {
  const lang = useApp((s) => s.lang);
  const rtl = lang === 'ar';
  const tr = (en: string, ar: string) => (rtl ? ar : en);
  /** Numbers in the reader's own digits. */
  const n = (v: string | number) => (rtl ? String(v).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]).replace('.', '٫') : String(v));
  /** One of a [English, Arabic] pair, digits included. */
  const b = (p: readonly [string, string] | string) => (typeof p === 'string' ? n(p) : rtl ? p[1] : p[0]);
  return { tr, rtl, lang, n, b };
}
