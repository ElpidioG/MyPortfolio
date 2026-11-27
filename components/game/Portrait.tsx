'use client';
/* Elpidio's memoji video, pixelated live to 64×72 and dressed
   in the gear of the selected alter ego. */
import React, { useEffect, useRef } from 'react';
import type { EgoId } from '@/data/game';
import { accessory, OUT } from '@/lib/game/draw';

const W = 64, H = 72;

export default function Portrait({ ego, className = '', label }: { ego: EgoId | null; className?: string; label: string }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const egoRef = useRef(ego);
  egoRef.current = ego;

  useEffect(() => {
    const c = cv.current, v = vid.current;
    if (!c || !v) return;
    const g = c.getContext('2d', { willReadFrequently: true })!;
    const still = new Image();
    still.src = '/memoji2.png';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0, last = 0;

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      if (t - last < 66) return; // ~15 fps is plenty for pixels
      last = t;
      g.clearRect(0, 0, W, H);
      if (v.readyState >= 2) g.drawImage(v, 140, 35, 360, 360, 0, 8, 64, 64);
      else if (still.complete && still.naturalWidth) g.drawImage(still, 0, 0, 320, 320, 3, 10, 57, 57);
      else return;
      const img = g.getImageData(0, 0, W, H), d = img.data;
      const solid = new Uint8Array(W * H);
      for (let i = 0; i < W * H; i++) {
        const p = i * 4, m = Math.max(d[p], d[p + 1], d[p + 2]);
        if (m < 22) { d[p + 3] = 0; continue; }
        solid[i] = 1;
        for (let k = 0; k < 3; k++) d[p + k] = Math.min(255, Math.round(d[p + k] / 22) * 22);
        d[p + 3] = 255;
      }
      const o = [0x12, 0x08, 0x10];
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const i = y * W + x;
        if (solid[i]) continue;
        if ((x > 0 && solid[i - 1]) || (x < W - 1 && solid[i + 1]) || (y > 0 && solid[i - W]) || (y < H - 1 && solid[i + W])) {
          const p = i * 4; d[p] = o[0]; d[p + 1] = o[1]; d[p + 2] = o[2]; d[p + 3] = 255;
        }
      }
      g.putImageData(img, 0, 0);
      if (egoRef.current) accessory(g, egoRef.current);
      if (reduced && v.readyState >= 2) { v.pause(); }
    };
    raf = requestAnimationFrame(frame);
    v.play().catch(() => {});
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className={`gm-portrait ${className}`}>
      <video ref={vid} src="/memoji-smile.mp4" muted loop playsInline autoPlay preload="auto" aria-hidden className="gm-vid" />
      <canvas ref={cv} width={W} height={H} role="img" aria-label={label} style={{ ['--out' as string]: OUT }} />
    </div>
  );
}
