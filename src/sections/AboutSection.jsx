import React from 'react';
import Container from '../components/layout/Container';
import Badge from '../components/ui/Badge';
import ForestBackdrop from '../components/ui/ForestBackdrop';
import ImagePlaceholder from '../components/ui/ImagePlaceholder';
import KciMonogram from '../components/ui/KciMonogram';
import { siteConfig } from '../config/siteConfig';

const TRUST_BADGES = ['GLOBAL EXPORT', 'QUALITY ASSURED', 'SUSTAINABLE SOURCING'];

const PILLARS = [
  {
    number: '01',
    title: 'Direct Indonesian Sourcing',
    text: 'Coconut shell charcoal and selected tropical hardwoods sourced from Indonesian production partners.',
  },
  {
    number: '02',
    title: '9-Step Quality Control',
    text: 'Every batch moves through nine production and QC stages, with laboratory testing at step 07.',
  },
  {
    number: '03',
    title: 'Flexible OEM Packaging',
    text: 'Four packaging tiers, from custom private-label inner boxes to industrial woven bags.',
  },
  {
    number: '04',
    title: 'Export-Ready Logistics',
    text: `FOB Tanjung Perak, Surabaya or CIF worldwide, backed by ${siteConfig.supplyCapacity} supply capacity.`,
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-20 overflow-hidden border-b border-white/10 bg-forest-deep py-16 sm:py-20 lg:py-24"
    >
      <ForestBackdrop variant="subtle" />

      <Container className="relative z-10">
        {/* KCI monogram beside WHO WE ARE */}
        <div className="grid gap-6 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-start lg:gap-12">
          <div className="flex flex-col gap-3">
            <KciMonogram
              className="h-20 w-auto shrink-0 text-white sm:h-24 lg:h-32"
              title="KCI — Kenan Charcoal Indonesia monogram"
            />
            <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-sage">
              {siteConfig.shortBrand} Monogram
            </span>
          </div>

          <div className="min-w-0">
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-frame-strong">
              WHO WE ARE
            </span>
            <h2
              id="about-heading"
              className="mt-3 max-w-3xl font-display text-4xl font-semibold uppercase leading-[0.9] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Indonesian Export Supplier &amp; Sourcing Partner
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-offwhite/90">
              {siteConfig.brandName} ({siteConfig.companyName}) is a Surabaya-based B2B
              exporter of coconut shell charcoal briquettes, raw coconut shell charcoal,
              hardwood charcoal, activated carbon, and fresh coconut. We supply importers,
              distributors, and industrial buyers with consistent specifications, flexible
              OEM packaging, and documented export terms.
            </p>

            <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Company commitments">
              {TRUST_BADGES.map((badge) => (
                <li key={badge}>
                  <Badge tone="light" className="px-3 py-1.5 text-[10px] tracking-[0.18em]">
                    {badge}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Hairline divider */}
        <div className="my-10 border-t border-white/20" aria-hidden="true" />

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-12">
          <ImagePlaceholder
            slotId="about-sourcing-facility"
            variant="framed"
            aspectClass="aspect-[4/3]"
          />

          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-frame-strong">
              WHY KENAN CHARCOAL INDONESIA
            </span>
            <h3 className="mt-3 font-display text-3xl font-semibold uppercase leading-[0.95] tracking-tight text-white sm:text-4xl">
              Built for Repeat B2B Export Programs
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              {PILLARS.map((pillar) => (
                <div key={pillar.number} className="border-t border-white/15 pt-4">
                  <span className="font-mono text-[11px] tabular-nums tracking-[0.2em] text-frame-strong">
                    {pillar.number}
                  </span>
                  <h4 className="mt-2 font-display text-xl font-semibold uppercase leading-tight tracking-wide text-white">
                    {pillar.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-sage">{pillar.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Closing brand quote */}
        <div className="mt-10 border-t border-white/20 pt-8">
          <blockquote className="max-w-5xl font-display text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {'"Your Needs. Our Flexibility. Our Partnership."'}
          </blockquote>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-sage">
            {siteConfig.companyName}
          </p>
        </div>
      </Container>
    </section>
  );
}
