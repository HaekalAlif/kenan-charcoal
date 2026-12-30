import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import Container from '../components/layout/Container';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import ForestBackdrop from '../components/ui/ForestBackdrop';
import ImagePlaceholder from '../components/ui/ImagePlaceholder';
import { siteConfig } from '../config/siteConfig';

const HERO_FACTS = [
  { label: 'Export Capacity', value: siteConfig.supplyCapacity },
  { label: 'Container MOQ', value: '20" FCL / 40" FCL' },
  { label: 'Incoterms', value: 'FOB Surabaya · CIF' },
  { label: 'Payment', value: 'T/T' },
];

export default function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-white/10 bg-forest-deep"
    >
      <ForestBackdrop variant="hero" />

      <Container className="relative z-10 grid gap-12 pb-16 pt-14 sm:pb-20 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:pb-24 lg:pt-20">
        <div className="min-w-0">
          <Badge tone="light">
            <ShieldCheck size={13} className="text-frame-strong" aria-hidden="true" />
            <span>{siteConfig.companyName}</span>
          </Badge>

          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.24em] text-frame-strong sm:text-[11px]">
            {siteConfig.tagline}
          </p>

          <h1
            id="hero-heading"
            className="mt-4 font-display text-5xl font-semibold uppercase leading-[0.88] tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-8xl"
          >
            Indonesian Charcoal.
            <span className="block text-sage">Export Ready.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-offwhite/90 sm:text-lg">
            Export-grade coconut shell charcoal briquettes, activated carbon, and fresh
            coconut from Indonesia — produced through a 9-step quality control process with{' '}
            <span className="font-mono text-sm tabular-nums text-white sm:text-base">
              {siteConfig.supplyCapacity}
            </span>{' '}
            supply capacity.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="#catalog" variant="primary" size="lg">
              Explore Product Catalog
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
            <Button href="#rfq-builder" variant="secondary" size="lg">
              Request a Quote
            </Button>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/15 pt-6 sm:grid-cols-4">
            {HERO_FACTS.map((fact) => (
              <div key={fact.label}>
                <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-sage">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 font-mono text-xs font-medium tabular-nums leading-snug text-white">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Catalog cover imagery */}
        <div className="relative min-w-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,85,37,0.2),transparent_65%)] blur-2xl"
          />
          <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-end">
            <div className="sm:col-span-8">
              <ImagePlaceholder
                slotId="hero-briquettes-ember"
                variant="framed"
                aspectClass="aspect-[4/3]"
                className="shadow-2xl"
                loading="eager"
              />
            </div>
            <div className="sm:col-span-4">
              <ImagePlaceholder
                slotId="hero-export-detail"
                variant="framed"
                aspectClass="aspect-[16/10] sm:aspect-[4/5]"
                className="shadow-2xl"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
