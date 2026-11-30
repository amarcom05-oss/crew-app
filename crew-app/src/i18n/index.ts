import { useCallback } from 'react';
import { useApp, type Lang } from '@/store/useApp';
import { AR } from './ar';

export type Vars = Record<string, string | number>;

// English text is the key. Arabic comes from the AR table; anything missing
// (for example a name a member typed) is shown as written.
export function translate(lang: Lang, s: string, vars?: Vars): string {
  let out = s;
  if (lang === 'ar') out = AR[s] ?? arPattern(s) ?? s;
  if (vars) for (const k in vars) out = out.split('{' + k + '}').join(String(vars[k]));
  return out;
}

// Times like "7:30 pm" and ages like "18m" are built in code, so translate them by shape.
function arPattern(s: string): string | null {
  let m = s.match(/^(\d{1,2}(?::\d{2})?) (am|pm)$/);
  if (m) return `${m[1]} ${m[2] === 'am' ? 'ص' : 'م'}`;
  // Keep "4 × 8" in reading order inside Arabic text.
  if (/^\d+ × \d+$/.test(s)) return '\u2066' + s + '\u2069';
  m = s.match(/^(\d+)(m|h|d)$/);
  if (m) return `${m[1]}${m[2] === 'm' ? 'د' : m[2] === 'h' ? 'س' : 'ي'}`;
  return null;
}

export function useT() {
  const lang = useApp((s) => s.lang);
  const t = useCallback((s: string, vars?: Vars) => translate(lang, s, vars), [lang]);
  return { t, lang, isRTL: lang === 'ar' };
}

// For the few places outside React (alerts).
export const tNow = (s: string, vars?: Vars) => translate(useApp.getState().lang, s, vars);

export const AR_FONT: Record<string, string> = {
  InterTight_400Regular: 'IBMPlexSansArabic_400Regular',
  InterTight_500Medium: 'IBMPlexSansArabic_500Medium',
  InterTight_600SemiBold: 'IBMPlexSansArabic_600SemiBold',
  // The 700 weight file is missing from the font package, so bold uses 600.
  InterTight_700Bold: 'IBMPlexSansArabic_600SemiBold',
};
