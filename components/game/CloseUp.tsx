'use client';
/* Close-ups: every object opens as itself — an ID card, a
   postcard, sticky notes, a terminal, test tubes, book spines,
   polaroids, a recipe card, a match ticket. Same data, many skins. */
import React, { useEffect, useRef, useState } from 'react';
import { BADGE, HELP, RECIPE, SKILL_GROUPS, TICKET, UI, tr, type Ego, type Item, type Lang, type Proj } from '@/data/game';
import Bust from './Bust';

type P = { ego: Ego; item: Item; lang: Lang };

function Detail({ p, lang, mono }: { p: Proj; lang: Lang; mono?: boolean }) {
  return (
    <div className={'gm-detail' + (mono ? ' mono' : '')}>
      <div className="gm-dh">
        <h3>{tr(p.t, lang)}</h3>
        <span className="mono">{tr(p.y, lang)}</span>
      </div>
      {p.badge && <span className={'gm-badge b-' + p.badge}>{tr(BADGE[p.badge], lang)}</span>}
      <p>{tr(p.d, lang)}</p>
      {p.m && <dl className="gm-metrics">{p.m.map(([k, v], i) => <div key={i}><dt>{v}</dt><dd>{tr(k, lang)}</dd></div>)}</dl>}
      <ul className="gm-tags">{p.tags.map(t => <li key={t}>{t}</li>)}</ul>
      {p.links && <p className="gm-links">{p.links.map(([k, u], i) => <a key={i} href={u} target={u.startsWith('/') ? undefined : '_blank'} rel="noopener noreferrer">{tr(k, lang)} ↗</a>)}</p>}
    </div>
  );
}

