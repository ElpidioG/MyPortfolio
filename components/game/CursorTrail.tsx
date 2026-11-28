'use client';
/* Cursor follower: a ring that eases after the pointer and grows over anything
   clickable, plus a short trail of fading pixel squares. Mouse/trackpad only;
   off when motion is reduced. */
import React, { useEffect, useRef } from 'react';
import { useStill } from '@/lib/game/motion';

const HOT = 'a, button, input, textarea, select, label, summary, [role="button"], [role="radio"], .gm-hot, .gm-stage canvas';

export default function CursorTrail() {
  const cv = useRef<HTMLCanvasElement>(null);
  const still = useStill();
  useEffect(() => {
    const c = cv.current;
    if (!c || still || !window.matchMedia('(pointer: fine)').matches) return;
    const x = c.getContext('2d')!;
    let W = 0, H = 0, raf = 0, on = false, hot = false, down = false;
    const p = { x: -100, y: -100 }, ring = { x: -100, y: -100, r: 12 };
    const trail: { x: number; y: number }[] = Array.from({ length: 10 }, () => ({ x: -100, y: -100 }));
    const size = () => { W = c.width = window.innerWidth; H = c.height = window.innerHeight; };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      p.x = e.clientX; p.y = e.clientY;
      if (!on) { on = true; ring.x = p.x; ring.y = p.y; trail.forEach(t => { t.x = p.x; t.y = p.y; }); }
      hot = !!(e.target as Element | null)?.closest?.(HOT);
    };
    const leave = () => { on = false; };
    const press = () => { down = true; }, release = () => { down = false; };
    const frame = () => {
      x.clearRect(0, 0, W, H);
      if (on) {
        // trail: each square chases the one ahead of it
        let ax = p.x, ay = p.y;
        trail.forEach((t, i) => {
          t.x += (ax - t.x) * 0.42; t.y += (ay - t.y) * 0.42; ax = t.x; ay = t.y;
          const k = 1 - i / trail.length, s = Math.max(2, Math.round(5 * k));
          x.globalAlpha = 0.55 * k;
          x.fillStyle = i % 3 === 0 ? '#ffe45c' : '#c9b6ff';
          x.fillRect(Math.round(t.x - s / 2), Math.round(t.y - s / 2), s, s);
        });
        // ring: eases toward the pointer, grows over clickable things
        ring.x += (p.x - ring.x) * 0.2; ring.y += (p.y - ring.y) * 0.2;
        const target = down ? 8 : hot ? 22 : 13;
        ring.r += (target - ring.r) * 0.25;
        const R = Math.round(ring.r), cx = Math.round(ring.x), cy = Math.round(ring.y);
        x.globalAlpha = hot ? 0.9 : 0.6;
        x.strokeStyle = hot ? '#ffe45c' : '#ffffff';
        x.lineWidth = 2;
        x.strokeRect(cx - R, cy - R, R * 2, R * 2);
        if (hot) { x.globalAlpha = 0.14; x.fillStyle = '#ffe45c'; x.fillRect(cx - R, cy - R, R * 2, R * 2); }
        x.globalAlpha = 1;
      }
      raf = requestAnimationFrame(frame);
    };
    size();
    window.addEventListener('resize', size);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', press, { passive: true });
    window.addEventListener('pointerup', release, { passive: true });
    document.addEventListener('pointerleave', leave);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', press);
      window.removeEventListener('pointerup', release);
      document.removeEventListener('pointerleave', leave);
      x.clearRect(0, 0, W, H);
    };
  }, [still]);
  return <canvas ref={cv} className="gm-curtrail" aria-hidden />;
}
