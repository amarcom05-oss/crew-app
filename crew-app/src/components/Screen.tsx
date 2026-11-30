import { ReactNode } from 'react';
import { ScrollView, StyleProp, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { C } from '@/theme/tokens';

// Page wrapper: background, safe areas, optional scroll, room for the tab bar.
export function Screen({ children, bg = C.bg, scroll = true, light = false, tabs = false, style, padTop = true }: {
  children: ReactNode; bg?: string; scroll?: boolean; light?: boolean; tabs?: boolean; style?: StyleProp<ViewStyle>; padTop?: boolean;
}) {
  const inset = useSafeAreaInsets();
  const pad = { paddingTop: padTop ? inset.top + 8 : 0, paddingBottom: (tabs ? 110 : 24) + inset.bottom };
  return (
    <View style={{ flex: 1, backgroundColor: bg }}>
      <StatusBar style={light ? 'light' : 'dark'} />
      {scroll ? (
        <ScrollView contentContainerStyle={[pad, style]} showsVerticalScrollIndicator={false}>{children}</ScrollView>
      ) : (
        <View style={[{ flex: 1 }, pad, style]}>{children}</View>
      )}
    </View>
  );
}
