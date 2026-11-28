'use client';
/* Mouse trail: the pointer paints a glowing pixel ribbon wherever it passes,
   and the ribbon slowly fades away. The color drifts through the palette as
   you move. Mouse/trackpad only; off when motion is reduced. */
import React, { useEffect, useRef } from 'react';
import { useStill } from '@/lib/game/motion';

const PALETTE = ['#ffe45c', '#ff9ad5', '#c9b6ff', '#7fd3ff', '#7dff8a'];

export default function CursorTrail() {
  const cv = useRef<HTMLCanvasElement>(null);
  const still = useStill();
  useEffect(() => {
    const c = cv.current;
    if (!c || still || !window.matchMedia('(pointer: fine)').matches) return;
    const x = c.getContext('2d')!;
    let W = 0, H = 0, raf = 0, last = performance.now(), dist = 0;
    let prev: { x: number; y: number } | null = null;
    const pending: { x: number; y: number }[] = [];
    const size = () => { W = c.width = window.innerWidth; H = c.height = window.innerHeight; };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      // coalesced events give the full path even when the mouse moves fast
      const evs = (e.getCoalescedEvents?.() || []) as PointerEvent[];
      (evs.length ? evs : [e]).forEach(ev => pending.push({ x: ev.clientX, y: ev.clientY }));
    };
    const leave = () => { prev = null; };
    const color = (d: number) => PALETTE[Math.floor(d / 90) % PALETTE.length];
    const stamp = (px: number, py: number, s: number, col: string) => {
      x.globalAlpha = 0.9; x.fillStyle = col;
      x.fillRect(Math.round(px - s / 2), Math.round(py - s / 2), s, s);
      // soft glow around the core
      x.globalAlpha = 0.18;
      x.fillRect(Math.round(px - s), Math.round(py - s), s * 2, s * 2);
    };
    const frame = (now: number) => {
      const dt = Math.min(64, now - last); last = now;
      // fade everything already painted (frame-rate independent, ~1.5 s to vanish)
      x.globalCompositeOperation = 'destination-out';
      x.globalAlpha = 1 - Math.pow(0.955, dt / 16.67);
      x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
      x.globalCompositeOperation = 'source-over';
      // paint the new path, filling the gaps between samples
      while (pending.length) {
        const p = pending.shift()!;
        if (prev) {
          const dx = p.x - prev.x, dy = p.y - prev.y, len = Math.hypot(dx, dy), steps = Math.max(1, Math.ceil(len / 3));
          for (let i = 1; i <= steps; i++) {
            dist += len / steps;
            const s = 4 + Math.round(2 * Math.sin(dist / 18) ** 2);
            stamp(prev.x + (dx * i) / steps, prev.y + (dy * i) / steps, s, color(dist));
          }
          if (len > 6 && Math.random() < 0.35) { // a few loose sparkles off the ribbon
            x.globalAlpha = 0.8; x.fillStyle = '#ffffff';
            x.fillRect(Math.round(p.x + (Math.random() - 0.5) * 18), Math.round(p.y + (Math.random() - 0.5) * 18), 2, 2);
          }
        }
        prev = p;
      }
      x.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };
    size();
    window.addEventListener('resize', size);
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      x.clearRect(0, 0, W, H);
    };
  }, [still]);
  return <canvas ref={cv} className="gm-curtrail" aria-hidden />;
}
