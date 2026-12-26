import { memo, useEffect, useRef } from 'react';
import { Platform, StyleProp, ViewStyle } from 'react-native';
import LottieView from 'lottie-react-native';

export type MotionP = { source: any; loop: boolean; on: boolean; speed?: number; style?: StyleProp<ViewStyle>; onReady?: () => void; onDone?: () => void };
/** Plays one character animation. The phone runs it natively; nothing here runs per frame. */
export const Motion = memo(function Motion({ source, loop, on, speed = 1, style, onReady, onDone }: MotionP) {
  const ref = useRef<LottieView>(null), first = useRef(on), was = useRef(on);
  useEffect(() => { if (was.current === on) return; was.current = on; if (on) ref.current?.resume(); else ref.current?.pause(); }, [on]);
  return <LottieView ref={ref} source={source} autoPlay={first.current} loop={loop} speed={speed} style={style} renderMode={Platform.OS === 'android' ? 'HARDWARE' : 'AUTOMATIC'} onAnimationLoaded={onReady} onAnimationFinish={(cancelled) => { if (!cancelled) onDone?.(); }} />;
}, (a, b) => a.source === b.source && a.on === b.on && a.loop === b.loop && a.style === b.style);
