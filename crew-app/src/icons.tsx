import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { useL } from './store';
import type { SportId } from './data';

const P: Record<string, string> = {
  back: 'M15 6l-6 6 6 6',
  next: 'M9 6l6 6-6 6',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  bell: 'M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  chat: 'M4 12a8 8 0 1 1 3.3 6.5L4 20l1.3-3.6A8 8 0 0 1 4 12z',
  x: 'M6 6l12 12M18 6 6 18',
  check: 'm5 12.5 4.5 4.5L19 7.5',
  mic: 'M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3',
  cal: 'M4 8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3zM4 10h16M12 13v4M10 15h4',
  pin: 'M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21zM14.5 9.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0',
  info: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM12 11v5M12 8v.5',
  share: 'M21 4 3 11l7 3 3 7z',
  search: 'M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0zm-1 5 4 4',
  gear: 'M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1',
  home: 'M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z',
  feed: 'M4 8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM4 10h16',
  me: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM4.5 20c1-4 4-5.8 7.5-5.8s6.5 1.8 7.5 5.8',
  lock: 'M5 13a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM8 11V8a4 4 0 0 1 8 0v3',
  flag: 'M5 21V4h11l-2 4 2 4H5',
  block: 'M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0zm-13.5-5.5 11 11',
  trash: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',
  tub: 'M7 7h10v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2zM6 4h12v3H6z',
  pen: 'M4 20h4L19 9l-4-4L4 16z',
  fire: 'M12 3s5 4.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 1.5-4S9 11 11 11c0-3 1-8 1-8z',
  bolt: 'M13 2 5 14h6l-1 8 8-12h-6z',
  filter: 'M4 6h16M7 12h10M10 18h4',
  scan: 'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M9 9h6v6H9z',
  camera: 'M4 8h3l2-3h6l2 3h3v11H4zM15.5 13a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0',
  send: 'M21 4 3 11l7 3 3 7z',
};
const FLIP = new Set(['back', 'next', 'arrow']);

export type IconName = keyof typeof P;

export function Icon({ name, size = 20, color = '#141414', stroke = 1.8 }: { name: IconName; size?: number; color?: string; stroke?: number }) {
  const { rtl } = useL();
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={FLIP.has(name) && rtl ? { transform: [{ scaleX: -1 }] } : undefined}>
      <Path d={P[name]} stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function More({ size = 20, color = '#141414' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx="5" cy="12" r="1.8" fill={color} /><Circle cx="12" cy="12" r="1.8" fill={color} /><Circle cx="19" cy="12" r="1.8" fill={color} />
    </Svg>
  );
}

/** Five dots: the "create" button in the tab bar. */
export function Dots({ size = 22, color = '#FFFFFF' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {[[12, 5.5], [18.2, 10], [15.8, 17.3], [8.2, 17.3], [5.8, 10]].map(([x, y], i) => <Circle key={i} cx={x} cy={y} r="2.4" fill={color} />)}
    </Svg>
  );
}

import { Character, SPORT_CHAR } from './look';

const S: Record<SportId, string> = {
  padel: 'M24 5c8 0 13 6 13 13 0 8-6 13-13 14-7-1-13-6-13-14 0-7 5-13 13-13zM21 32h6l-1 11h-4z',
  football: 'M41 24a17 17 0 1 1-34 0 17 17 0 0 1 34 0zM24 17l6.5 4.7-2.5 7.6h-8l-2.5-7.6z',
  tennis: 'M41 24a17 17 0 1 1-34 0 17 17 0 0 1 34 0zM11 12c7 6 7 18 0 24M37 12c-7 6-7 18 0 24',
  basketball: 'M41 24a17 17 0 1 1-34 0 17 17 0 0 1 34 0zM7 24h34M24 7v34M12 12c5 5 5 19 0 24M36 12c-5 5-5 19 0 24',
  running: 'M6 32c0-3 2-5 5-5l9 1 6-6c2-2 5-2 7 0l6 6c2 2 3 4 3 6v2H6zM6 36h36',
  gym: 'M14 24h20M8 17.5A1.5 1.5 0 0 1 9.5 16h3a1.5 1.5 0 0 1 1.5 1.5v13a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 8 30.5zM34 17.5a1.5 1.5 0 0 1 1.5-1.5h3a1.5 1.5 0 0 1 1.5 1.5v13a1.5 1.5 0 0 1-1.5 1.5h-3a1.5 1.5 0 0 1-1.5-1.5zM4 20v8M44 20v8',
  cycling: 'M21 31a8 8 0 1 1-16 0 8 8 0 0 1 16 0zM43 31a8 8 0 1 1-16 0 8 8 0 0 1 16 0zM13 31l7-13h10l5 13M20 18l6 13h-13',
  hiking: 'M4 40l13-20 7 9 6-9 14 20zM30 20V8l7 3-7 3',
  volleyball: 'M41 24a17 17 0 1 1-34 0 17 17 0 0 1 34 0zM24 7c-3 8-1 15 6 18M41 26c-8-3-15-1-18 6M10 34c6-5 7-13 3-19',
  pingpong: 'M33 19a12 12 0 1 1-24 0 12 12 0 0 1 24 0zM28 28l9 9a2.5 2.5 0 0 1-3.5 3.5l-9-9M41 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  stretch: 'M28 10a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM24 16v12M10 20l14 4 14-4M12 40c4-6 8-8 12-8s8 2 12 8M8 40h32',
};

/** A sport's mark. Sports with a character show the character; the rest keep a simple line drawing. */
export function SportIcon({ id, size = 22, color = '#141414', thin = false }: { id: SportId; size?: number; color?: string; thin?: boolean }) {
  const ch = SPORT_CHAR[id];
  if (ch) return <Character name={ch} size={Math.round(size * 1.5)} />;
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <Path d={S[id]} stroke={color} strokeWidth={thin ? 1.2 : 2.4} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export { Rect };
