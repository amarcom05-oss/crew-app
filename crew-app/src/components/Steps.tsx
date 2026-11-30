import { View } from 'react-native';
import { C } from '@/theme/tokens';

// Onboarding progress: 3 steps (phone, selfie, profile).
export function Steps({ step, of = 3 }: { step: number; of?: number }) {
  return (
    <View accessibilityLabel={`Step ${step} of ${of}`} style={{ flexDirection: 'row', gap: 5 }}>
      {Array.from({ length: of }, (_, i) => i + 1).map((i) => (
        <View key={i} style={{ width: i === step ? 26 : 14, height: 5, borderRadius: 5, backgroundColor: i <= step ? C.ink : C.line2 }} />
      ))}
    </View>
  );
}
