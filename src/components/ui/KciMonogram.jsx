import React from 'react';

/**
 * Geometric KCI monogram with a coconut-shell slice set inside the letter C.
 * Inherits `currentColor` so it works on forest and studio surfaces.
 */
export default function KciMonogram({ className = 'h-10 w-auto', title = 'KCI monogram' }) {
  return (
    <svg
      viewBox="0 0 164 72"
      role="img"
      aria-label={title}
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* K */}
      <path d="M10 12V60" stroke="currentColor" strokeWidth="8" />
      <path d="M46 12L20 36L48 60" stroke="currentColor" strokeWidth="8" />
      {/* C — open coconut shell arc */}
      <path d="M92 18A24 24 0 1 0 92 54" stroke="currentColor" strokeWidth="8" />
      {/* Coconut-shell slice nested in the C opening */}
      <path
        d="M92 28C98.5 28 104 32.4 104 37.5C104 42.6 98.5 47 92 47C95.5 44.2 96 30.8 92 28Z"
        fill="currentColor"
      />
      <circle cx="92.5" cy="37.5" r="3.4" stroke="currentColor" strokeWidth="2" />
      {/* I */}
      <path d="M132 12V60" stroke="currentColor" strokeWidth="8" />
    </svg>
  );
}
