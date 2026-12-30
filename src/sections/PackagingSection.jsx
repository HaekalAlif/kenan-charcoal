import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import Container from '../components/layout/Container';
import Button from '../components/ui/Button';
import ForestBackdrop from '../components/ui/ForestBackdrop';
import ImagePlaceholder from '../components/ui/ImagePlaceholder';
import SectionHeader from '../components/ui/SectionHeader';
import { packagingTiers } from '../data/packaging';

export default function PackagingSection({ onSelectPackaging }) {
  return (
    <section
      id="oem"
      aria-labelledby="packaging-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-forest-deep py-16 sm:py-20 lg:py-28"
    >
      <ForestBackdrop variant="subtle" />

      <Container className="relative z-10">
        <SectionHeader
          id="packaging-heading"
          eyebrow="OEM & Flexible Packaging"
          title="Our Packaging Options"
          description="Four export packaging tiers on studio-white mockup frames — from full private-label inner boxes to direct-loading woven bags. Select a tier to prefill the packaging option in your RFQ."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {packagingTiers.map((tier) => (
            <article
              key={tier.id}
              aria-labelledby={`packaging-${tier.id}-title`}
              className="flex flex-col overflow-hidden rounded-2xl border border-frame bg-forest"
            >
              <div className="p-3 pb-0 sm:p-4 sm:pb-0">
                <ImagePlaceholder
                  slotId={tier.slotId}
                  variant="studio-light"
                  aspectClass="aspect-[4/3]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] tabular-nums tracking-[0.2em] text-frame-strong">
                      {tier.number} / 04
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-sage">
                      {tier.subtitle}
                    </span>
                  </div>

                  <h3
                    id={`packaging-${tier.id}-title`}
                    className="mt-2 font-display text-3xl font-semibold uppercase leading-none tracking-wide text-white"
                  >
                    {tier.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-sage">{tier.description}</p>

                  <ul className="mt-4 space-y-2">
                    {tier.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-offwhite">
                        <Check
                          size={15}
                          className="mt-0.5 shrink-0 text-frame-strong"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  variant="secondary"
                  size="sm"
                  className="mt-6 w-full"
                  onClick={() => onSelectPackaging?.(tier.rfqOption)}
                  aria-label={`Select ${tier.title} for inquiry`}
                >
                  Select for Inquiry
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Button>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
