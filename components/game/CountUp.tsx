'use client';
import React from 'react';
import { useCountUp } from '@/lib/game/alive';

/* Renders a figure like "100K" that counts up when it scrolls into view.
   Screen readers get the final value straight away. */
export default function CountUp({ text }: { text: string }) {
  const [ref, out] = useCountUp(text);
  return <span ref={ref as React.RefObject<HTMLSpanElement>} aria-label={text}><span aria-hidden>{out}</span></span>;
}
