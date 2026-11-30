import { useRef, useState } from 'react';
import { AccessibilityActionEvent, Animated, PanResponder, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { C } from '@/theme/tokens';
import { Icon } from './Icon';
import { T } from './ui';
import { useT } from '@/i18n';

const KNOB = 58;
const PAD = 6;

// v3 signature control: drag the black knob to the end to say Yalla.
export function SlideToYalla({ label, onComplete, fill = C.blue, track = C.white }: { label?: string; onComplete: () => void; fill?: string; track?: string }) {
  const { t, isRTL } = useT();
  const text = label ?? t('Slide to Yalla');
  const dir = isRTL ? -1 : 1; // in Arabic the knob slides right to left
  const dirRef = useRef(dir); dirRef.current = dir;
  const [w, setW] = useState(0);
  const x = useRef(new Animated.Value(0)).current;
  const max = Math.max(0, w - KNOB - PAD * 2);
  const done = useRef(false);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    Animated.spring(x, { toValue: max, useNativeDriver: false }).start();
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    onComplete();
  };

  const pan = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => !done.current,
    onMoveShouldSetPanResponder: () => !done.current,
    onPanResponderGrant: () => Haptics.selectionAsync().catch(() => {}),
    onPanResponderMove: (_e, g) => x.setValue(Math.max(0, Math.min(maxRef.current, g.dx * dirRef.current))),
    onPanResponderRelease: (_e, g) => {
      if (g.dx * dirRef.current > maxRef.current * 0.82) finishRef.current();
      else Animated.spring(x, { toValue: 0, useNativeDriver: false, bounciness: 10 }).start();
    },
  })).current;
  const maxRef = useRef(max); maxRef.current = max;
  const finishRef = useRef(finish); finishRef.current = finish;

  const onAction = (e: AccessibilityActionEvent) => { if (e.nativeEvent.actionName === 'activate') finish(); };

  return (
    <View
      accessible accessibilityRole="adjustable" accessibilityLabel={text} accessibilityHint={t("Double tap to confirm")}
      accessibilityActions={[{ name: 'activate' }]} onAccessibilityAction={onAction}
      onLayout={(e) => setW(e.nativeEvent.layout.width)}
      style={{ height: KNOB + PAD * 2, borderRadius: 999, backgroundColor: track, overflow: 'hidden', borderWidth: track === C.white ? 1.5 : 0, borderColor: C.line2 }}>
      <Animated.View style={{ position: 'absolute', [isRTL ? 'right' : 'left']: 0, top: 0, bottom: 0, borderRadius: 999, backgroundColor: fill, width: Animated.add(x, KNOB + PAD * 2) }} />
      <Animated.View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', [isRTL ? 'paddingRight' : 'paddingLeft']: 50, opacity: x.interpolate({ inputRange: [0, Math.max(1, max * 0.5)], outputRange: [1, 0], extrapolate: 'clamp' }) }}>
        <T v="label" style={{ fontSize: 16 }} color={track === C.white ? C.ink : C.white}>{text}</T>
      </Animated.View>
      <Animated.View {...pan.panHandlers} style={{ position: 'absolute', [isRTL ? 'right' : 'left']: PAD, top: PAD, width: KNOB, height: KNOB, borderRadius: 999, backgroundColor: C.ink, alignItems: 'center', justifyContent: 'center', transform: [{ translateX: Animated.multiply(x, dir) }] }}>
        <Icon name="arrow" color={C.lime} size={22} width={2.6} />
      </Animated.View>
    </View>
  );
}
