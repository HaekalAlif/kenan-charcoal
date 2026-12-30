import React from 'react';
import { ArrowRight } from 'lucide-react';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import ImagePlaceholder from '../ui/ImagePlaceholder';

export default function ProductCard({ product, onViewSpec, onRequestQuote }) {
  const previewSlot =
    product.gallerySlots?.[0] || product.collage?.heroCutout || product.focalSlot;

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-frame bg-forest">
      <ImagePlaceholder
        slotId={previewSlot}
        variant={product.collage ? 'cutout' : 'framed'}
        aspectClass="aspect-[4/3]"
        className="rounded-none border-0 border-b border-frame"
      />
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] tabular-nums text-frame-strong">
              {product.number}
            </span>
            <Badge tone="light">{product.tag}</Badge>
          </div>
          <h3 className="font-display text-2xl uppercase leading-tight tracking-wide text-white">
            {product.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-sage">{product.description}</p>

          <dl className="mt-4 divide-y divide-white/10 border-y border-white/10 font-mono text-xs">
            {product.specs.slice(0, 3).map((spec) => (
              <div key={spec.label} className="flex justify-between gap-3 py-2">
                <dt className="text-sage">{spec.label}</dt>
                <dd className="text-right tabular-nums text-white">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <Button variant="secondary" size="sm" onClick={onViewSpec} className="flex-1">
            View Specs
          </Button>
          <Button variant="primary" size="sm" onClick={onRequestQuote} className="flex-1">
            Request Quote
            <ArrowRight size={14} aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  );
}
