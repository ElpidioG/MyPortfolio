'use client';
/* Arcade portfolio — screens, language, sound, routing.
   #pixel #helix #cipher #elpidio open a room directly. */
import React, { useCallback, useEffect, useState } from 'react';
import AudioEngine from '@/lib/audio';
import { playTrack } from '@/lib/game/music';
import { ROOMS } from '@/lib/game/draw';
import { EGOS, UI, tr, type Item, type Lang, type Proj } from '@/data/game';
import StarField from '../StarField';
import Select from './Select';
import Room from './Room';
import CloseUp from './CloseUp';

export default function Game() {
  const [lang, setLang] = useState<Lang>('en');
  const [sound, setSound] = useState(false);
  const [cur, setCur] = useState(0);
  const [screen, setScreen] = useState<'select' | 'room'>('select');
  const [open, setOpen] = useState<Item | null>(null);
  const [fade, setFade] = useState(false);
  const ego = EGOS[cur];

  useEffect(() => {
    AudioEngine.setMuted(true);
    try { const l = localStorage.getItem('em-lang'); if (l === 'es' || l === 'en') setLang(l); } catch {}
    const route = () => {
      const i = EGOS.findIndex(e => e.id === location.hash.slice(1));
      setOpen(null);
      if (i >= 0) { setCur(i); setScreen('room'); } else setScreen('select');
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
  const go = (i: number | null) => {
    setFade(true);
    setTimeout(() => {
      if (i === null) history.pushState(null, '', location.pathname + location.search);
      else location.hash = EGOS[i].id;
      if (i === null) { setScreen('select'); setOpen(null); }
      setFade(false);
    }, 280);
  };
  const close = useCallback(() => { AudioEngine.close(); setOpen(null); }, []);

  const everything = (): Item => {
    const seen = new Set<Proj>(), all: Proj[] = [];
    ego.items.forEach(it => it.projects?.forEach(p => { if (!seen.has(p)) { seen.add(p); all.push(p); } }));
    return { id: 'log', label: { en: 'Everything', es: 'Todo' }, sub: UI.log, cap: UI.log, skin: 'board', x: 0, y: 0, w: 0, h: 0, projects: all };
  };
  const contact = (): Item => ({ id: 'contact', label: { en: 'Postcard', es: 'Postal' }, sub: UI.contact, cap: UI.contact, skin: 'postcard', x: 0, y: 0, w: 0, h: 0 });

  return (
    <div className={'gm' + (fade ? ' fading' : '')} data-room={screen === 'room' ? ego.id : 'select'} style={{ ['--ego' as string]: ego.color }}>
      <StarField className="gm-stars" />
      <header className="gm-bar">
        {screen === 'room' ? (
          <button className="gm-back" onClick={() => go(null)}><span aria-hidden>←</span> {tr(UI.back, lang)}</button>
        ) : (
          <a className="gm-mark serif" href="#"><em>Elpidio Márquez</em></a>
        )}
        {screen === 'room' && (
          <div className="gm-title"><span className="mono label">{ego.num} / 04</span><h1 className="serif"><em>{tr(ego.room, lang)}</em></h1></div>
        )}
        <div className="gm-tools">
          {screen === 'room' && <button onClick={() => setOpen(everything())}>{tr(UI.log, lang)}</button>}
          <button onClick={() => setOpen(contact())}>{tr(UI.contact, lang)}</button>
          <div className="gm-lang" role="group" aria-label="Language">
            <button aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
            <button aria-pressed={lang === 'es'} onClick={() => setLang('es')}>ES</button>
          </div>
          <button aria-pressed={sound} onClick={() => { setSound(s => !s); }}>{tr(UI.sound, lang)}: {tr(sound ? UI.on : UI.off, lang)}</button>
        </div>
      </header>

      <main className="gm-main">
        {screen === 'select'
          ? <Select lang={lang} cur={cur} setCur={setCur} onEnter={i => go(i)} sfx={sfx} />
          : <Room key={ego.id} ego={ego} lang={lang} isOpen={!!open} onOpen={it => { AudioEngine.open(); setOpen(it); }} sfx={sfx} />}
      </main>

      <footer className="gm-foot">
        <span className="serif"><em>{tr(UI.footer, lang)}</em></span>
        <a href="/classic" className="mono">{tr(UI.classic, lang)} →</a>
      </footer>

      {open && <CloseUp ego={ego} item={open} lang={lang} onClose={close} />}
    </div>
  );
}
