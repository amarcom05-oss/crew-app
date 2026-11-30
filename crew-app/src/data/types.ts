import type { SportId } from '@/theme/sports';

export type Level = 'Beginner' | 'Regular' | 'Pro';

export type Person = {
  id: string;
  name: string;
  initials: string;
  color: string; // avatar background
  fg: string; // avatar text colour
  sport: SportId;
  level: Level;
  gym: string;
};

export type PlanItem = { name: string; detail: string };

export type Session = {
  id: string;
  sport: SportId;
  title: string;
  time: string; // display time, e.g. "7:30 pm"
  day: string; // "Tonight", "Thu"
  place: string;
  hostId: string;
  memberIds: string[];
  spots: number; // total spots including host
  level: Level;
  plan: PlanItem[];
  sameGender: true; // always on for every session
};

export type Message = { id: string; from: string; text: string; at: string; kind?: 'text' | 'split' | 'session' };

export type Split = {
  id: string;
  product: string;
  detail: string;
  total: number; // SAR
  shares: number;
  paidBy: string[];
  pickup: string;
};

export type Notice = { id: string; title: string; body: string; at: string; unread: boolean; kind: 'yalla' | 'join' | 'split' | 'streak' };
