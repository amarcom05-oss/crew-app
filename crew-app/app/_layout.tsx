import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts, InterTight_400Regular, InterTight_500Medium, InterTight_600SemiBold, InterTight_700Bold } from '@expo-google-fonts/inter-tight';
import { IBMPlexSansArabic_400Regular, IBMPlexSansArabic_500Medium, IBMPlexSansArabic_600SemiBold } from '@expo-google-fonts/ibm-plex-sans-arabic';
import { Platform, View } from 'react-native';
import { C } from '@/theme/tokens';
import { useApp } from '@/store/useApp';

SplashScreen.preventAutoHideAsync().catch(() => {});

// Web only: hide the browser's blue focus ring on text fields.
if (Platform.OS === 'web' && typeof document !== 'undefined') {
  const st = document.createElement('style');
  st.textContent = 'input:focus, textarea:focus { outline: none; }';
  document.head.appendChild(st);
}

// Wait until saved data (login, language) has loaded from the phone.
function useHydrated() {
  const [done, setDone] = useState(useApp.persist.hasHydrated());
  useEffect(() => {
    const off = useApp.persist.onFinishHydration(() => setDone(true));
    if (useApp.persist.hasHydrated()) setDone(true);
    return off;
  }, []);
  return done;
}

export default function RootLayout() {
  const [fonts, fontError] = useFonts({
    InterTight_400Regular, InterTight_500Medium, InterTight_600SemiBold, InterTight_700Bold,
    IBMPlexSansArabic_400Regular, IBMPlexSansArabic_500Medium, IBMPlexSansArabic_600SemiBold,
  });
  const hydrated = useHydrated();
  const lang = useApp((s) => s.lang);
  const rtl = lang === 'ar';
  // If a font fails to load we still open the app with the system font.
  const ready = (fonts || !!fontError) && hydrated;

  useEffect(() => { if (ready) SplashScreen.hideAsync().catch(() => {}); }, [ready]);
  useEffect(() => {
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      document.documentElement.lang = lang;
      document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    }
  }, [lang]);

  if (!ready) return <View style={{ flex: 1, backgroundColor: C.blue }} />;

  // `direction` mirrors every row in Arabic without restarting the app.
  const app = (
    <SafeAreaProvider>
      <View style={{ flex: 1, direction: rtl ? 'rtl' : 'ltr' }}>
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: C.bg }, animation: rtl ? 'slide_from_left' : 'slide_from_right' }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(onboarding)" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="create" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
          <Stack.Screen name="live/[id]" options={{ animation: 'fade' }} />
          <Stack.Screen name="done/[id]" options={{ animation: 'fade', gestureEnabled: false }} />
          <Stack.Screen name="report" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
        </Stack>
      </View>
    </SafeAreaProvider>
  );
  // In a desktop browser, show the app at phone size so it looks like the real thing.
  if (Platform.OS !== 'web') return app;
  return (
    <View style={{ flex: 1, backgroundColor: '#111216', alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: '100%', maxWidth: 400, height: '100%', maxHeight: 860, borderRadius: 44, overflow: 'hidden', backgroundColor: C.bg }}>{app}</View>
    </View>
  );
}
