import React from 'react';
import Container from '../layout/Container';
import ForestBackdrop from '../ui/ForestBackdrop';
import ImagePlaceholder from '../ui/ImagePlaceholder';
import SpecTable from '../ui/SpecTable';
import { BandFooter, BandHeading, ProductMeta } from './BandChrome';

/**
 * Layout A — pair-frames catalog band (PDF pages 5–8, 10).
 * Renders product title, two rounded frames, technical specs and optional
 * Shisha size cards / Activated Carbon split feature panel.
 */
export default function PairFramesBand({ product, onOpenSpec, onRequestQuote }) {
  const headingId = `product-${product.id}-title`;
  const aspectClass = product.galleryAspect === 'portrait' ? 'aspect-[4/5]' : 'aspect-square';
  const isActivatedCarbon = Boolean(product.keyFeatures);

  return (
    <article
      id={`product-${product.id}`}
      aria-labelledby={headingId}
      className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-forest py-14 sm:py-16 lg:py-20"
    >
      <ForestBackdrop variant="subtle" />

      <Container className="relative z-10">
        <BandHeading product={product} headingId={headingId} />

        {/* Two rounded catalog frames */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {product.gallerySlots?.map((slotId) => (
            <ImagePlaceholder
              key={slotId}
              slotId={slotId}
              variant="framed"
              aspectClass={aspectClass}
            />
          ))}
        </div>

        {isActivatedCarbon ? (
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <section
              aria-label="Technical specification"
              className="rounded-2xl border border-white/10 bg-forest-canopy p-5 sm:p-6"
            >
              <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-frame-strong">
                Technical Specification
              </h4>
              <SpecTable specs={product.specs} className="mt-4" />
              <ProductMeta product={product} className="mt-5" />
            </section>

            <section
              aria-label="Key features"
              className="rounded-2xl border border-white/10 bg-forest-canopy p-5 sm:p-6"
            >
              <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-frame-strong">
                Key Features
              </h4>
              <ul className="mt-4 space-y-3">
                {product.keyFeatures?.map((feature, index) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 border-b border-white/10 pb-3 text-sm leading-relaxed text-offwhite last:border-b-0 last:pb-0"
                  >
                    <span
                      className="mt-0.5 font-mono text-[10px] tabular-nums text-frame-strong"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
            <section
              aria-label="Technical specification"
              className="rounded-2xl border border-white/10 bg-forest-canopy p-5 sm:p-6"
            >
              <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-frame-strong">
                Technical Specification
              </h4>
              <SpecTable specs={product.specs} className="mt-4" />

              {product.sizeCards && (
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {product.sizeCards.map((card, index) => (
                    <div
                      key={card.size}
                      className="rounded-xl border border-frame bg-white/[0.03] px-3 py-4 text-center"
                    >
                      <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-frame-strong">
                        Size {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="mt-1.5 block font-mono text-[13px] font-medium tabular-nums text-white">
                        {card.size}
                      </span>
                      <span className="mt-1 block font-mono text-[11px] tabular-nums text-sage">
                        {card.pcsPerKg}
                      </span>
                    </div>
                  ))}
                </div>
              )}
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
        )}

        <BandFooter
          productName={product.name}
          onOpenSpec={onOpenSpec}
          onRequestQuote={onRequestQuote}
        />
      </Container>
    </article>
  );
}
