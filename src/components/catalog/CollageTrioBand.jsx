import React from 'react';
import Container from '../layout/Container';
import ForestBackdrop from '../ui/ForestBackdrop';
import ImagePlaceholder from '../ui/ImagePlaceholder';
import SpecTable from '../ui/SpecTable';
import { BandFooter, BandHeading, ProductMeta } from './BandChrome';

/**
 * Layout B — collage-trio catalog band (PDF page 9, Hardwood Charcoal).
 * Strong left-canopy forest backdrop, large transparent cutout hero frame and
 * two inset frames overlapping softly on desktop only.
 */
export default function CollageTrioBand({ product, onOpenSpec, onRequestQuote }) {
  const headingId = `product-${product.id}-title`;
  const collage = product.collage;

  return (
    <article
      id={`product-${product.id}`}
      aria-labelledby={headingId}
      className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-forest py-14 sm:py-16 lg:py-20"
    >
      <ForestBackdrop variant="left-canopy" />

      <Container className="relative z-10">
        <BandHeading product={product} headingId={headingId} />

        {collage && (
          <div className="mt-10">
            {/* Hero transparent cutout over forest backdrop */}
            <div className="relative mx-auto max-w-4xl">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,85,37,0.16),transparent_65%)] blur-3xl"
              />
              <div className="relative z-10">
                <ImagePlaceholder
                  slotId={collage.heroCutout}
                  variant="cutout"
                  transparentMode
                  aspectClass="aspect-[4/3]"
                />
              </div>
            </div>

            {/* Two inset frames — measured overlap only on desktop */}
            <div className="relative z-20 mx-auto mt-4 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:-mt-14">
              <figure className="rounded-xl border border-frame bg-forest p-3 shadow-2xl sm:p-4">
                <ImagePlaceholder
                  slotId={collage.insetLeft}
                  variant="framed"
                  aspectClass="aspect-[4/3] sm:aspect-square"
                />
                <figcaption className="mt-3 px-1 font-mono text-[10px] uppercase tracking-[0.18em] text-sage">
                  Cylindrical hardwood sticks
                </figcaption>
              </figure>

              <figure className="rounded-xl border border-frame bg-forest p-3 shadow-2xl sm:p-4">
                <ImagePlaceholder
                  slotId={collage.insetRight}
                  variant="framed"
                  aspectClass="aspect-[4/3] sm:aspect-square"
                />
                <figcaption className="mt-3 px-1 font-mono text-[10px] uppercase tracking-[0.18em] text-sage">
                  Crushed charcoal texture
                </figcaption>
              </figure>
            </div>
          </div>
        )}

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <section
            aria-label="Technical specification"
            className="rounded-2xl border border-white/10 bg-forest-canopy p-5 sm:p-6"
          >
            <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-frame-strong">
              Technical Specification
            </h4>
            <SpecTable specs={product.specs} className="mt-4" />
          </section>

          <section
            aria-label="Export details"
            className="rounded-2xl border border-white/10 bg-forest-canopy p-5 sm:p-6"
          >
            <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-frame-strong">
              Export Details
            </h4>
            <ProductMeta product={product} className="mt-4" />
          </section>
        </div>

        <BandFooter
          productName={product.name}
          onOpenSpec={onOpenSpec}
          onRequestQuote={onRequestQuote}
        />
      </Container>
    </article>
  );
}
