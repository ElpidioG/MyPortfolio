'use client';
/* Arcade portfolio — screens, language, sound, routing.
   #pixel #helix #cipher #elpidio open a room directly,
   #recruiter opens the one-page recruiter view. */
import React, { useCallback, useEffect, useState } from 'react';
import AudioEngine from '@/lib/audio';
import { playTrack } from '@/lib/game/music';
import { ROOMS } from '@/lib/game/draw';
import { EGOS, HELP, QUICK, UI, tr, type Item, type Lang, type Proj } from '@/data/game';
import StarField from '../StarField';
import Select from './Select';
import Room from './Room';
import CloseUp from './CloseUp';
import QuickView from './QuickView';

type Screen = 'select' | 'room' | 'quick';

export default function Game() {
  const [lang, setLang] = useState<Lang>('en');
  const [sound, setSound] = useState(false);
  const [cur, setCur] = useState(0);
  const [screen, setScreen] = useState<Screen>('select');
  const [open, setOpen] = useState<Item | null>(null);
  const [fade, setFade] = useState(false);
  const ego = EGOS[cur];

  useEffect(() => {
    AudioEngine.setMuted(true);
    try { const l = localStorage.getItem('em-lang'); if (l === 'es' || l === 'en') setLang(l); } catch {}
    const route = () => {
      const h = location.hash.slice(1), i = EGOS.findIndex(e => e.id === h);
      setOpen(null);
      if (h === 'recruiter') setScreen('quick');
      else if (i >= 0) { setCur(i); setScreen('room'); }
      else setScreen('select');
      window.scrollTo(0, 0);
    };
    route();
    window.addEventListener('hashchange', route);
    return () => window.removeEventListener('hashchange', route);
  }, []);

  useEffect(() => { document.documentElement.lang = lang; try { localStorage.setItem('em-lang', lang); } catch {} }, [lang]);
  useEffect(() => { AudioEngine.setMuted(!sound); playTrack(sound && screen === 'room' ? ROOMS[ego.id].music : null); }, [sound, screen, ego.id]);
  useEffect(() => () => playTrack(null), []);

  const sfx = useCallback((k: 'hover' | 'click') => { if (k === 'hover') AudioEngine.hover(); else AudioEngine.click(); }, []);
  const go = (hash: string) => {
    setFade(true);
    setTimeout(() => {
      if (!hash) { history.pushState(null, '', location.pathname + location.search); setScreen('select'); setOpen(null); window.scrollTo(0, 0); }
      else location.hash = hash;
      setFade(false);
    }, 240);
  };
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
    const seen = new Set<Proj>(), all: Proj[] = [];
    ego.items.forEach(it => it.projects?.forEach(p => { if (!seen.has(p)) { seen.add(p); all.push(p); } }));
    return { id: 'log', label: { en: 'Everything', es: 'Todo' }, sub: UI.log, cap: UI.log, skin: 'board', x: 0, y: 0, w: 0, h: 0, projects: all };
  };
  const contact = (): Item => ({ id: 'contact', label: { en: 'Postcard', es: 'Postal' }, sub: UI.contact, cap: UI.contact, skin: 'postcard', x: 0, y: 0, w: 0, h: 0 });
  const inRoom = open ? ego.items.some(x => x.id === open.id) : false;

  return (
    <div className={'gm' + (fade ? ' fading' : '')} data-room={screen === 'room' ? ego.id : screen} style={{ ['--ego' as string]: screen === 'quick' ? '#7a5cff' : ego.color }}>
      {screen !== 'quick' && <StarField className="gm-stars" />}
      <header className="gm-bar">
        {screen === 'select' ? (
          <a className="gm-mark serif" href="#"><em>Elpidio Márquez</em></a>
        ) : (
          <button className="gm-back" onClick={() => go('')}><span aria-hidden>←</span> {screen === 'quick' ? tr(QUICK.play, lang) : tr(UI.back, lang)}</button>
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
        <div className="gm-tools">
          {screen === 'room' && <button onClick={() => setOpen(everything())}>{tr(UI.log, lang)}</button>}
          {screen !== 'quick' && <button className="gm-rec" onClick={() => go('recruiter')}>{tr(QUICK.mode, lang)}</button>}
          {screen !== 'quick' && <button onClick={() => setOpen(contact())}>{tr(UI.contact, lang)}</button>}
          <div className="gm-lang" role="group" aria-label="Language">
            <button aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
            <button aria-pressed={lang === 'es'} onClick={() => setLang('es')}>ES</button>
          </div>
          {screen !== 'quick' && <button aria-pressed={sound} onClick={() => setSound(s => !s)}>{tr(UI.sound, lang)}: {tr(sound ? UI.on : UI.off, lang)}</button>}
        </div>
      </header>

      <main className="gm-main">
        {screen === 'select' && <Select lang={lang} cur={cur} setCur={setCur} onEnter={i => go(EGOS[i].id)} onQuick={() => go('recruiter')} sfx={sfx} />}
        {screen === 'room' && <Room key={ego.id} ego={ego} lang={lang} isOpen={!!open} onOpen={it => { AudioEngine.open(); setOpen(it); }} sfx={sfx} />}
        {screen === 'quick' && <QuickView lang={lang} />}
      </main>

      <footer className="gm-foot">
        <span className="serif"><em>{tr(UI.footer, lang)}</em></span>
        <a href="/classic" className="mono">{tr(UI.classic, lang)} →</a>
      </footer>

      {open && <CloseUp ego={ego} item={open} lang={lang} onClose={close} onStep={inRoom ? step : undefined} />}
    </div>
  );
}
