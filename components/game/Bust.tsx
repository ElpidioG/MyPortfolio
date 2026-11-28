'use client';
/* A pixel character, full body or head-and-shoulders, that blinks. */
import React, { useEffect, useRef } from 'react';
import type { EgoId } from '@/data/game';
import { sprite, SK } from '@/lib/game/draw';
import { useStill } from '@/lib/game/motion';

export default function Bust({ id, crop = 'bust', className = '' }: { id: EgoId; crop?: 'bust' | 'full'; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const h = crop === 'bust' ? 15 : 26;
  const still = useStill();
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const g = c.getContext('2d')!, s = sprite(id, false);
    const draw = (blink: boolean) => {
      g.clearRect(0, 0, 20, h); g.drawImage(s, 0, 0, 20, h, 0, 0, 20, h);
      if (blink && id !== 'cipher') { g.fillStyle = SK; g.fillRect(8, 7, 1, 1); g.fillRect(11, 7, 1, 1); }
    };
    draw(false);
    if (still) return;
    let t: ReturnType<typeof setTimeout>;
    const loop = () => { t = setTimeout(() => { draw(true); setTimeout(() => draw(false), 140); loop(); }, 2200 + Math.random() * 2600); };
    loop();
    return () => clearTimeout(t);
  }, [id, h, still]);
  return <canvas ref={ref} width={20} height={h} className={'gm-bust ' + className} aria-hidden />;
}
