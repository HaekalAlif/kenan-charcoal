import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Container from './Container';
import KciMonogram from '../ui/KciMonogram';
import { siteConfig } from '../../config/siteConfig';
import { navigationLinks } from '../../data/navigation';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-forest-deep/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4 lg:h-20">
        <a
          href="#top"
          className="flex min-w-0 items-center gap-3"
          aria-label={`${siteConfig.brandName} — back to top`}
        >
          <KciMonogram
            className="h-7 w-auto shrink-0 text-white sm:h-8"
            title="KCI — Kenan Charcoal Indonesia"
          />
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-display text-lg font-semibold uppercase tracking-[0.08em] text-white sm:text-2xl">
              {siteConfig.brandName}
            </span>
            <span className="mt-1 hidden font-mono text-[8px] uppercase tracking-[0.16em] text-sage sm:block">
              {siteConfig.companyName}
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {navigationLinks.map((link) =>
            link.isButton ? (
              <a
                key={link.href}
                href={link.href}
                className="rounded-[3px] bg-white px-4 py-2 font-semibold text-xs uppercase tracking-[0.1em] text-forest-deep transition-colors hover:bg-[#EAE6DC]"
              >
                {link.label}
              </a>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-sage transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ),
          )}
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="rounded-[3px] border border-white/15 p-2 text-white transition-colors hover:border-white/40 lg:hidden"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </Container>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-forest-deep lg:hidden"
        >
          <Container className="flex flex-col gap-1 py-4">
            {navigationLinks.map((link) =>
              link.isButton ? (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 block rounded-[3px] bg-white px-4 py-3 text-center font-semibold text-xs uppercase tracking-[0.12em] text-forest-deep transition-colors hover:bg-[#EAE6DC]"
                >
                  {link.label}
                </a>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block border-b border-white/10 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-sage transition-colors hover:text-white last:border-b-0"
                >
                  {link.label}
                </a>
              ),
            )}
          </Container>
        </div>
      )}
    </header>
  );
}
