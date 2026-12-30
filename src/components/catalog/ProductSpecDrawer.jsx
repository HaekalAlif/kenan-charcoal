import React, { useState } from 'react';
import { Check, Copy, FileText, X } from 'lucide-react';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import ImagePlaceholder from '../ui/ImagePlaceholder';
import SpecTable from '../ui/SpecTable';

function getPreviewSlot(product) {
  if (product.gallerySlots?.length) return product.gallerySlots[0];
  if (product.collage?.heroCutout) return product.collage.heroCutout;
  if (product.focalSlot) return product.focalSlot;
  return undefined;
}

function formatProductSpec(product) {
  const lines = [
    'KENAN CHARCOAL INDONESIA - PRODUCT SPECIFICATION',
    `Product: ${product.name}`,
    `Category: ${product.category}`,
    product.hsCode ? `HS Code: ${product.hsCode}` : null,
    '',
    product.description,
    '',
    'Specifications:',
    ...product.specs.map((spec) => `- ${spec.label}: ${spec.value}`),
    '',
    `Sizes: ${product.sizes.join('; ')}`,
    `Packaging: ${product.packaging}`,
  ];
  return lines.filter((line) => line !== null).join('\n');
}

/**
 * Quick spec view / compare drawer opened from the product index.
 */
export default function ProductSpecDrawer({ product, isOpen, onClose, onRequestQuote }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !product) return null;

  const previewSlot = getPreviewSlot(product);
  const isCutout = Boolean(product.collage || product.focalSlot);

  const handleCopy = async () => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(formatProductSpec(product));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-forest-deep/80 backdrop-blur-sm"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-spec-drawer-title"
        className="flex h-full w-full max-w-xl flex-col border-l border-frame bg-forest-deep shadow-2xl"
      >
        <header className="flex items-start justify-between gap-4 border-b border-white/15 px-5 py-5 sm:px-7">
          <div className="min-w-0">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-frame-strong">
              Quick Spec View · {product.number} / 07
            </span>
            <h2
              id="product-spec-drawer-title"
              className="mt-2 font-display text-3xl font-semibold uppercase leading-none tracking-wide text-white sm:text-4xl"
            >
              {product.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Close quick spec view"
            className="shrink-0 rounded-[3px] border border-white/15 p-2 text-sage transition-colors hover:border-frame-strong hover:text-white"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-7">
          {previewSlot && (
            <ImagePlaceholder
              slotId={previewSlot}
              variant={isCutout ? 'cutout' : 'framed'}
              transparentMode={isCutout}
              aspectClass={isCutout ? 'aspect-[16/10]' : 'aspect-[4/3]'}
            />
          )}

          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="accent">{product.category}</Badge>
            <Badge tone="light">{product.tag}</Badge>
            {product.hsCode && (
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-sage">
                HS Code: <span className="tabular-nums text-white">{product.hsCode}</span>
              </span>
            )}
          </div>

          <p className="text-sm leading-relaxed text-sage">{product.description}</p>

          <section aria-label="Product specifications">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-frame-strong">
                Technical Specification
              </h3>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-[3px] border border-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-sage transition-colors hover:border-frame-strong hover:text-white"
              >
                {copied ? (
                  <Check size={12} aria-hidden="true" className="text-frame-strong" />
                ) : (
                  <Copy size={12} aria-hidden="true" />
                )}
                <span aria-live="polite">{copied ? 'Copied' : 'Copy Spec'}</span>
              </button>
            </div>
            <SpecTable specs={product.specs} />
          </section>

          {product.sizeCards && (
            <section aria-label="Available cube sizes">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-frame-strong">
                Available Sizes
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {product.sizeCards.map((card) => (
                  <div
                    key={card.size}
                    className="rounded-xl border border-frame bg-white/[0.03] px-3 py-3 text-center"
                  >
                    <span className="block font-mono text-[11px] tabular-nums text-white">
                      {card.size}
                    </span>
                    <span className="mt-1 block font-mono text-[10px] tabular-nums text-sage">
                      {card.pcsPerKg}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {product.keyFeatures && (
            <section aria-label="Key features">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-frame-strong">
                Key Features
              </h3>
              <ul className="mt-3 space-y-2">
                {product.keyFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-offwhite">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-frame-strong" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {product.variants && (
            <section aria-label="Product variants">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-frame-strong">
                Variants
              </h3>
              <ul className="mt-3 space-y-3">
                {product.variants.map((variant) => (
                  <li
                    key={variant.number}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[11px] tabular-nums text-frame-strong">
                        {variant.number}
                      </span>
                      <h4 className="font-display text-xl uppercase tracking-wide text-white">
                        {variant.name}
                      </h4>
                    </div>
                    <p className="mt-2 font-mono text-[11px] tabular-nums text-sage">
                      {variant.weight}
                      {variant.diameter ? ` · ${variant.diameter}` : ''}
                      {variant.brix ? ` · ${variant.brix}` : ''}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section aria-label="Export details">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-frame-strong">
              Sizes &amp; Packaging
            </h3>
            <dl className="mt-3 divide-y divide-white/10 border-y border-white/10 font-mono text-xs">
              <div className="flex flex-col gap-1 py-2.5 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-sage">Sizes</dt>
                <dd className="tabular-nums text-white sm:text-right">
                  {product.sizes.join(' · ')}
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-2.5 sm:flex-row sm:justify-between sm:gap-4">
                <dt className="text-sage">Packaging</dt>
                <dd className="text-white sm:text-right">{product.packaging}</dd>
              </div>
            </dl>
          </section>
        </div>

        <footer className="flex flex-col gap-2 border-t border-white/15 bg-forest-deep px-5 py-5 sm:flex-row sm:items-center sm:px-7">
          <Button
            variant="primary"
            size="md"
            className="w-full sm:flex-1"
            onClick={() => onRequestQuote(product)}
          >
            <FileText size={15} aria-hidden="true" />
            Request Quote for This Product
          </Button>
          <Button variant="secondary" size="md" className="w-full sm:w-auto" onClick={onClose}>
            Close
          </Button>
        </footer>
      </aside>
    </div>
  );
}
