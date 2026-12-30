import React from 'react';

export default function SectionHeader({
  id,
  eyebrow,
  title,
  description,
  center = false,
  tone = 'light',
}) {
  const isLightSection = tone === 'dark';

  return (
    <div className={`mb-12 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <span
          className={`mb-3 block font-mono text-[11px] uppercase tracking-[0.28em] ${
            isLightSection ? 'text-forest-ink/70' : 'text-frame-strong'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        id={id}
        className={`font-display text-4xl font-semibold uppercase leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl ${
          isLightSection ? 'text-forest-ink' : 'text-white'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            isLightSection ? 'text-forest-ink/70' : 'text-sage'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
