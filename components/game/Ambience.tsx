'use client';
/* The living backdrop for the menus (title, select, recruiter, case studies):
   pixel dust that drifts and twinkles, shies away from the cursor and leaves a
   short sparkle trail, bursts on click, an occasional shooting star, a slow
   aurora wash and a drifting pixel skyline. Everything is off with reduced motion. */
import React, { useEffect, useRef } from 'react';

type Mote = { x: number; y: number; vx: number; vy: number; s: number; c: string; a: number; ph: number; life?: number; max?: number; g?: number };
const COLORS = ['#ffffff', '#c9b6ff', '#ffe45c', '#7dff8a', '#ff9ad5'];

export default function Ambience({ level, sky }: { level: number; sky: boolean }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const lvl = useRef(level);
  lvl.current = level;

  useEffect(() => {
    const c = cv.current;
    if (!c || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const x = c.getContext('2d')!;
    const fine = window.matchMedia('(pointer: fine)').matches;
    let W = 0, H = 0, raf = 0, last = performance.now(), nextStar = last + 4000 + Math.random() * 6000;
    const motes: Mote[] = [], sparks: Mote[] = [];
    const star = { on: false, x: 0, y: 0, vx: 0, vy: 0, t: 0 };
    const mouse = { x: -999, y: -999, t: 0 };

    const spawn = (anywhere: boolean): Mote => ({
      x: Math.random() * W, y: anywhere ? Math.random() * H : H + 8,
      vx: (Math.random() - 0.5) * 0.08, vy: -(0.06 + Math.random() * 0.22),
      s: Math.random() < 0.7 ? 2 : Math.random() < 0.8 ? 3 : 4,
      c: COLORS[Math.random() < 0.5 ? 0 : 1 + Math.floor(Math.random() * 4)],
      a: 0.18 + Math.random() * 0.5, ph: Math.random() * Math.PI * 2,
    });
    const resize = () => {
      W = c.width = window.innerWidth; H = c.height = window.innerHeight;
      const want = Math.round(Math.min(120, Math.max(30, (W * H) / 16000)));
      while (motes.length < want) motes.push(spawn(true));
      motes.length = want;
    };
    const burst = (px: number, py: number, n: number, speed: number) => {
      for (let i = 0; i < n; i++) {
        const ang = (Math.PI * 2 * i) / n + Math.random() * 0.4, v = speed * (0.5 + Math.random());
        sparks.push({ x: px, y: py, vx: Math.cos(ang) * v, vy: Math.sin(ang) * v - 0.6, s: Math.random() < 0.5 ? 2 : 3,
          c: COLORS[1 + Math.floor(Math.random() * 4)], a: 1, ph: 0, life: 0, max: 500 + Math.random() * 400, g: 0.05 });
      }
    };
    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX; mouse.y = e.clientY;
      const now = performance.now();
      if (fine && now - mouse.t > 40 && lvl.current > 0) {
        mouse.t = now;
        sparks.push({ x: e.clientX + (Math.random() - 0.5) * 6, y: e.clientY + (Math.random() - 0.5) * 6, vx: (Math.random() - 0.5) * 0.4,
          vy: 0.2 + Math.random() * 0.3, s: 2, c: Math.random() < 0.5 ? '#ffe45c' : '#c9b6ff', a: 0.9, ph: 0, life: 0, max: 420, g: 0 });
      }
    };
    const onDown = (e: PointerEvent) => { if (lvl.current > 0) burst(e.clientX, e.clientY, 14, 2.2); };
    const onLeave = () => { mouse.x = mouse.y = -999; };

    const frame = (now: number) => {
      const dt = Math.min(50, now - last) / 16.67; last = now;
      x.clearRect(0, 0, W, H);
      const L = lvl.current;
      if (L > 0) {
        const count = Math.round(motes.length * L);
        for (let i = 0; i < count; i++) {
          const m = motes[i];
          const dx = m.x - mouse.x, dy = m.y - mouse.y, d2 = dx * dx + dy * dy;
          let glow = 0;
          if (d2 < 120 * 120) { const d = Math.sqrt(d2) || 1, f = (1 - d / 120) * 0.9; m.x += (dx / d) * f * dt; m.y += (dy / d) * f * dt; glow = 1 - d / 120; }
          m.x += (m.vx + Math.sin(now / 2400 + m.ph) * 0.06) * dt; m.y += m.vy * dt;
          if (m.y < -8 || m.x < -8 || m.x > W + 8) Object.assign(m, spawn(false));
          const tw = 0.55 + 0.45 * Math.sin(now / 700 + m.ph * 3);
          x.globalAlpha = Math.min(1, m.a * tw + glow * 0.6);
          x.fillStyle = m.c;
          x.fillRect(Math.round(m.x), Math.round(m.y), m.s, m.s);
        }
        if (L >= 1 && now > nextStar && !star.on) {
          star.on = true; star.t = 0; star.x = Math.random() * W * 0.7; star.y = Math.random() * H * 0.35;
          star.vx = 7 + Math.random() * 3; star.vy = 2.4 + Math.random();
          nextStar = now + 9000 + Math.random() * 9000;
        }
        if (star.on) {
          star.t += dt; star.x += star.vx * dt; star.y += star.vy * dt;
          for (let k = 0; k < 12; k++) {
            x.globalAlpha = (1 - k / 12) * Math.max(0, 1 - star.t / 70);
            x.fillStyle = k < 2 ? '#ffffff' : '#ffe45c';
            x.fillRect(Math.round(star.x - star.vx * k * 0.9), Math.round(star.y - star.vy * k * 0.9), 3, 3);
          }
          if (star.x > W + 40 || star.y > H || star.t > 70) star.on = false;
        }
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life! += dt * 16.67;
        if (s.life! > s.max!) { sparks.splice(i, 1); continue; }
        s.vy += s.g! * dt; s.x += s.vx * dt; s.y += s.vy * dt;
        x.globalAlpha = s.a * (1 - s.life! / s.max!);
        x.fillStyle = s.c;
        x.fillRect(Math.round(s.x), Math.round(s.y), s.s, s.s);
      }
      x.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };
    const vis = () => { cancelAnimationFrame(raf); if (!document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', vis);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', vis);
    };
  }, []);

  return (
    <div className="gm-amb" aria-hidden>
      <div className="gm-aurora" />
      {sky && <div className="gm-sky"><i className="far" /><i className="near" /></div>}
      <canvas ref={cv} className="gm-dust" />
    </div>
  );
}

