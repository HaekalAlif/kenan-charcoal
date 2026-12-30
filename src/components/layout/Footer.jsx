import React from 'react';
import { ArrowRight, Globe, Mail, MapPin } from 'lucide-react';
import Container from './Container';
import Button from '../ui/Button';
import ForestBackdrop from '../ui/ForestBackdrop';
import KciMonogram from '../ui/KciMonogram';
import { siteConfig } from '../../config/siteConfig';
import { navigationLinks } from '../../data/navigation';
import { tradeTerms } from '../../data/tradeTerms';

export default function Footer() {
  const footerLinks = navigationLinks.filter((link) => !link.isButton);

  return (
    <footer
      id="contact"
      aria-labelledby="footer-heading"
      className="relative overflow-hidden border-t border-white/10 bg-forest-deep"
    >
      <ForestBackdrop variant="closing" />

      <Container className="relative z-10 py-16 sm:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div>
            <div className="flex items-center gap-4">
              <KciMonogram
                className="h-9 w-auto shrink-0 text-white"
                title="KCI — Kenan Charcoal Indonesia"
              />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-frame-strong">
                PT KENAN MANDIRI INTERNATIONAL
              </span>
            </div>

            <h2
              id="footer-heading"
              className="mt-8 font-display text-5xl font-semibold uppercase leading-[0.88] tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              THANK YOU FOR YOUR INTEREST
            </h2>

            <p className="mt-5 max-w-xl font-display text-2xl font-medium uppercase tracking-wide text-sage sm:text-3xl">
              {"Let's build a long-term partnership."}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#rfq-builder" variant="primary" size="md">
                Request a Quote
                <ArrowRight size={15} aria-hidden="true" />
              </Button>
              <Button href="#catalog" variant="secondary" size="md">
                Review Product Catalog
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-frame-strong">
                Direct Contact
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-offwhite">
                <li className="flex items-start gap-3">
                  <Mail
                    size={16}
                    className="mt-0.5 shrink-0 text-frame-strong"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="break-all transition-colors hover:text-white"
                  >
                    {siteConfig.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Globe
                    size={16}
                    className="mt-0.5 shrink-0 text-frame-strong"
                    aria-hidden="true"
                  />
                  <a
                    href={siteConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    {siteConfig.instagram}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin
                    size={16}
                    className="mt-0.5 shrink-0 text-frame-strong"
                    aria-hidden="true"
                  />
                  <span>
                    Port of Loading: {tradeTerms.loadingPort}
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-frame-strong">
                Export Snapshot
              </h3>
              <dl className="mt-4 space-y-2 font-mono text-[11px]">
                <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                  <dt className="text-sage">Capacity</dt>
                  <dd className="text-right tabular-nums text-white">
                    {siteConfig.supplyCapacity}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                  <dt className="text-sage">MOQ</dt>
                  <dd className="text-right tabular-nums text-white">20&quot; / 40&quot; FCL</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                  <dt className="text-sage">Incoterms</dt>
                  <dd className="text-right text-white">FOB Surabaya · CIF</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-sage">Payment</dt>
                  <dd className="text-right text-white">T/T</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-sage sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.companyName}. All rights reserved.
          </p>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
