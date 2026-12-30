import React, { useState } from 'react';
import { Globe, Mail, MapPin, MessageCircle } from 'lucide-react';
import Container from '../components/layout/Container';
import ForestBackdrop from '../components/ui/ForestBackdrop';
import SectionHeader from '../components/ui/SectionHeader';
import RfqChannelActions from '../components/rfq/RfqChannelActions';
import RfqFormFields from '../components/rfq/RfqFormFields';
import { siteConfig } from '../config/siteConfig';
import { tradeTerms } from '../data/tradeTerms';
import { rfqService } from '../services/rfqService';

export default function RfqSection({ rfqForm, onUpdateField }) {
  const [copiedSummary, setCopiedSummary] = useState(false);

  const whatsappChatLink = `https://wa.me/${siteConfig.whatsappNumber.replace(/[^0-9]/g, '')}`;

  const handleCopy = async () => {
    try {
      await rfqService.copySummary(rfqForm);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 3000);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <section
      id="rfq-builder"
      aria-labelledby="rfq-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-forest-deep py-16 sm:py-20 lg:py-28"
    >
      <ForestBackdrop variant="closing" />

      <Container className="relative z-10">
        <SectionHeader
          id="rfq-heading"
          eyebrow="Direct B2B Inquiry"
          title="Request a Quotation"
          description="Configure your product, packaging, and container volume below. Send the structured RFQ directly through WhatsApp Business or email, or copy the formatted summary."
        />

        <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-8">
          {/* Direct export desk */}
          <aside className="h-fit rounded-2xl border border-white/15 bg-forest/70 p-6 sm:p-7">
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-frame-strong">
              Direct Export Desk
            </span>
            <h3 className="mt-3 font-display text-3xl font-semibold uppercase leading-[0.95] tracking-wide text-white">
              Talk to {siteConfig.shortBrand}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-sage">
              {siteConfig.companyName} — {siteConfig.tagline}.
            </p>

            <ul className="mt-6 space-y-4 border-t border-white/15 pt-5 text-sm">
              <li className="flex items-start gap-3">
                <Mail size={16} className="mt-0.5 shrink-0 text-frame-strong" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-sage">
                    Email
                  </span>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-0.5 block break-all text-offwhite transition-colors hover:text-white"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle
                  size={16}
                  className="mt-0.5 shrink-0 text-frame-strong"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-sage">
                    WhatsApp Business
                  </span>
                  <a
                    href={whatsappChatLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 block tabular-nums text-offwhite transition-colors hover:text-white"
                  >
                    {siteConfig.whatsappDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Globe size={16} className="mt-0.5 shrink-0 text-frame-strong" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-sage">
                    Instagram
                  </span>
                  <a
                    href={siteConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 block text-offwhite transition-colors hover:text-white"
                  >
                    {siteConfig.instagram}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin
                  size={16}
                  className="mt-0.5 shrink-0 text-frame-strong"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-sage">
                    Port of Loading
                  </span>
                  <span className="mt-0.5 block text-offwhite">{tradeTerms.loadingPort}</span>
                </div>
              </li>
            </ul>

            <dl className="mt-6 space-y-3 border-t border-white/15 pt-5 font-mono text-[11px]">
              <div className="flex justify-between gap-4">
                <dt className="text-sage">Capacity</dt>
                <dd className="text-right tabular-nums text-white">{siteConfig.supplyCapacity}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-sage">MOQ</dt>
                <dd className="text-right tabular-nums text-white">20&quot; FCL / 40&quot; FCL</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-sage">Payment</dt>
                <dd className="text-right text-white">T/T</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-sage">Incoterms</dt>
                <dd className="text-right text-white">FOB Surabaya · CIF</dd>
              </div>
            </dl>
          </aside>

          {/* RFQ builder panel */}
          <div className="rounded-2xl border border-frame bg-forest/80 p-5 backdrop-blur-sm sm:p-7 lg:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
              <h3 className="font-display text-2xl font-semibold uppercase tracking-wide text-white">
                Smart RFQ Builder
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-frame-strong">
                Structured Export Inquiry
              </span>
            </div>

            <form
              onSubmit={(event) => event.preventDefault()}
              aria-label="Request for quotation form"
              className="mt-6 space-y-5"
            >
              <RfqFormFields rfqForm={rfqForm} onUpdateField={onUpdateField} />
              <RfqChannelActions
                rfqForm={rfqForm}
                copied={copiedSummary}
                onCopy={handleCopy}
              />
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
