import React from 'react';

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-[3px] font-semibold tracking-wide transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50';

const VARIANTS = {
  primary: 'bg-white text-forest-deep hover:bg-[#EAE6DC]',
  secondary: 'border border-white/40 text-white hover:border-white hover:bg-white/5',
  ink: 'bg-forest-deep text-white hover:bg-forest',
  outlineInk: 'border border-forest-ink/30 text-forest-ink hover:border-forest-ink hover:bg-forest-ink/5',
};

const SIZES = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-7 py-3.5 text-sm',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  ...props
}) {
  const classes = `${BASE} ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
