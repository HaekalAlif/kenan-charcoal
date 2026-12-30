import React from 'react';
import { ArrowRight, FileText } from 'lucide-react';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { CATALOG_FOOTER_STRIP } from '../../data/products';

/**
 * Shared catalog band heading: index, tag, display title, sub-strip and description.
 */
export function BandHeading({ product, headingId }) {
  return (
    <header className="max-w-4xl">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="font-mono text-[11px] tabular-nums tracking-[0.22em] text-frame-strong">
          {product.number} / 07
        </span>
        <Badge tone="light">{product.tag}</Badge>
      </div>

      <h3
        id={headingId}
        className="mt-3 font-display text-4xl font-semibold uppercase leading-[0.88] tracking-tight text-white sm:text-5xl lg:text-6xl"
      >
        {product.displayTitle}
        {product.displaySubtitle && (
          <span className="mt-1 block font-display text-2xl font-medium uppercase tracking-[0.08em] text-sage sm:text-3xl lg:text-4xl">
            {product.displaySubtitle}
          </span>
        )}
      </h3>

      {product.strip && (
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-sage sm:text-[11px]">
          {product.strip}
        </p>
      )}

      {product.description && (
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-offwhite/90 sm:text-base">
          {product.description}
        </p>
      )}
    </header>
  );
}

/**
 * Compact export metadata rows (HS Code, sizes, packaging) with tabular figures.
 */
export function ProductMeta({ product, className = '' }) {
  return (
    <dl
      className={`divide-y divide-white/10 border-y border-white/10 font-mono text-[11px] sm:text-xs ${className}`}
    >
      {product.hsCode && (
        <div className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <dt className="text-sage">HS Code</dt>
          <dd className="tabular-nums text-white">{product.hsCode}</dd>
        </div>
      )}
      <div className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <dt className="text-sage">Sizes</dt>
        <dd className="tabular-nums text-white sm:text-right">{product.sizes.join(' · ')}</dd>
      </div>
      <div className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <dt className="text-sage">Packaging</dt>
        <dd className="text-white sm:text-right">{product.packaging}</dd>
      </div>
    </dl>
  );
}

/**
 * Band footer with the shared catalog micro-strip and per-product actions.
 */
export function BandFooter({
  strip = CATALOG_FOOTER_STRIP,
  productName,
  onOpenSpec,
  onRequestQuote,
}) {
  return (
    <footer className="mt-10 border-t border-white/15 pt-5">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-sage sm:text-[11px]">
          {strip}
        </p>
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <Button
            variant="secondary"
            size="sm"
            onClick={onOpenSpec}
            aria-label={`Open full spec sheet for ${productName}`}
          >
            <FileText size={14} aria-hidden="true" />
            Open Full Spec Sheet
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={onRequestQuote}
            aria-label={`Request quote for ${productName}`}
          >
            Request Quote for This Product
            <ArrowRight size={14} aria-hidden="true" />
          </Button>
        </div>
      </div>
    </footer>
  );
}
