import { Platform, useWindowDimensions } from 'react-native';

// Width of the app's screen. In a desktop browser the app is shown at phone size (max 400).
export function useAppWidth() {
  const { width } = useWindowDimensions();
  return Platform.OS === 'web' ? Math.min(width, 400) : width;
}
