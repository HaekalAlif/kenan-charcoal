import React from 'react';
import { ImagePlus } from 'lucide-react';
import { getImageSlot, getSlotSrc } from '../../config/imageSlots';

/**
 * Image slot with built-in catalog placeholder states.
 *
 * @param {Object} props
 * @param {string} [props.src] - Image URL; when empty a designed placeholder is shown
 * @param {string} [props.alt]
 * @param {string} [props.slotId] - Key in src/config/imageSlots.js
 * @param {string} [props.filename] - Overrides slot metadata
 * @param {string} [props.description] - Overrides slot metadata
 * @param {string} [props.recommendedSize] - Overrides slot metadata
 * @param {string} [props.format] - Overrides slot metadata
 * @param {'framed'|'cutout'|'studio-light'} [props.variant]
 * @param {boolean} [props.transparentMode] - Force transparent cutout treatment
 * @param {string} [props.aspectClass] - Tailwind aspect utility, e.g. "aspect-square"
 * @param {string} [props.className]
 * @param {'lazy'|'eager'} [props.loading]
 */
export default function ImagePlaceholder({
  src,
  alt,
  slotId,
  filename,
  description,
  recommendedSize,
  format,
  variant = 'framed',
  transparentMode = false,
  aspectClass = 'aspect-square',
  className = '',
  loading = 'lazy',
}) {
  const meta = slotId ? getImageSlot(slotId) : null;
  const resolvedFilename = filename || meta?.filename || `${slotId || 'image'}.webp`;
  const resolvedDescription = description || meta?.description || 'Product photography';
  const resolvedSize = recommendedSize || meta?.recommendedSize || '1200 × 1200 px';
  const resolvedFormat = format || meta?.format || 'Opaque .webp';
  const resolvedAlt = alt || resolvedDescription;
  const resolvedSrc = src || getSlotSrc({ slotId, filename: filename || meta?.filename });
  const isCutout = variant === 'cutout' || transparentMode;
  const isStudio = variant === 'studio-light';

  if (resolvedSrc) {
    if (isCutout) {
      return (
        <div className={`relative ${aspectClass} ${className}`}>
          <img
            src={resolvedSrc}
            alt={resolvedAlt}
            loading={loading}
            decoding="async"
            className="absolute inset-0 h-full w-full object-contain drop-shadow-2xl"
          />
        </div>
      );
    }

    return (
      <div
        className={`relative overflow-hidden ${aspectClass} rounded-2xl border ${
          isStudio ? 'border-forest-ink/10 bg-studio-white' : 'border-frame bg-forest'
        } ${className}`}
      >
        <img
          src={resolvedSrc}
          alt={resolvedAlt}
          loading={loading}
          decoding="async"
          className={`absolute inset-0 h-full w-full ${
            isStudio ? 'object-contain p-3' : 'object-cover'
          }`}
        />
      </div>
    );
  }

  if (isCutout) {
    return (
      <div
        role="img"
        aria-label={`Placeholder: ${resolvedDescription}`}
        className={`flex ${aspectClass} flex-col items-center justify-center rounded-2xl border border-dashed border-white/30 bg-white/[0.03] p-4 text-center sm:p-6 ${className}`}
      >
        <ImagePlus size={22} className="mb-2 text-sage" aria-hidden="true" />
        <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-frame-strong">
          Transparent Cutout Slot
        </span>
        <p className="mt-2 max-w-xs text-xs leading-snug text-white/90 sm:text-sm">
          {resolvedDescription}
        </p>
        <p className="mt-2 break-words font-mono text-[10px] text-sage">
          {resolvedFilename}
        </p>
        <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-sage/80">
          {resolvedSize} · {resolvedFormat}
        </p>
      </div>
    );
  }

  if (isStudio) {
    return (
      <div
        role="img"
        aria-label={`Placeholder: ${resolvedDescription}`}
        className={`flex ${aspectClass} flex-col items-center justify-center rounded-xl border border-forest-ink/10 bg-studio-white p-4 text-center sm:p-6 ${className}`}
      >
        <ImagePlus size={22} className="mb-2 text-forest-ink/50" aria-hidden="true" />
        <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-forest-ink/55">
          Studio White Mockup Slot
        </span>
        <p className="mt-2 max-w-xs text-xs font-medium leading-snug text-forest-ink sm:text-sm">
          {resolvedDescription}
        </p>
        <p className="mt-2 break-words font-mono text-[10px] text-forest-ink/70">
          {resolvedFilename}
        </p>
        <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-forest-ink/50">
          {resolvedSize} · {resolvedFormat}
        </p>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Placeholder: ${resolvedDescription}`}
      className={`flex ${aspectClass} flex-col items-center justify-center overflow-hidden rounded-2xl border border-frame p-4 text-center sm:p-6 ${className}`}
      style={{
        backgroundImage:
          'repeating-linear-gradient(135deg, rgba(255,255,255,0.035) 0, rgba(255,255,255,0.035) 1px, transparent 1px, transparent 14px), linear-gradient(160deg, rgba(18,51,36,0.92) 0%, rgba(6,21,14,0.96) 100%)',
      }}
    >
      <ImagePlus size={22} className="mb-2 text-frame-strong" aria-hidden="true" />
      <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-frame-strong">
        {slotId || 'Image Slot'}
      </span>
      <p className="mt-2 max-w-xs text-xs leading-snug text-offwhite sm:text-sm">
        {resolvedDescription}
      </p>
      <p className="mt-2 break-words font-mono text-[10px] text-sage">
        {resolvedFilename}
      </p>
      <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-sage/80">
        {resolvedSize} · {resolvedFormat}
      </p>
    </div>
  );
}
