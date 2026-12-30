import Svg, { Path } from 'react-native-svg';
import { useL } from './store';
import { useTheme } from './theme';

const D = {
  back: 'M14.500 5.500L8 12l6.500 6.500',
  next: 'M9.500 5.500L16 12l-6.500 6.500',
  plus: 'M12 6v12M6 12h12',
  minus: 'M6 12h12',
  close: 'M6.500 6.500l11 11M17.500 6.500l-11 11',
  share: 'M12 15V4M7.500 8.500L12 4l4.500 4.500M5 14v5h14v-5',
  bell: 'M6 16.500c1.200-1.300 1.500-2.700 1.500-6a4.500 4.500 0 0 1 9 0c0 3.300.3 4.700 1.500 6zM10.300 20h3.400',
  find: 'M15.500 15.500L20 20 M5 11a6 6 0 1 0 12 0a6 6 0 1 0 -12 0',
  undo: 'M8.500 5L4.500 9l4 4M4.500 9h9a5.500 5.500 0 0 1 0 11H9',
  more: 'M5.500 12h.01M12 12h.01M18.500 12h.01',
  pen: 'M5 19l1-4L16 5l3 3L9 18zM14 7l3 3',
  set: 'M4.500 8h7M18.500 8h1M4.500 16h1M12.500 16h7 M12.2 8a2.8 2.8 0 1 0 5.6 0a2.8 2.8 0 1 0 -5.6 0 M6.2 16a2.8 2.8 0 1 0 5.6 0a2.8 2.8 0 1 0 -5.6 0',
  ok: 'M6 12.500l4 4 8.500-9',
  play: 'M8.500 6v12l9.500-6z',
  send: 'M12 19V5.500M6.500 11L12 5.500 17.500 11',
  chat: 'M20 11.500a8 7.300 0 0 1-11.700 6.500L4 19.500l1.400-4A7.300 7.300 0 0 1 4 11.500a8 7.300 0 0 1 16 0z',
  home: 'M4 11l8-6.500 8 6.500v8.500H4z',
  ppl: 'M2.800 19.500a6.200 6.200 0 0 1 12.400 0M15.500 5.800a3.600 3.600 0 0 1 0 6.400M17.800 14.200a6.200 6.200 0 0 1 3.400 5.300 M5.4 9a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0',
  me: 'M4.500 20a7.500 7.500 0 0 1 15 0 M8 8.5a4 4 0 1 0 8 0a4 4 0 1 0 -8 0',
  go: 'M9 7h8v8M17 7L7.500 16.500',
  scan: 'M4 9V7a3 3 0 0 1 3-3h2M15 4h2a3 3 0 0 1 3 3v2M20 15v2a3 3 0 0 1-3 3h-2M9 20H7a3 3 0 0 1-3-3v-2M4.500 12h15',
  pin: 'M12 21c4.500-4.600 7-7.900 7-11a7 7 0 0 0-14 0c0 3.100 2.500 6.400 7 11z M9.5 10a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0',
  cal: 'M5 7.500a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM5 11h14M9 3.500v4M15 3.500v4',
  mic: 'M12 4a2.700 2.700 0 0 1 2.700 2.700v5a2.700 2.700 0 0 1-5.400 0v-5A2.700 2.700 0 0 1 12 4zM6 11.500a6 6 0 0 0 12 0M12 17.500V21',
  smile: 'M9 10h.01M15 10h.01M8.800 14a4 4 0 0 0 6.400 0 M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0',
  cam: 'M4 9a2 2 0 0 1 2-2h2l1.500-2h5L16 7h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z M9 13a3 3 0 1 0 6 0a3 3 0 1 0 -6 0',
  feed: 'M7.500 4.500h9a3 3 0 0 1 3 3v3.500a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3V7.500a3 3 0 0 1 3-3zM7 17.500h10M9.500 20.500h5',
  tag: 'M4.500 12V5.500a1 1 0 0 1 1-1H12l7.600 7.600a1.200 1.200 0 0 1 0 1.700l-5.800 5.800a1.200 1.200 0 0 1-1.700 0zM8.700 8.700h.01',
  flag: 'M6 21V4.500h11l-2.500 4 2.500 4H6',
  block: 'M6.500 6.500l11 11 M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0',
  lock: 'M7.500 11h9a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2zM8.500 11V8a3.500 3.500 0 0 1 7 0v3',
  moon: 'M19 14.500A8 8 0 1 1 10 4.500a6.500 6.500 0 0 0 9 10z',
};
export type IconName = keyof typeof D;
const FLIP: IconName[] = ['back', 'next', 'undo', 'play', 'go'];

/** Round, thick-line icons, the same line as the characters. Arrows turn round in Arabic. */
export function Icon({ name, size = 22, color, w = 2.5 }: { name: IconName; size?: number; color?: string; w?: number }) {
  const { c } = useTheme();
  const { rtl } = useL();
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" style={rtl && FLIP.includes(name) ? { transform: [{ scaleX: -1 }] } : undefined}>
      <Path d={D[name]} fill="none" stroke={color ?? c.ink} strokeWidth={name === 'more' ? 4.6 : w} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
