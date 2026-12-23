import { useColorScheme } from 'react-native';
import { useApp } from './store';

/* Soft pastel colours taken from the characters. A screen uses two neighbours at a time, never a rainbow. */
export const PAL = {
  coral: '#FF8E7F', peach: '#FFB27A', butter: '#FFD97A', mint: '#8FE3B4',
  aqua: '#7DDDEA', peri: '#8FA3FF', lilac: '#B89CFF', pink: '#FF9CC9',
};
export const PAIRS: [string, string][] = [
  [PAL.coral, PAL.lilac], [PAL.aqua, PAL.peri], [PAL.pink, PAL.lilac], [PAL.mint, PAL.aqua], [PAL.peri, PAL.pink],
  [PAL.coral, PAL.pink], [PAL.lilac, PAL.aqua], [PAL.peach, PAL.coral], [PAL.mint, PAL.peri],
];
/** A stable colour pair for a screen or item: same key, same pair. */
export function pairFor(key: string): [string, string] {
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return PAIRS[h % PAIRS.length];
}

// Kept for older code: the single lime accent is gone, these now point at the soft colours.
export const LIME = PAL.mint;
export const GREEN = '#30D158';
export const RED = '#D92D20';
export const RED_TEXT = '#D70015';
/** Court green, matching the sport banner. */
export const BLUE = '#2E7351';
export const COURT: [string, string] = ['#2E7351', '#1A4A33'];

export const themes = {
  light: { bg: '#FFFFFF', ink: '#141414', sub: '#6E6E73', card: '#F5F5F7', card2: '#FFFFFF', line: '#E5E5EA', btn: '#15161A', idle: '#8E8E93', dim: 'rgba(0,0,0,0.45)' },
  dark: { bg: '#0B0B0C', ink: '#FFFFFF', sub: '#AEAEB2', card: '#1C1C1E', card2: '#2C2C2E', line: '#2C2C2E', btn: '#2C2C2E', idle: '#8E8E93', dim: 'rgba(0,0,0,0.6)' },
};
export type Theme = typeof themes.light;

/** Light or dark, following the user's choice or the phone when set to Auto. */
export function useTheme(): { c: Theme; dark: boolean } {
  const pref = useApp((s) => s.appearance);
  const sys = useColorScheme();
  const dark = pref === 'dark' || (pref === 'auto' && sys === 'dark');
  return { c: dark ? themes.dark : themes.light, dark };
}

/** Soft coloured glow. iOS draws it; Android falls back to a flat look. */
export const glow = (color: string, radius = 8) => ({
  shadowColor: color, shadowOpacity: 0.8, shadowRadius: radius, shadowOffset: { width: 0, height: 0 },
});

export const R = { sm: 18, md: 24, lg: 30, xl: 34, pill: 999 };
