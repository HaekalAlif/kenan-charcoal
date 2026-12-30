import React from 'react';
import Container from '../layout/Container';
import ForestBackdrop from '../ui/ForestBackdrop';
import ImagePlaceholder from '../ui/ImagePlaceholder';
import { BandFooter, BandHeading, ProductMeta } from './BandChrome';

/**
 * Layout C — single focal cutout with numbered variant columns (PDF page 11).
 * A thin 1px warm hairline runs across the band behind the centered cutout.
 */
export default function SingleFocalBand({ product, onOpenSpec, onRequestQuote }) {
  const headingId = `product-${product.id}-title`;
  const variants = product.variants || [];

  return (
    <article
      id={`product-${product.id}`}
      aria-labelledby={headingId}
      className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-forest py-14 sm:py-16 lg:py-20"
    >
      <ForestBackdrop variant="subtle" />

      <Container className="relative z-10">
        <BandHeading product={product} headingId={headingId} />

        {/* Wide cutout focal crossed by a 1px hairline */}
        <div className="relative mt-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-frame"
          />
          <div className="relative z-10 mx-auto max-w-3xl">
            <ImagePlaceholder
              slotId={product.focalSlot}
              variant="cutout"
              transparentMode
              aspectClass="aspect-[16/9]"
            />
          </div>
        </div>

        {/* Three numbered variant columns separated by vertical hairlines */}
        {variants.length > 0 && (
          <div className="mt-10 grid grid-cols-1 divide-y divide-white/15 border-y border-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
            {variants.map((variant, index) => (
              <div
                key={variant.number}
                className={[
                  'py-6 md:py-5',
                  index > 0 ? 'md:pl-6' : '',
                  index < variants.length - 1 ? 'md:pr-6' : '',
                ].join(' ')}
              >
                <span className="font-mono text-xs tabular-nums tracking-[0.2em] text-frame-strong">
                  {variant.number}
                </span>
                <h4 className="mt-2 font-display text-2xl font-semibold uppercase leading-none tracking-wide text-white sm:text-3xl">
                  {variant.name}
                </h4>

                <dl className="mt-4 divide-y divide-white/10 border-y border-white/10 font-mono text-xs">
                  {variant.hsCode && (
                    <div className="flex items-baseline justify-between gap-4 py-2">
                      <dt className="text-sage">HS Code</dt>
                      <dd className="tabular-nums text-white">{variant.hsCode}</dd>
                    </div>
                  )}
                  <div className="flex items-baseline justify-between gap-4 py-2">
                    <dt className="text-sage">Weight</dt>
                    <dd className="text-right tabular-nums text-white">{variant.weight}</dd>
                  </div>
                  {variant.grade && (
                    <div className="flex items-baseline justify-between gap-4 py-2">
                      <dt className="text-sage">Grade</dt>
                      <dd className="text-right text-white">{variant.grade}</dd>
                    </div>
                  )}
                  {variant.diameter && (
                    <div className="flex items-baseline justify-between gap-4 py-2">
                      <dt className="text-sage">Diameter</dt>
                      <dd className="text-right tabular-nums text-white">{variant.diameter}</dd>
                    </div>
                  )}
                  {variant.brix && (
                    <div className="flex items-baseline justify-between gap-4 py-2">
                      <dt className="text-sage">Brix</dt>
                      <dd className="text-right tabular-nums text-white">{variant.brix}</dd>
                    </div>
                  )}
                </dl>

                <p className="mt-4 text-sm leading-relaxed text-sage">{variant.note}</p>
              </div>
            ))}
          </div>
        )}

        <ProductMeta product={product} className="mt-8" />

        <BandFooter
          strip="100% NATURAL · FRESH HARVEST · EXPORT STANDARD"
          productName={product.name}
          onOpenSpec={onOpenSpec}
          onRequestQuote={onRequestQuote}
        />
      </Container>
    </article>
  );
}
