'use client';
/* Arcade player select. The highlighted player stands under a
   spotlight in front of their own bedroom; the roster sits below
   with a 1P cursor. Click to choose, Press start (or Enter) to play. */
import React, { useEffect, useRef, useState } from 'react';
import { EGOS, HELP, QUICK, UI, tr, type Lang } from '@/data/game';
import { ROOMS, sprite, roomBg, use, r, SK } from '@/lib/game/draw';
import Bust from './Bust';
import { useNav } from './nav';
import { caseById, CASE_UI } from '@/data/cases';
import { START } from '@/data/profile';

const SW = 320, SH = 180;

const SIG = { en: 'Signature work · case studies', es: 'Trabajo destacado · casos de estudio' };
const INSIDE = { en: 'Inside this room', es: 'En este cuarto' };

export default function Select({ lang, cur, setCur, onEnter, onQuick, sfx }: {
  lang: Lang; cur: number; setCur: (i: number) => void; onEnter: (i: number) => void; onQuick: () => void; sfx: (k: 'hover' | 'click') => void;
}) {
  const cv = useRef<HTMLCanvasElement>(null);
  const { openCase, player } = useNav();
  const st = useRef({ cur, swap: 0, start: 0, mx: 0 });
  const [starting, setStarting] = useState(false);
  st.current.cur = cur;

  // the stage
  useEffect(() => {
    const c = cv.current!; const ctx = c.getContext('2d')!; ctx.imageSmoothingEnabled = false;
    const sprites = EGOS.map(e => sprite(e.id, false));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0, last = -1, blinkAt = 0;
    const loop = (now: number) => {
      const s = st.current, t = reduced ? 0 : now, e = EGOS[s.cur];
      if (s.cur !== last) { s.swap = now; last = s.cur; }
      const bg = roomBg(e.id); // may draw into its own cache canvas, so call before use(ctx)
      use(ctx); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, SW, SH);
      // their bedroom, behind them
      ctx.save(); ctx.translate(-80 - s.mx * 10, 0); ctx.drawImage(bg, 0, 0); ROOMS[e.id].anim(t); ctx.restore();
      r(0, 0, SW, SH, 'rgba(8,4,14,.45)');
      // spotlight
      ctx.fillStyle = 'rgba(255,240,210,.10)'; ctx.beginPath(); ctx.moveTo(146, 0); ctx.lineTo(174, 0); ctx.lineTo(222, 172); ctx.lineTo(98, 172); ctx.fill();
      // pedestal
      for (let k = 0; k < 5; k++) r(124 + k * 2, 164 + k, 72 - k * 4, 1, k ? 'rgba(0,0,0,.35)' : 'rgba(255,240,210,.35)');
      r(124, 163, 72, 1, e.color);
      // the player, 5× and bobbing
      const since = s.start ? now - s.start : 0;
      const jump = s.start ? Math.sin(Math.min(1, since / 520) * Math.PI) * 26 : 0;
      const bob = reduced ? 0 : ((t / 420) | 0) % 2 ? 2 : 0;
      const top = 166 - 96 - bob - jump;
      r(130, 164, 60, 3, 'rgba(0,0,0,.4)');
      ctx.drawImage(sprites[s.cur], 120, top, 80, 104);
      if (!reduced && e.id !== 'cipher') {
        if (now > blinkAt + 3200) blinkAt = now + Math.random() * 1500;
        if (now > blinkAt && now < blinkAt + 130) { r(120 + 8 * 4, top + 7 * 4, 4, 4, SK); r(120 + 11 * 4, top + 7 * 4, 4, 4, SK); }
      }
      // channel-switch static
      const sw = now - s.swap;
      if (sw < 160 && !reduced) for (let i = 0; i < 26; i++) r(0, Math.random() * SH, SW, 1 + Math.random() * 2, `rgba(255,255,255,${0.25 * (1 - sw / 160)})`);
      // start flash
      if (s.start && since > 380) r(0, 0, SW, SH, `rgba(255,255,255,${Math.max(0, 0.9 - (since - 380) / 260)})`);
      const vg = ctx.createRadialGradient(160, 100, 60, 160, 100, 210); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.55)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, SW, SH);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);


  const start = (i: number) => {
    if (starting) return;
    setCur(i); setStarting(true); sfx('click');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    st.current.start = performance.now();
    setTimeout(() => onEnter(i), reduced ? 0 : 560);
  };
  const move = (i: number) => { if (i !== cur && !starting) { setCur(i); sfx('hover'); } };

  useEffect(() => {
    const k = (ev: KeyboardEvent) => {
      if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') { ev.preventDefault(); move((cur + 1) % 4); }
      else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') { ev.preventDefault(); move((cur + 3) % 4); }
      else if (ev.key === 'Enter') {
        const el = ev.target as HTMLElement;
        if (el.closest('.gm-roster') || !el.closest('button,a,input')) { ev.preventDefault(); start(cur); }
      }
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  });

  const e = EGOS[cur];
  return (
    <section
      className={'gm-arcade' + (starting ? ' starting' : '')}
      style={{ ['--ego' as string]: e.color }}
      onPointerMove={ev => { st.current.mx = ev.clientX / window.innerWidth - 0.5; }}
    >
      <div className="gm-hud">
        <span className="mono">1P <b>{player || tr(START.guestName, lang)}</b></span>
        <h1>{tr(UI.pick, lang)}</h1>
        <span className="gm-clock"><b className="blink">{tr(HELP.free, lang)}</b></span>
      </div>
      <div className="gm-arc-introrow">
        <p className="gm-arc-intro">{player ? `${tr(START.hi, lang)}, ${player}! ` : ''}{tr(UI.intro, lang)}</p>
        <button className="gm-hurry" onClick={onQuick}><b>{tr(QUICK.hurry, lang)} →</b><span>{tr(QUICK.hurrySub, lang)}</span></button>
      </div>

      <div className="gm-arc-main">
        <div className="gm-left">
        <div className="gm-stage">
          <canvas ref={cv} width={SW} height={SH} role="img" aria-label={`${e.name}, ${tr(e.role, lang)}`} onClick={() => start(cur)} />
          {starting && <span className="gm-ready">{tr(UI.ready, lang)}</span>}
        </div>
        <div className="gm-roster" role="radiogroup" aria-label={tr(UI.pick, lang)}>
          {EGOS.map((g, i) => (
            <button
              key={g.id}
              role="radio"
              aria-checked={i === cur}
              className={i === cur ? 'on' : ''}
              style={{ ['--c' as string]: g.color }}
              onClick={() => move(i)}
              onDoubleClick={() => start(i)}
              onFocus={() => move(i)}
            >
              {i === cur && <span className="gm-cursor mono">1P</span>}
              <Bust id={g.id} />
              <span className="nm">{g.name}</span>
              <span className="mono num">{tr(g.tag, lang)}</span>
            </button>
          ))}
        </div>
        </div>

        <div className="gm-card" aria-live="polite">
          <span className="mono label">{tr(UI.player, lang)} {e.num}</span>
          <h2 key={e.id}>{e.name}</h2>
          <p className="gm-dim">{tr(e.dimension, lang)}</p>
          <p className="gm-quote">“{tr(e.hover, lang)}”</p>
          <button className="gm-start" onClick={() => start(cur)}>
            <span className="blink">▶</span> {tr(UI.start, lang)}
            <small>{lang === 'en' ? `${tr(UI.enter, lang)} ${e.name}${tr(UI.room, lang)}` : `${tr(UI.enter, lang)} ${e.name}`}</small>
          </button>
          <div className="gm-sig">
            <small className="mono">{e.signature.length ? tr(SIG, lang) : tr(INSIDE, lang)}</small>
            {e.signature.length ? (
              <ul>{e.signature.map(id => { const c = caseById(id)!; return <li key={id}><button onClick={() => openCase(id)}>{typeof c.title === 'string' ? c.title : tr(c.title, lang)} <span aria-hidden>→</span><span className="sr-only"> {tr(CASE_UI.caseStudy, lang)}</span></button></li>; })}</ul>
            ) : (
              <p>{e.items.filter(it => it.id !== 'door' && it.id !== 'bed').map(it => tr(it.sub, lang)).join(' · ')}</p>
            )}
          </div>
          <small className="mono gm-fun">{tr(UI.stats, lang)}</small>
          <div className="gm-bars">
            {e.stats.map(([k, v], n) => (
              <div key={n}>
                <span>{tr(k, lang)}</span>
                <i aria-hidden>{Array.from({ length: 10 }, (_, j) => <b key={j} className={j < v ? 'on' : ''} style={{ animationDelay: `${j * 25}ms` }} />)}</i>
                <em className="mono">{v}</em>
              </div>
            ))}
          </div>
          <div className="gm-move"><small className="mono">{tr(UI.move, lang)}</small><b>{tr(e.special[0], lang)}</b><span>{tr(e.special[1], lang)}</span></div>
        </div>
      </div>

      <p className="mono label gm-keys">{tr(HELP.choose, lang)} · {tr(UI.rotate, lang)}</p>
    </section>
  );
}
