'use client';
/* The end screen: "You've reached the end of my current build."
   Three clear actions, plus every way to reach me. */
import React, { useState } from 'react';
import { tr, type Lang } from '@/data/game';
import { CONTACT, END } from '@/data/profile';
import ContactForm from './ContactForm';
import { useNav } from './nav';

export default function Ending({ lang, compact }: { lang: Lang; compact?: boolean }) {
  const { player } = useNav();
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState<'form' | 'contact' | null>(null);
  const toggle = (k: 'form' | 'contact') => setOpen(v => (v === k ? null : k));
  const copy = async () => {
    try { await navigator.clipboard.writeText(CONTACT.email); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard blocked: the address is visible anyway */ }
  };
  return (
    <section className={'gm-end' + (compact ? ' compact' : '')} aria-labelledby="gm-end-t">
      <p className="gm-end-k">{tr(END.kicker, lang)}{player ? ` · ${player}` : ''}</p>
      <h2 id="gm-end-t">{tr(END.title, lang)}</h2>
      <p className="gm-end-q">{tr(END.question, lang)}</p>
      <ol className="gm-end-menu">
        <li><button aria-expanded={open === 'form'} onClick={() => toggle('form')}><b>{tr(END.work, lang)}</b><span>{tr(END.workSub, lang)}</span></button></li>
        <li><a href={CONTACT.resume} target="_blank" rel="noopener"><b>{tr(END.resume, lang)}</b><span>{tr(END.resumeSub, lang)}</span></a></li>
        <li><button aria-expanded={open === 'contact'} onClick={() => toggle('contact')}><b>{tr(END.contact, lang)}</b><span>{tr(END.contactSub, lang)}</span></button></li>
      </ol>
      {open === 'form' && <ContactForm lang={lang} />}
      {open === 'contact' && (
        <div className="gm-end-contact">
          <div className="row"><span className="k">Email</span><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a><button onClick={copy}>{copied ? tr(END.copied, lang) : tr(END.copy, lang)}</button></div>
          <div className="row"><span className="k">LinkedIn</span><a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/elpidio-guillermo-marquez</a></div>
          <div className="row"><span className="k">GitHub</span><a href={CONTACT.github} target="_blank" rel="noopener noreferrer">github.com/ElpidioG</a></div>
          <div className="row"><span className="k">{tr(END.where, lang)}</span><span>{tr(CONTACT.location, lang)}</span></div>
        </div>
      )}
      <p className="gm-end-save" aria-live="polite">{tr(END.save, lang)}</p>
    </section>
  );
}
