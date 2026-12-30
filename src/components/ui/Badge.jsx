import React from 'react';

const TONES = {
  light: 'border-white/30 text-white',
  accent: 'border-frame-strong/60 text-frame-strong',
  ink: 'border-forest-ink/25 text-forest-ink',
};

export default function Badge({ children, tone = 'light', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-[2px] border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] ${TONES[tone] || TONES.light} ${className}`}
    >
      {children}
    </span>
  );
}