/* list + detail, dressed four ways */
function Picker({ item, lang, kind }: P & { kind: 'files' | 'shelf' | 'rack' | 'crt' }) {
  const list = item.projects || [];
  const [i, setI] = useState(0);
  const slug = (p: Proj) => tr(p.t, 'en').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const hues = ['#c9573f', '#2f5f8a', '#d9a441', '#3f7f5a', '#7a4b8f', '#b5643a', '#2a7f86', '#8e3434', '#5a6b2f'];
  return (
    <div className={'gm-picker k-' + kind}>
      <div className="gm-pick-head mono">{item.intro && tr(item.intro, lang)}</div>
      <div className="gm-pick-list" role="tablist">
        {list.map((p, k) => (
          <button key={k} role="tab" aria-selected={k === i} onClick={() => setI(k)} style={{ ['--h' as string]: hues[k % hues.length], ['--ht' as string]: `${70 + ((k * 37) % 30)}%` }}>
            {kind === 'files' && <><span className="mono">{slug(p)}.md</span><small className="mono">{tr(p.y, lang)}</small></>}
            {kind === 'shelf' && <span className="gm-spine">{tr(p.t, lang)}</span>}
            {kind === 'rack' && <><span className="gm-tube" aria-hidden><i /></span><span className="mono">#{k + 1}</span><small>{tr(p.t, lang)}</small></>}
            {kind === 'crt' && <span className="mono">{k === i ? '▶ ' : '  '}{tr(p.t, lang).toUpperCase()}</span>}
          </button>
        ))}
      </div>
      <div className="gm-pick-body" role="tabpanel">{list[i] && <Detail p={list[i]} lang={lang} mono={kind === 'crt'} />}</div>
    </div>
  );
}

function Board({ item, lang, ego }: P) {
  const tilt = [-2.2, 1.4, -0.8, 2, -1.6, 0.9];
  return (
    <div className={'gm-board b-' + ego.id}>
      {item.intro && <p className="gm-board-intro serif"><em>{tr(item.intro, lang)}</em></p>}
      <div className="gm-notes">
        {(item.projects || []).map((p, k) => (
          <article key={k} className="gm-note" style={{ ['--tilt' as string]: `${tilt[k % tilt.length]}deg`, ['--n' as string]: k }}>
            <i className="gm-pin" aria-hidden />
            <Detail p={p} lang={lang} />
          </article>
        ))}
      </div>
    </div>
  );
}

function Terminal({ item, lang }: P) {
  const list = item.projects;
  const [i, setI] = useState(0);
  return (
    <div className="gm-term mono">
      <p><span className="pr">cipher@hideout:~$</span> {item.intro && tr(item.intro, lang)}</p>
      {list ? (
        <>
          <div className="gm-term-ls">
            {list.map((p, k) => (
              <button key={k} onClick={() => setI(k)} aria-pressed={k === i}>
                <span>{tr(p.y, lang)}</span> {tr(p.t, lang)}
              </button>
            ))}
          </div>
          <p><span className="pr">cipher@hideout:~$</span> cat {tr(list[i].y, lang)}.md</p>
          <Detail p={list[i]} lang={lang} mono />
        </>
      ) : (
        <div className="gm-term-skills">
          {SKILL_GROUPS.map(g => (
            <div key={g.k.en}><span className="k">[{tr(g.k, lang)}]</span> {g.v.map(v => <span key={v} className="v">{v}</span>)}</div>
          ))}
          <p className="c">{lang === 'en' ? '# a UX engineer who thinks about threats designs flows that are safe by default' : '# un UX engineer que piensa en amenazas diseña flujos seguros por defecto'}</p>
        </div>
      )}
      <p><span className="pr">cipher@hideout:~$</span> <span className="caret" /></p>
    </div>
  );
}

function IdCard({ ego, lang }: P) {
  return (
    <div className="gm-id">
      <div className="gm-id-card">
        <div className="gm-id-top"><span className="mono">{tr(UI.idHead, lang)}</span><span className="mono">ALT-{ego.num}</span></div>
        <div className="gm-id-main">
          <div className="gm-id-pic"><Bust id={ego.id} crop="full" /></div>
          <div>
            <h3 className="serif"><em>{ego.name}</em></h3>
            <p className="mono">{tr(ego.role, lang)}</p>
            <dl>
              <div><dt>{tr(UI.born, lang)}</dt><dd>República Dominicana</dd></div>
              <div><dt>{tr(UI.lives, lang)}</dt><dd>Florida, USA</dd></div>
            </dl>
            <div className="gm-stats" aria-label={tr(UI.stats, lang)}>
              {ego.stats.map(([k, v], n) => (
                <div key={n}><span>{tr(k, lang)}</span><i style={{ ['--v' as string]: v / 10 }} /><b className="mono">{v}</b></div>
              ))}
            </div>
          </div>
        </div>
        <div className="gm-id-mrz mono" aria-hidden>{`ALT<<${ego.name.toUpperCase()}<<MARQUEZ<<ELPIDIO<<<<<<${ego.num}`}</div>
      </div>
      <div className="gm-id-back">
        <h4 className="mono label">{tr(UI.lore, lang)}</h4>
        <p>{tr(ego.lore, lang)}</p>
        <h4 className="mono label">{tr(UI.abilities, lang)}</h4>
        <ul className="gm-tags">{ego.skills.map(s => <li key={s}>{s}</li>)}</ul>
        <div className="gm-special"><b className="serif"><em>{tr(ego.special[0], lang)}</em></b><span>{tr(ego.special[1], lang)}</span></div>
      </div>
    </div>
  );
}

export function Postcard({ lang, ego }: { lang: Lang; ego: Ego }) {
  return (
    <div className="gm-post">
      <div className="gm-post-front">
        <span className="serif"><em>{tr(UI.postFrom, lang)}</em></span>
        <i className="sun" /><i className="palm" /><i className="sea" />
      </div>
      <div className="gm-post-back">
        <div className="gm-post-msg">
          <p>{tr(UI.postHi, lang)}</p>
          <p className="sig">{tr(UI.postSign, lang)}</p>
        </div>
        <div className="gm-post-addr">
          <div className="stamp" aria-hidden><div className="gm-stamp-pic"><Bust id={ego.id} /></div><span className="mono">FL · RD</span></div>
          <a href="mailto:elpidiomarquez0417@gmail.com">elpidiomarquez0417@gmail.com</a>
          <a href="https://www.linkedin.com/in/elpidio-guillermo-marquez-166bb3241/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a href="https://github.com/ElpidioG" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href="/classic">{tr(UI.classic, lang)}</a>
        </div>
      </div>
    </div>
  );
}

function Polaroids({ item, lang }: P) {
  return (
    <div className="gm-pola">
      {(item.projects || []).map((p, k) => (
        <figure key={k} style={{ ['--tilt' as string]: `${[-3, 2, -1.5, 2.5, -2][k % 5]}deg`, ['--k' as string]: k }}>
          <div className="ph"><span className="serif"><em>{tr(p.y, lang)}</em></span>{p.badge && <b className={'gm-badge b-' + p.badge}>{tr(BADGE[p.badge], lang)}</b>}</div>
          <figcaption><b>{tr(p.t, lang)}</b><span>{tr(p.d, lang)}</span></figcaption>
        </figure>
      ))}
    </div>
  );
}

function Recipe({ lang }: P) {
  return (
    <div className="gm-recipe">
      <h3 className="serif"><em>{tr(RECIPE.title, lang)}</em></h3>
      <p className="mono">{tr(RECIPE.serves, lang)}</p>
      <ul>{RECIPE.ingredients.map((x, i) => <li key={i}><input type="checkbox" id={'ing' + i} defaultChecked={i < 2} /><label htmlFor={'ing' + i}>{tr(x, lang)}</label></li>)}</ul>
      <p className="note">{tr(RECIPE.steps, lang)}</p>
    </div>
  );
}

function Ticket({ lang }: P) {
  return (
    <div className="gm-ticket">
      <div className="main">
        <span className="mono">{lang === 'en' ? 'ADMIT ONE · HOME END' : 'ENTRADA · GRADA LOCAL'}</span>
        <h3 className="serif"><em>{tr(TICKET.match, lang)}</em></h3>
        <dl>{TICKET.lines.map((l, i) => <div key={i}><dt className="mono">{tr(l.k, lang)}</dt><dd>{tr(l.v, lang)}</dd></div>)}</dl>
        <p className="note">{tr(TICKET.note, lang)}</p>
      </div>
      <div className="stub"><span className="mono">GATE 04 · ROW E · SEAT 22</span><i className="bar" /></div>
    </div>
  );
}

export default function CloseUp({ ego, item, lang, onClose, onStep }: P & { onClose: () => void; onStep?: (d: 1 | -1) => void }) {
  const closeBtn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (onStep && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !(e.target as HTMLElement).closest('[role=tablist],.gm-term-ls,input')) { e.preventDefault(); onStep(e.key === 'ArrowRight' ? 1 : -1); }
    };
    window.addEventListener('keydown', k);
    return () => { window.removeEventListener('keydown', k); prev?.focus?.(); };
  }, [onClose, onStep]);
  const props = { ego, item, lang };
  const body = (() => {
    switch (item.skin) {
      case 'id': return <IdCard {...props} />;
      case 'postcard': return <Postcard lang={lang} ego={ego} />;
      case 'board': return <Board {...props} />;
      case 'terminal': return <Terminal {...props} />;
      case 'polaroids': return <Polaroids {...props} />;
      case 'recipe': return <Recipe {...props} />;
      case 'ticket': return <Ticket {...props} />;
      default: return <Picker {...props} kind={item.skin as 'files' | 'shelf' | 'rack' | 'crt'} />;
    }
  })();
  return (
    <div className="gm-cu" role="dialog" aria-modal="true" aria-labelledby="gm-cu-t" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={'gm-cu-box s-' + item.skin}>
        <header className="gm-cu-head">
          <div>
            <span className="mono label">{tr(ego.room, lang)} · {tr(item.label, lang)}</span>
            <h2 id="gm-cu-t" className="serif"><em>{tr(item.sub, lang)}</em></h2>
          </div>
          <div className="gm-cu-nav">
            {onStep && <button className="gm-x" onClick={() => onStep(-1)} aria-label={tr(HELP.prev, lang)}>←</button>}
            {onStep && <button className="gm-x" onClick={() => onStep(1)} aria-label={tr(HELP.next, lang)}>→</button>}
            <button ref={closeBtn} className="gm-x" onClick={onClose}>{tr(UI.close, lang)} <span aria-hidden>✕</span></button>
          </div>
        </header>
        <div className="gm-cu-body" key={item.id}>{body}</div>
      </div>
    </div>
  );
}
