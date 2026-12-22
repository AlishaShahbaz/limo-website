'use client';

import { useState } from 'react';

/* A working guests/bags counter. The original markup had +/- buttons wired to
   a script the rebuild removed, so the number never changed. */
export default function Stepper({ icon, label, initial = 2, min = 1, max = 16 }) {
  const [n, setN] = useState(initial);

  const Btn = ({ delta, children, aria }) => (
    <button
      type="button"
      aria-label={aria}
      onClick={() => setN((v) => Math.min(max, Math.max(min, v + delta)))}
      disabled={delta < 0 ? n <= min : n >= max}
      className="w-5 h-5 rounded bg-obsidian text-ivory-muted hover:text-ivory disabled:opacity-30 disabled:hover:text-ivory-muted transition-colors leading-none"
    >
      {children}
    </button>
  );

  return (
    <div className="flex items-center gap-2 bg-obsidian-card border border-obsidian-border rounded-lg px-3 py-2">
      <span className="material-symbols-outlined text-base text-champagne" aria-hidden="true">
        {icon}
      </span>
      <Btn delta={-1} aria={`One fewer ${label}`}>&minus;</Btn>
      <span className="text-sm tabular-nums text-ivory w-5 text-center">{n}</span>
      <Btn delta={1} aria={`One more ${label}`}>+</Btn>
    </div>
  );
}
