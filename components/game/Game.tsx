'use client';
/* Portfolio shell — screens, language, sound, routing, focus.
   Shareable links:
     (no hash)                         title screen: player name + recruiter mode
     #select                           character select
     #helix #pixel #cipher #elpidio   a character's room
     #recruiter                        one-page recruiter mode
     #case-<id>                        a case study (e.g. #case-unapec)  */
import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import AudioEngine from '@/lib/audio';
import { playTheme, unlockAudio, type ThemeId } from '@/lib/game/music';
import { EGOS, HELP, QUICK, UI, tr, type Item, type Lang, type Proj } from '@/data/game';
import { caseById, CASE_UI } from '@/data/cases';
import Select from './Select';
import Room from './Room';
import CloseUp from './CloseUp';
import QuickView from './QuickView';
import CaseStudy from './CaseStudy';
import { NavCtx } from './nav';
import Start, { cleanName } from './Start';
import { CONTACT } from '@/data/profile';
import Ambience, { PixelWipe } from './Ambience';
import CursorTrail from './CursorTrail';
import { useMagnet } from '@/lib/game/alive';
import { initMotion, isStill, setStill, useStill } from '@/lib/game/motion';

type Screen = 'start' | 'select' | 'room' | 'quick' | 'case';
const SKIP = { en: 'Skip to content', es: 'Saltar al contenido' };

