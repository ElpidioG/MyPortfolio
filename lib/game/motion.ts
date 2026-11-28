'use client';
/* One switch for motion. Defaults to the device's "reduce motion" setting;
   the top-bar button overrides it and the choice is remembered.
   Sets <html data-motion="reduced|full"> so CSS can follow it too. */
import { useEffect, useState } from 'react';

let still = false;
const subs = new Set<() => void>();

const apply = () => {
  if (typeof document !== 'undefined') document.documentElement.dataset.motion = still ? 'reduced' : 'full';
  subs.forEach(f => f());
};

export function initMotion() {
  try {
    const saved = localStorage.getItem('em-motion');
    still = saved ? saved === 'reduced' : window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch { still = false; }
  apply();
}
export const isStill = () => still;
export function setStill(v: boolean) {
  still = v;
  try { localStorage.setItem('em-motion', v ? 'reduced' : 'full'); } catch { /* private mode */ }
  apply();
}
export function useStill() {
  const [v, setV] = useState(still);
  useEffect(() => { const f = () => setV(still); subs.add(f); f(); return () => { subs.delete(f); }; }, []);
  return v;
}
