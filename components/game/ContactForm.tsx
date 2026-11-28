'use client';
/* The contact form from the previous site, restyled for the game.
   Sends through Web3Forms when NEXT_PUBLIC_WEB3FORMS_KEY is set;
   otherwise it opens the visitor's mail app with the message filled in. */
import React, { useEffect, useRef, useState } from 'react';
import { tr, type Lang } from '@/data/game';
import { CONTACT, FORM } from '@/data/profile';

const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

export default function ContactForm({ lang }: { lang: Lang }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const first = useRef<HTMLInputElement>(null);
  useEffect(() => { first.current?.focus(); }, []);

  const mailto = () => {
    const subject = encodeURIComponent(`${tr(FORM.subject, lang)} ${name}`.trim());
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
    return `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!KEY) { window.location.href = mailto(); return; }
    setState('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: KEY, subject: `New inquiry from ${name}`, from_name: name, email, message }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || 'Send failed');
      setState('sent');
    } catch {
      setState('error');
    }
  };

  if (state === 'sent') return <p className="gm-form-done" role="status">{tr(FORM.sent, lang)}</p>;

  return (
    <form className="gm-form" onSubmit={submit}>
      <p className="gm-form-h">{tr(FORM.title, lang)}</p>
      <label htmlFor="gf-name">{tr(FORM.name, lang)}</label>
      <input ref={first} id="gf-name" type="text" required autoComplete="name" value={name} onChange={e => setName(e.target.value)} />
      <label htmlFor="gf-email">Email</label>
      <input id="gf-email" type="email" required autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} />
      <label htmlFor="gf-msg">{tr(FORM.message, lang)}</label>
      <textarea id="gf-msg" required rows={5} placeholder={tr(FORM.placeholder, lang)} value={message} onChange={e => setMessage(e.target.value)} />
      {state === 'error' && (
        <p className="gm-form-err" role="alert">{tr(FORM.error, lang)} <a href={mailto()}>{CONTACT.email}</a></p>
      )}
      <button type="submit" disabled={state === 'sending'}>{state === 'sending' ? tr(FORM.sending, lang) : tr(FORM.send, lang)}</button>
    </form>
  );
}
