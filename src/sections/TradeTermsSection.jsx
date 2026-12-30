import React from 'react';
import { Anchor, Factory, FileText, Wallet } from 'lucide-react';
import Container from '../components/layout/Container';
import Button from '../components/ui/Button';
import ForestBackdrop from '../components/ui/ForestBackdrop';
import SectionHeader from '../components/ui/SectionHeader';
import { siteConfig } from '../config/siteConfig';
import { tradeTerms } from '../data/tradeTerms';

export default function TradeTermsSection() {
  return (
    <section
      id="trade"
      aria-labelledby="trade-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-forest-deep py-16 sm:py-20 lg:py-28"
    >
      <ForestBackdrop variant="subtle" />

      <Container className="relative z-10">
        <SectionHeader
          id="trade-heading"
          eyebrow="Global Export Framework"
          title="Trade Terms & Container Logistics"
          description="Transparent B2B trading terms for international distributors and procurement teams — container payloads, Incoterms, payment, and the Port of Loading at Tanjung Perak, Surabaya."
        />

        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Container specifications & MOQ */}
          <div className="rounded-2xl border border-white/15 bg-forest-canopy p-5 sm:p-7">
            <div className="flex items-center gap-3 border-b border-white/15 pb-4">
              <Anchor size={20} className="text-frame-strong" aria-hidden="true" />
              <h3 className="font-display text-2xl font-semibold uppercase tracking-wide text-white">
                Container Specifications &amp; MOQ
              </h3>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {tradeTerms.containers.map((container) => (
                <div
                  key={container.code}
                  className="rounded-xl border border-frame bg-white/[0.03] p-4"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-frame-strong">
                    {container.code}
                  </span>
                  <p className="mt-2 font-display text-4xl font-semibold uppercase leading-none tabular-nums text-white">
                    {container.payload}
                  </p>
                  <p className="mt-2 text-sm font-medium text-offwhite">{container.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-sage">{container.detail}</p>
                </div>
              ))}
            </div>

            <dl className="mt-5 divide-y divide-white/10 border-t border-white/10 font-mono text-xs">
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <dt className="text-sage">Minimum Order Quantity</dt>
                <dd className="tabular-nums text-white sm:text-right">{tradeTerms.moq}</dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <dt className="text-sage">Monthly Supply Capacity</dt>
                <dd className="tabular-nums text-white sm:text-right">
                  {tradeTerms.capacity}
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <dt className="text-sage">Port of Loading</dt>
                <dd className="text-white sm:text-right">{tradeTerms.loadingPort}</dd>
              </div>
              <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <dt className="text-sage">Production Lead Time</dt>
                <dd className="text-white sm:text-right">{tradeTerms.leadTime}</dd>
              </div>
            </dl>
          </div>

          {/* Incoterms, payment, entity */}
          <div className="rounded-2xl border border-white/15 bg-forest-canopy p-5 sm:p-7">
            <div className="flex items-center gap-3 border-b border-white/15 pb-4">
              <Factory size={20} className="text-frame-strong" aria-hidden="true" />
              <h3 className="font-display text-2xl font-semibold uppercase tracking-wide text-white">
                Incoterms &amp; Payment Terms
              </h3>
            </div>

            <div className="mt-5 space-y-4">
              {tradeTerms.incotermOptions.map((option) => (
                <div key={option.code} className="border-b border-white/10 pb-4">
                  <span className="inline-flex rounded-[2px] border border-frame-strong/60 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-frame-strong">
                    {option.code}
                  </span>
                  <p className="mt-2 text-sm font-medium text-white">{option.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-sage">{option.detail}</p>
                </div>
              ))}
            </div>

            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-frame-strong">
                  <Wallet size={13} aria-hidden="true" />
                  Payment Method
                </dt>
                <dd className="mt-1.5 leading-relaxed text-offwhite">{tradeTerms.payment}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-frame-strong">
                  <FileText size={13} aria-hidden="true" />
                  Corporate Entity
                </dt>
                <dd className="mt-1.5 leading-relaxed text-offwhite">
                  {siteConfig.companyName} ({siteConfig.brandName})
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-col gap-3 border-t border-white/15 pt-5 sm:flex-row">
              <Button href="#rfq-builder" variant="primary" size="sm" className="w-full sm:w-auto">
                Request a Quote
              </Button>
              <Button href="#catalog" variant="secondary" size="sm" className="w-full sm:w-auto">
                Review Products
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
