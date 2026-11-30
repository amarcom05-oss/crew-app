import { Pressable, View } from 'react-native';
import { C } from '@/theme/tokens';
import { useApp } from '@/store/useApp';
import { T } from './ui';

// English / Arabic switch. Changes the whole app instantly.
export function LangSwitch() {
  const lang = useApp((s) => s.lang);
  const setLang = useApp((s) => s.setLang);
  return (
    <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', backgroundColor: C.ink, borderRadius: 999, padding: 4, direction: 'ltr' }}>
      {(['ar', 'en'] as const).map((l) => (
        <Pressable key={l} accessibilityRole="radio" accessibilityState={{ selected: lang === l }} onPress={() => setLang(l)}
          style={{ backgroundColor: lang === l ? '#2A2C33' : 'transparent', borderRadius: 999, paddingHorizontal: 12, height: 34, justifyContent: 'center' }}>
          <T v="label" color={C.white} style={{ textAlign: 'center', fontFamily: l === 'ar' ? 'IBMPlexSansArabic_600SemiBold' : 'InterTight_600SemiBold', lineHeight: 18 }}>{l === 'ar' ? 'العربية' : 'EN'}</T>
        </Pressable>
      ))}
    </View>
  );
}
