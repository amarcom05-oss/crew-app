import { memo, useEffect, useRef } from 'react';
import { View } from 'react-native';
import type { MotionP } from './Motion';

/** The browser preview of the same animations. */
export const Motion = memo(function Motion({ source, loop, on, speed = 1, style, onReady, onDone }: MotionP) {
  const box = useRef<any>(null), a = useRef<any>(null), cb = useRef({ onReady, onDone }); cb.current = { onReady, onDone };
  useEffect(() => {
    if ((globalThis as any).__still) { const t = setTimeout(() => cb.current.onReady?.(), 0); return () => clearTimeout(t); } // measuring the app's own work, without the player
    const player = require('lottie-web/build/player/lottie_svg.min.js');
    const x = (a.current = player.loadAnimation({ container: box.current, renderer: 'svg', loop, autoplay: on, animationData: JSON.parse(JSON.stringify(source)) }));
    x.setSpeed(speed); x.addEventListener('complete', () => cb.current.onDone?.()); const t = setTimeout(() => cb.current.onReady?.(), 0);
    return () => { clearTimeout(t); x.destroy(); };
  }, [source]);
  useEffect(() => { if (on) a.current?.play(); else a.current?.pause(); }, [on]);
  return <View ref={box} style={style} />;
});