/* Pixel dissolve between screens: squares cover the old screen, then clear
   in a new random order to reveal the next one. */
export function PixelWipe({ covered }: { covered: boolean }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const was = useRef(false);
  useEffect(() => {
    const c = cv.current;
    if (!c) return;
    if (!covered && !was.current) return;
    was.current = covered;
    const x = c.getContext('2d')!;
    const W = (c.width = window.innerWidth), H = (c.height = window.innerHeight), S = 28;
    const cols = Math.ceil(W / S), rows = Math.ceil(H / S), n = cols * rows;
    const order = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [order[i], order[j]] = [order[j], order[i]]; }
    const dur = covered ? 190 : 260, t0 = performance.now();
    let raf = 0;
    const draw = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      x.clearRect(0, 0, W, H);
      const from = covered ? 0 : Math.floor(p * n), to = covered ? Math.floor(p * n) : n;
      for (let k = from; k < to; k++) {
        const i = order[k], cx = (i % cols) * S, cy = ((i / cols) | 0) * S;
        x.fillStyle = (i + ((i / cols) | 0)) % 2 ? '#0d0624' : '#1a0c3e';
        x.fillRect(cx, cy, S, S);
      }
      if (p < 1) raf = requestAnimationFrame(draw);
      else if (!covered) x.clearRect(0, 0, W, H);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [covered]);
  return <canvas ref={cv} className="gm-wipe" aria-hidden />;
}