export default function Game() {
  const [lang, setLang] = useState<Lang>('en');
  const [sound, setSound] = useState(true);
  const still = useStill();
  // the top bar can wrap to two lines; screens size themselves from its real height
  const bar = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = bar.current;
    if (!el || !('ResizeObserver' in window)) return;
    const ro = new ResizeObserver(() => document.documentElement.style.setProperty('--bar-h', `${el.offsetHeight + 16}px`));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const [cur, setCur] = useState(0);
  const [screen, setScreen] = useState<Screen>('start');
  const [player, setPlayer] = useState('');
  const [caseId, setCaseId] = useState('');
  const [open, setOpen] = useState<Item | null>(null);
  const [fade, setFade] = useState(false);
  const back = useRef(''); // where "Back" goes from a case study
  const main = useRef<HTMLElement>(null);
  /* Fit-to-window: on desktop the game screens (title, select, rooms) must never
     scroll. Whatever the monitor, browser zoom, OS scaling, fonts or toolbars,
     if the screen is taller than the window it is scaled down (CSS zoom) until it fits. */
  const screenRef = useRef<Screen>('start');
  const fit = useCallback(() => {
    const el = main.current?.firstElementChild as HTMLElement | null;
    if (!el) return;
    el.style.removeProperty('zoom');
    if (window.innerWidth <= 760 || !['start', 'select', 'room'].includes(screenRef.current)) return;
    const doc = document.documentElement;
    for (let pass = 0; pass < 3; pass++) {
      const over = doc.scrollHeight - window.innerHeight;
      if (over <= 0) return;
      const cur = parseFloat(el.style.getPropertyValue('zoom') || '1');
      const h = el.getBoundingClientRect().height;
      const z = Math.max(0.55, cur * ((h - over - 2) / h));
      el.style.setProperty('zoom', z.toFixed(4));
    }
  }, []);
  useLayoutEffect(() => { screenRef.current = screen; fit(); });
  useEffect(() => {
    let raf = 0;
    const later = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(fit); };
    window.addEventListener('resize', later);
    document.fonts?.ready.then(later);
    const t = setTimeout(later, 600);
    return () => { window.removeEventListener('resize', later); cancelAnimationFrame(raf); clearTimeout(t); };
  }, [fit]);
  const first = useRef(true);
  const ego = EGOS[cur];

  useEffect(() => {
    AudioEngine.setMuted(true);
    initMotion();
    try { const l = localStorage.getItem('em-lang'); if (l === 'es' || l === 'en') setLang(l); setPlayer(cleanName(localStorage.getItem('em-player') || '')); if (localStorage.getItem('em-sound') === 'off') setSound(false); } catch {}
    const route = () => {
      const h = location.hash.slice(1), i = EGOS.findIndex(e => e.id === h);
      setOpen(null);
      if (h === 'recruiter') setScreen('quick');
      else if (h.startsWith('case-') && caseById(h.slice(5))) { setCaseId(h.slice(5)); setScreen('case'); }
      else if (i >= 0) { setCur(i); setScreen('room'); }
      else if (h === 'select') setScreen('select');
      else setScreen('start');
      window.scrollTo(0, 0);
    };
    route();
    window.addEventListener('hashchange', route);
    return () => window.removeEventListener('hashchange', route);
  }, []);

  // move focus to the new screen so keyboard and screen-reader users land in the right place
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (screen === 'select' || screen === 'room' || screen === 'start') main.current?.focus({ preventScroll: true });
  }, [screen, cur]);

  useEffect(() => { document.documentElement.lang = lang; try { localStorage.setItem('em-lang', lang); } catch {} }, [lang]);
  useEffect(() => { AudioEngine.setMuted(!sound); playTheme(!sound ? null : screen === 'start' ? 'home' : screen === 'room' || screen === 'select' ? (ego.id as ThemeId) : null); }, [sound, screen, ego.id]);
  useEffect(() => () => playTheme(null), []);
  // Browsers only allow audio after a user gesture: resume on the first click, tap or key.
  useEffect(() => {
    const go = () => { unlockAudio(); window.removeEventListener('pointerdown', go); window.removeEventListener('keydown', go); };
    window.addEventListener('pointerdown', go); window.addEventListener('keydown', go);
    return () => { window.removeEventListener('pointerdown', go); window.removeEventListener('keydown', go); };
  }, []);

  const sfx = useCallback((k: 'hover' | 'click') => { if (k === 'hover') AudioEngine.hover(); else AudioEngine.click(); }, []);
  const go = useCallback((hash: string) => {
    const reduced = isStill();
    setFade(!reduced);
    setTimeout(() => {
      if (!hash) { history.pushState(null, '', location.pathname + location.search); setScreen('start'); setOpen(null); window.scrollTo(0, 0); }
      else location.hash = hash;
      setFade(false);
    }, reduced ? 0 : 200);
  }, []);
  const openCase = useCallback((id: string) => {
    const h = location.hash.slice(1);
    if (!h.startsWith('case-')) back.current = h;
    setOpen(null);
    go('case-' + id);
  }, [go]);
  useMagnet();
  const nav = useMemo(() => ({ openCase, player }), [openCase, player]);
  const startGame = useCallback((n: string) => {
    setPlayer(n);
    try { if (n) localStorage.setItem('em-player', n); else localStorage.removeItem('em-player'); } catch {}
    go('select');
  }, [go]);
  const close = useCallback(() => { AudioEngine.close(); setOpen(null); }, []);
  const step = useCallback((d: 1 | -1) => {
    setOpen(o => {
      if (!o) return o;
      const items = EGOS[cur].items, i = items.findIndex(x => x.id === o.id);
      if (i < 0) return o;
      AudioEngine.tick();
      return items[(i + d + items.length) % items.length];
    });
  }, [cur]);

  const everything = (): Item => {
    // the same project can appear under two objects (sometimes as two entries): list it once, by title
    const key = (p: Proj) => tr(p.t, 'en').toLowerCase().replace(/[^a-z0-9]/g, '');
    const seen = new Set<string>(), all: Proj[] = [];
    ego.items.forEach(it => it.projects?.forEach(p => { const k = key(p); if (!seen.has(k)) { seen.add(k); all.push(p); } }));
    return { id: 'log', label: { en: 'Everything', es: 'Todo' }, sub: UI.log, cap: UI.log, skin: 'board', x: 0, y: 0, w: 0, h: 0, projects: all };
  };
  const contact = (): Item => ({ id: 'contact', label: { en: 'Contact', es: 'Contacto' }, sub: UI.contact, cap: UI.contact, skin: 'postcard', x: 0, y: 0, w: 0, h: 0 });
  const inRoom = open ? ego.items.some(x => x.id === open.id) : false;
  const tint = screen === 'room' ? ego.id : screen === 'case' ? caseById(caseId)?.ego || 'case' : screen;

  return (
    <NavCtx.Provider value={nav}>
      <div className={'gm' + (fade ? ' fading' : '')} data-room={tint} style={{ ['--ego' as string]: ego.color }}>
        {(screen === 'start' || screen === 'case' || screen === 'select') && (
          <Ambience level={screen === 'start' ? 1 : screen === 'select' ? 0.3 : 0.45} sky={screen === 'start'} />
        )}
        <PixelWipe covered={fade} />
        <CursorTrail off={screen === 'quick'} />
        <a className="gm-skip" href="#main" onClick={e => { e.preventDefault(); main.current?.focus(); }}>{tr(SKIP, lang)}</a>
        <header className="gm-bar" ref={bar}>
          {screen === 'start' || screen === 'select' ? (
            <a className="gm-mark" href="#" onClick={e => { e.preventDefault(); go(''); }}>Elpidio Márquez</a>
          ) : (
            <button className="gm-back" onClick={() => (screen === 'case' ? go(back.current || 'select') : go(screen === 'room' ? 'select' : ''))}>
              <span aria-hidden>←</span> {screen === 'quick' ? tr(QUICK.play, lang) : screen === 'case' ? tr(CASE_UI.back, lang) : tr(UI.back, lang)}
            </button>
          )}
          {screen === 'room' && (
            <nav className="gm-rooms" aria-label={tr(HELP.rooms, lang)}>
              <h1 className="sr-only">{tr(ego.room, lang)}</h1>
              {EGOS.map(g => (
                <button key={g.id} aria-current={g.id === ego.id ? 'page' : undefined} onClick={() => g.id !== ego.id && go(g.id)} style={{ ['--c' as string]: g.color }}>
                  <i aria-hidden /> {g.name}
                </button>
              ))}
            </nav>
          )}
          <nav className="gm-hire" aria-label={tr(UI.hire, lang)}>
            <a href={CONTACT.resume} target="_blank" rel="noopener" className="hot">{tr(UI.resume, lang)} ↓</a>
            <a href={CONTACT.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={`mailto:${CONTACT.email}`}>Email</a>
          </nav>
          <div className="gm-tools">
            {screen === 'room' && <button onClick={() => setOpen(everything())}>{tr(UI.log, lang)}</button>}
            {screen !== 'quick' && screen !== 'start' && <button className="gm-rec" onClick={() => go('recruiter')}>{tr(QUICK.mode, lang)}</button>}
            <div className="gm-lang" role="group" aria-label="Language / Idioma">
              <button aria-pressed={lang === 'en'} onClick={() => setLang('en')} lang="en">EN</button>
              <button aria-pressed={lang === 'es'} onClick={() => setLang('es')} lang="es">ES</button>
            </div>
            <button className="gm-icon gm-motion" aria-pressed={still} onClick={() => setStill(!still)} title={tr(UI.motion, lang)} aria-label={tr(UI.motion, lang)}>
              <svg viewBox="0 0 12 12" aria-hidden shape-rendering="crispEdges"><path d="M1 3h4v1H1zM6 3h5v1H6zM2 6h8v1H2zM1 9h3v1H1zM5 9h6v1H5z" fill="currentColor" />{still && <path d="M0 11L11 0h1v1L1 12H0z" fill="currentColor" />}</svg>
            </button>
            {(screen === 'room' || screen === 'select' || screen === 'start') && (
              <button className="gm-icon" aria-pressed={sound} onClick={() => setSound(s => { try { localStorage.setItem('em-sound', s ? 'off' : 'on'); } catch {} return !s; })} title={`${tr(UI.sound, lang)}: ${tr(sound ? UI.on : UI.off, lang)}`} aria-label={tr(UI.sound, lang)}>
                <svg viewBox="0 0 12 12" aria-hidden shape-rendering="crispEdges"><path d="M1 4h2v4H1zM3 3h1v6H3zM4 2h1v8H4zM5 1h1v10H5z" fill="currentColor" />{sound ? <path d="M8 3h1v1H8zM9 4h1v4H9zM8 8h1v1H8zM10 2h1v1h-1zM11 3h1v6h-1zM10 9h1v1h-1z" fill="currentColor" /> : <path d="M7 4h1v1H7zM8 5h1v1H8zM9 6h1v1H9zM10 7h1v1h-1zM10 4h1v1h-1zM9 5h1v1H9zM8 6h1v1H8zM7 7h1v1H7z" fill="currentColor" />}</svg>
              </button>
            )}
          </div>
        </header>

        <main className="gm-main" id="main" ref={main} tabIndex={-1}>
          {screen === 'start' && <Start lang={lang} saved={player} onPlay={startGame} onPick={(i, n) => { setCur(i); startGame(n); }} onQuick={() => go('recruiter')} sfx={sfx} />}
          {screen === 'select' && <Select lang={lang} cur={cur} setCur={setCur} onEnter={i => go(EGOS[i].id)} onQuick={() => go('recruiter')} sfx={sfx} />}
          {screen === 'room' && <Room key={ego.id} ego={ego} lang={lang} isOpen={!!open} onOpen={it => { AudioEngine.open(); setOpen(it); }} sfx={sfx} />}
          {screen === 'quick' && <QuickView lang={lang} onCase={openCase} />}
          {screen === 'case' && <CaseStudy key={caseId} id={caseId} lang={lang} onBack={() => go(back.current || 'select')} onCase={openCase} />}
        </main>

        <footer className="gm-foot" hidden={screen === 'room' || screen === 'select'}>
          <span>{tr(UI.footer, lang)}</span>
        </footer>

        {open && <CloseUp ego={ego} item={open} lang={lang} onClose={close} onStep={inRoom ? step : undefined} />}
      </div>
    </NavCtx.Provider>
  );
}
