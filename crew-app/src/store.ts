import { useState } from 'react';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Directory, File, Paths } from 'expo-file-system';
import { daysTo, dueFor, momentIn, openById, OUT, pinned, SPECS, type For, type Me, type Meet, type SportId } from './data';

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

export type MySession = { id: string; sport: SportId; day: number; time: number; venue: number; meet?: Meet; players: number; level: Level; note: string; /** what the whole court costs, shared by everyone */ price?: number; /** when it starts */ due?: number; /** who sees it and can join */ who?: For };
export type Draft = { sport: SportId; day: number; time: number; venue: number; meet?: Meet; players: number; level: Level; note: string; price?: number; who?: For; /** `who` came from the profile or the filter, not from the person's own tap */ auto?: boolean };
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
  me: '' as Me, /* only to know which sessions you can join */
  seenBy: 'all' as For, /* who sees your profile and can write to you */
  just: false, /* the lists show only the ones for people like you */
  sports: [] as SportId[],
  pains: [] as number[],
  goals: [0] as number[],
  onlyVerified: false,
  clubs: [] as string[],
  going: [] as string[],
  chats: {} as Record<string, Said[]>,
  level: 1 as Level,
  days: [1, 3, 5] as number[],
  slot: 'evening' as Slot,
  gym: -1, /* none yet */
  ramadan: false,
  reminders: true,
  crewActivity: false,
  findMe: 'gym' as FindMe,
  showAtGym: true,
  showDistance: false,
  joined: [] as string[],
  due: {} as Record<string, number>, /* when the ones you joined start */
  spots: {} as Record<string, number>, /* where you stand in a session, and your role there */
  roles: {} as Record<string, number>,
  hosted: [] as MySession[],
  draft: { sport: 'padel', day: 0, time: 2, venue: 0, players: 4, level: 1, note: '' } as Draft,
  splitClaimed: false,
  mySplit: null as null | { product: number; shares: number; flavour: number },
  blocked: [] as string[],
  crew: [] as string[],
  requests: ['r1', 'r2'] as string[],
  liked: [] as string[],
  posts: [] as Post[],
  past: [] as { id: string; at: number }[], /* sessions you finished and rated */
  day: 0, /* changes at midnight, so that pages with days on them are drawn again */
};
type Data = typeof fresh;

type Actions = {
  set: (p: Partial<Data>) => void;
  setDraft: (p: Partial<Draft>) => void;
  toggle: (key: 'sports' | 'days' | 'joined' | 'liked' | 'crew' | 'blocked' | 'clubs' | 'going' | 'pains' | 'goals', value: any) => void;
  reset: () => void;
};

/** What was saved could not be read. The app then opens as new instead of never. */
export const lost = { yes: false, tell: () => {} };

export const useApp = create<Data & Actions>()(
  persist(
    (set, get) => ({
      ...fresh,
      set: (p) => set(p),
      setDraft: (p) => { const d = get().draft; set({ draft: { ...d, ...(p.sport && p.sport !== d.sport ? { venue: d.venue < 0 && OUT.includes(p.sport) ? -1 : 0, players: OUT.includes(p.sport) ? 4 : SPECS[p.sport].z, price: 0 } : null), ...p } }); }, /* another sport has other places and another number of people, but your own meeting point fits all that have no court */
      toggle: (key, value) => {
        const list = get()[key] as any[];
        set({ [key]: list.includes(value) ? list.filter((x) => x !== value) : [...list, value] } as any);
      },
      reset: () => {
        dropPhotos();
        set({ ...fresh, code: newCode(), lang: get().lang, appearance: get().appearance });
      },
    }),
    {
      name: 'cro-v3', storage: createJSONStorage(() => AsyncStorage), version: 1,
      onRehydrateStorage: () => (st, error) => { if (error) { lost.yes = true; lost.tell(); return; } const p = st && pinned(st); if (p) st.set(p); },
      /* Before 1 everybody began with 12 days, six friends, a club, an event and two blocked accounts that were never theirs, and nobody kept when a session starts. */
      migrate: (was: any, v) => {
        if (v >= 1 || !was) return was; const same = (x: string[] = [], y: string[]) => x.length === y.length && y.every((q) => x.includes(q));
        return { ...was, blocked: (was.blocked ?? []).filter((x: string) => x !== 'b1' && x !== 'b2'), crew: same(was.crew, ['saud', 'mishal', 'reem', 'faisal', 'turki', 'noura']) ? [] : was.crew ?? [], clubs: same(was.clubs, ['c1']) ? [] : was.clubs ?? [], going: same(was.going, ['e1']) ? [] : was.going ?? [],
          due: Object.fromEntries((was.joined ?? []).flatMap((id: string) => { const o = openById(id); return o ? [[id, dueFor(o)]] : []; })) };
      },
    },
  ),
);

/** The session a page was opened for, and when it starts. The page stays with it after midnight, when the plain id passes on to the next day's. */
export function useThis(asked: string): [string, number] {
  const { joined, due } = useApp(), o = openById(asked), [on] = useState(() => momentIn(asked, joined.includes(asked) ? due : undefined));
  const same = (at: number) => daysTo(at) === daysTo(on);
  return [!o || asked.includes('~') || same((joined.includes(asked) && due[asked]) || dueFor(o)) ? asked : `${asked}~${on}`, on];
}

/** Text in both languages, picked by the current language. */
export function useL() {
  const lang = useApp((s) => s.lang);
  const rtl = lang === 'ar';
  const tr = (en: string, ar: string) => (rtl ? ar : en);
  /** Numbers in the reader's own digits. */
  const n = (v: string | number) => (rtl ? String(v).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]).replace('.', '٫') : String(v));
  /** One of a [English, Arabic] pair, digits included. */
  const b = (p: readonly [string, string] | string) => (typeof p === 'string' ? n(p) : rtl ? p[1] : p[0]);
  /** The word that goes with a number: Arabic has its own for one, two, three to ten, and more. */
  const of = (v: number, en: [string, string], ar: [string, string, string, string]) => (rtl ? ar[v === 1 ? 0 : v === 2 ? 1 : v % 100 > 2 && v % 100 < 11 ? 2 : 3] : en[v === 1 ? 0 : 1]);
  return { tr, rtl, lang, n, b, of };
}
