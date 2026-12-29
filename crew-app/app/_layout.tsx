import { useEffect, useState } from 'react';
import { Alert, I18nManager, Platform, Pressable, Text, View } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts, Nunito_500Medium } from '@expo-google-fonts/nunito';
import { BalooBhaijaan2_500Medium, BalooBhaijaan2_600SemiBold } from '@expo-google-fonts/baloo-bhaijaan-2';
import { useApp } from '@/store';
import { useTheme } from '@/theme';

/* The app turns itself right-to-left from its own language setting, whatever the phone's language is. */
if (Platform.OS !== 'web') { I18nManager.allowRTL(false); I18nManager.swapLeftAndRightInRTL(false); }

SplashScreen.preventAutoHideAsync().catch(() => {});

/* Keep the app open when something goes wrong in a tap handler, and show what happened. */
const EU = (globalThis as any).ErrorUtils;
if (EU && !(globalThis as any).__crewHandler) {
  (globalThis as any).__crewHandler = true;
  const prev = EU.getGlobalHandler();
  EU.setGlobalHandler((err: any, fatal: boolean) => {
    if (__DEV__) return prev(err, fatal);
    Alert.alert('Something went wrong · صار خطأ', String(err?.message ?? err).slice(0, 300));
  });
}

/** Shown instead of a crash if a screen fails to draw. Screenshot it and send it to us. */
export function ErrorBoundary({ error, retry }: { error: Error; retry: () => Promise<void> }) {
  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF', padding: 24, justifyContent: 'center', gap: 14 }}>
      <Text style={{ fontSize: 24, fontWeight: '600', color: '#141414' }}>Something went wrong · صار خطأ</Text>
      <Text selectable style={{ fontSize: 13, color: '#6E6E73' }}>{String(error?.message ?? error).slice(0, 500)}</Text>
      <Pressable onPress={retry} style={{ marginTop: 10, paddingVertical: 16, borderRadius: 999, backgroundColor: '#141414', alignItems: 'center' }}>
        <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '600' }}>Try again · حاول مرة ثانية</Text>
      </Pressable>
    </View>
  );
}

function useHydrated() {
  const [done, setDone] = useState(useApp.persist.hasHydrated());
  useEffect(() => {
    const off = useApp.persist.onFinishHydration(() => setDone(true));
    if (useApp.persist.hasHydrated()) setDone(true);
    return off;
  }, []);
  return done;
}

const SHEETS = ['action', 'comments', 'report', 'time', 'delete'];

export default function RootLayout() {
  const [fonts, fontError] = useFonts({
    Nunito_500Medium, BalooBhaijaan2_500Medium, BalooBhaijaan2_600SemiBold,
  });
  const hydrated = useHydrated();
  const lang = useApp((s) => s.lang);
  const { c, dark } = useTheme();
  const rtl = lang === 'ar';
  const ready = (fonts || !!fontError) && hydrated;

  useEffect(() => { if (ready) SplashScreen.hideAsync().catch(() => {}); }, [ready]);
  useEffect(() => {
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      document.documentElement.lang = lang;
      document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    }
  }, [lang]);

  if (!ready) return <View style={{ flex: 1, backgroundColor: c.bg }} />;

  return (
    <SafeAreaProvider>
      <StatusBar style={dark ? 'light' : 'dark'} />
      {/* `direction` mirrors every row in Arabic instantly, without restarting the app. */}
      <View {...(Platform.OS === 'web' ? ({ lang } as object) : null)} style={{ flex: 1, direction: rtl ? 'rtl' : 'ltr', backgroundColor: c.bg }}>
        {/* On iPhone the clock's colour belongs to each screen, so it must follow the look chosen in the app, not the phone's. */}
        <Stack screenOptions={{ ...(Platform.OS === 'ios' ? { statusBarStyle: dark ? 'light' : 'dark' } : null), headerShown: false, contentStyle: { backgroundColor: c.bg }, animation: rtl ? 'ios_from_left' : 'ios_from_right' }}>
          <Stack.Screen name="index" options={{ animation: 'none' }} />
          <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
          <Stack.Screen name="story" options={{ animation: 'fade', contentStyle: { backgroundColor: c.bg } }} />
          {SHEETS.map((n) => (
            <Stack.Screen key={n} name={n} options={{ presentation: 'transparentModal', animation: 'fade', contentStyle: { backgroundColor: 'transparent' } }} />
          ))}
        </Stack>
      </View>
    </SafeAreaProvider>
  );
}
