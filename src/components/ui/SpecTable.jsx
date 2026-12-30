import React from 'react';

export default function SpecTable({ specs, className = '' }) {
  return (
    <dl className={`divide-y divide-white/10 border-y border-white/10 font-mono text-xs sm:text-sm ${className}`}>
      {specs.map((spec) => (
        <div key={spec.label} className="flex items-baseline justify-between gap-4 py-2.5">
          <dt className="text-sage">{spec.label}</dt>
          <dd className="text-right font-medium tabular-nums text-white">{spec.value}</dd>
        </div>
      ))}
    </dl>
  );
}
