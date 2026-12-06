import { useColorScheme } from 'react-native';
import { useApp } from './store';

export const LIME = '#D7E84A';
export const GREEN = '#30D158';
export const RED = '#FF453A';
export const BLUE = '#2F6FD6';

export const themes = {
  light: { bg: '#FFFFFF', ink: '#141414', sub: '#6E6E73', card: '#F5F5F7', card2: '#FFFFFF', line: '#E5E5EA', btn: '#141414', idle: '#8E8E93', dim: 'rgba(0,0,0,0.45)' },
  dark: { bg: '#0B0B0C', ink: '#FFFFFF', sub: '#98989D', card: '#1C1C1E', card2: '#2C2C2E', line: '#2C2C2E', btn: '#2C2C2E', idle: '#8E8E93', dim: 'rgba(0,0,0,0.6)' },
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
