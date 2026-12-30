import { useColorScheme } from 'react-native';
import { useApp } from './store';

/** Each sport's two lights. */
export const LIGHT: Record<string, [string, string]> = {
  padel: ['#6FDB5B', '#C8F24A'], football: ['#FF8A3D', '#FFC24D'], basketball: ['#A47BFF', '#FF62D2'], tennis: ['#FFD23F', '#FF9F2E'], running: ['#FF5E45', '#FFA63D'],
  gym: ['#8E86FF', '#5FA8FF'], swim: ['#45B6FF', '#3D6BFF'], cycling: ['#C27BFF', '#7C6BFF'], add: ['#A98BFF', '#4FD3E6'],
  volleyball: ['#8E86FF', '#5FA8FF'], hiking: ['#8E86FF', '#5FA8FF'], pingpong: ['#8E86FF', '#5FA8FF'], stretch: ['#8E86FF', '#5FA8FF'],
};
export const GREEN = '#2FB45A';
export const themes = {
  light: { bg: '#FBFBFC', sheet: '#FBFBFC', ink: '#0E0E11', paper: '#F2F2F4', sub: '#66666F', card: '#ECECEF', pane: '#F2F2F5', btn: '#FFFFFF', dot: '#D3D3DA', trk: '#E3E3E9', cta: '#0E0E11', red: '#D9342B', dim: 'rgba(14,14,17,0.32)', edge: 'rgba(14,14,17,0.06)' },
  dark: { bg: '#0C0C0F', sheet: '#141418', ink: '#FFFFFF', paper: '#0E0E11', sub: '#A0A0AA', card: '#1F1F25', pane: '#17171B', btn: '#222228', dot: '#3A3A43', trk: '#2A2A31', cta: '#1F2025', red: '#FF7A6E', dim: 'rgba(0,0,0,0.62)', edge: 'rgba(255,255,255,0.09)' },
};
export type Theme = typeof themes.light;
/** The character's own ink: near-black on light, near-white on dark. */
export const croInk = (dark: boolean) => (dark ? '#F2F2F4' : '#0E0E11');

/** Light or dark, following the user's choice or the phone when set to Auto. */
export function useTheme(): { c: Theme; dark: boolean } {
  const pref = useApp((s) => s.appearance);
  const sys = useColorScheme();
  const dark = pref === 'dark' || (pref === 'auto' && sys === 'dark');
  return { c: dark ? themes.dark : themes.light, dark };
}
