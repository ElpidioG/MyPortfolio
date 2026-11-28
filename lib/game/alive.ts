'use client';
/* Small "alive" behaviours for the menus: magnetic buttons, reveal on scroll,
   numbers that count up, and a scroll-spy for jump menus. All of them do
   nothing when the visitor prefers reduced motion. */
import { useEffect, useRef, useState, type RefObject } from 'react';

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const MAGNETIC = '.gm-ts-go, .gm-hurry, .gm-rec, .qv-btn, .gm-end-menu a, .gm-end-menu button, .gm-start, .gm-case-btn, .cs-links a, .gm-ts-cast button, .qv-card .main';

/* Buttons lean toward the cursor a little while it's over them. */
export function useMagnet() {
  useEffect(() => {
    if (reduced() || !window.matchMedia('(pointer: fine)').matches) return;
    let cur: HTMLElement | null = null;
    const reset = (el: HTMLElement | null) => { if (el) el.style.translate = ''; };
    const move = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.(MAGNETIC) as HTMLElement | null;
      if (el !== cur) { reset(cur); cur = el; }
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2), dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      el.style.translate = `${Math.round(dx * 5)}px ${Math.round(dy * 4)}px`;
    };
    const out = () => { reset(cur); cur = null; };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', out);
    return () => { window.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', out); out(); };
  }, []);
}

/* Elements matching `sel` inside `root` rise in as they scroll into view. */
export function useReveal(root: RefObject<HTMLElement>, sel: string, deps: unknown[] = []) {
  useEffect(() => {
    const r = root.current;
    if (!r || reduced() || !('IntersectionObserver' in window)) return;
    const els = Array.from(r.querySelectorAll<HTMLElement>(sel));
    const io = new IntersectionObserver(entries => {
      for (const en of entries) if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }, { rootMargin: '0px 0px -24px 0px', threshold: 0 });
    // safety net: at the bottom of the page, show anything still waiting
    const atEnd = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        els.forEach(el => el.classList.add('in')); window.removeEventListener('scroll', atEnd);
      }
    };
    window.addEventListener('scroll', atEnd, { passive: true });
    els.forEach((el, i) => {
      if (el.classList.contains('in')) return;
      el.classList.add('rv');
      el.style.setProperty('--rd', `${(i % 4) * 70}ms`);
      io.observe(el);
    });
    return () => { io.disconnect(); window.removeEventListener('scroll', atEnd); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/* "100K", "-30%", "3.90", "+6x": counts the number up once it's on screen. */
export function useCountUp(text: string) {
  const ref = useRef<HTMLElement>(null);
  const [out, setOut] = useState(text);
  useEffect(() => {
    setOut(text);
    const m = text.match(/^([^\d]*)([\d][\d,]*(?:\.\d+)?)(.*)$/);
    const el = ref.current;
    if (!m || !el || reduced() || !('IntersectionObserver' in window)) return;
    const [, pre, num, post] = m;
    const target = parseFloat(num.replace(/,/g, '')), dec = (num.split('.')[1] || '').length;
    let raf = 0;
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now(), dur = 1100;
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / dur), e = 1 - (1 - p) ** 3;
        setOut(pre + (target * e).toFixed(dec) + post);
        if (p < 1) raf = requestAnimationFrame(step);
      };
      setOut(pre + (0).toFixed(dec) + post);
      raf = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [text]);
  return [ref, out] as const;
}

/* Marks the jump-menu link whose section is currently in view. */
export function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(entries => {
      const vis = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (vis[0]) setActive(vis[0].target.id);
    }, { rootMargin: '-30% 0px -60% 0px' });
    ids.forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids.join()]);
  return active;
}
