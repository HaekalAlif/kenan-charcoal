import React from 'react';
import { siteConfig } from '../../config/siteConfig';
import { getSlotSrc } from '../../config/imageSlots';

const LEAF_ANGLES = [-42, -21, 0, 21, 42];

const VARIANT_STYLE = {
  hero: {
    slotId: 'bg-forest-canopy',
    leafOpacity: 0.18,
    leafBlur: 'blur(3px)',
    sprigs: [
      { x: 1450, y: 30, rotate: 152, scale: 1.35 },
      { x: 1460, y: -20, rotate: 118, scale: 1.0 },
      { x: -60, y: 560, rotate: -34, scale: 1.3 },
      { x: -80, y: 840, rotate: -14, scale: 1.15 },
    ],
  },
  'left-canopy': {
    slotId: 'bg-forest-leaves-side',
    leafOpacity: 0.24,
    leafBlur: 'blur(2.5px)',
    sprigs: [
      { x: -80, y: 20, rotate: 18, scale: 1.35 },
      { x: -110, y: 380, rotate: -8, scale: 1.4 },
      { x: -90, y: 730, rotate: -30, scale: 1.25 },
      { x: 1460, y: 80, rotate: 156, scale: 0.95 },
    ],
  },
  subtle: {
    slotId: 'bg-forest-canopy',
    leafOpacity: 0.12,
    leafBlur: 'blur(4px)',
    sprigs: [
      { x: 1460, y: -30, rotate: 150, scale: 1.0 },
      { x: -70, y: 620, rotate: -28, scale: 0.95 },
    ],
  },
  closing: {
    slotId: 'bg-forest-leaves-side',
    leafOpacity: 0.18,
    leafBlur: 'blur(3px)',
    sprigs: [
      { x: -70, y: 840, rotate: -24, scale: 1.3 },
      { x: 1450, y: 900, rotate: 204, scale: 1.35 },
      { x: 1450, y: 10, rotate: 158, scale: 0.9 },
    ],
  },
};

function PalmSprig({ x, y, rotate = 0, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M0 0 C 120 -16 260 -10 420 12" fill="none" stroke="currentColor" strokeWidth="5" />
      {LEAF_ANGLES.map((angle, index) => {
        const offsetX = 70 + index * 72;
        const offsetY = -4 + index * 4;
        return (
          <path
            key={angle}
            d="M0 0 C 38 -40 96 -46 150 0 C 96 40 38 38 0 0 Z"
            transform={`translate(${offsetX} ${offsetY}) rotate(${angle})`}
          />
        );
      })}
    </g>
  );
}

/**
 * Layered tropical forest backdrop.
 * Uses a real photo when `src` is set (or when a background entry is filled in
 * siteConfig.backgrounds), otherwise renders soft vector palm silhouettes,
 * radial forest gradients, a vignette and fine grain.
 *
 * @param {Object} props
 * @param {string} [props.src] - Explicit background image URL
 * @param {'bg-forest-canopy'|'bg-forest-leaves-side'} [props.slotId]
 * @param {string} [props.filename] - Documentation filename for the slot
 * @param {'hero'|'left-canopy'|'subtle'|'closing'} [props.variant]
 * @param {number} [props.opacity] - Overrides photo opacity or leaf opacity
 */
export default function ForestBackdrop({
  src,
  slotId,
  filename,
  variant = 'subtle',
  opacity,
}) {
  const config = VARIANT_STYLE[variant] || VARIANT_STYLE.subtle;
  const resolvedSlot = slotId || config.slotId;
  const configured = siteConfig.backgrounds?.[resolvedSlot];
  const resolvedFilename = filename || configured?.filename;
  const resolvedSrc =
    src ||
    configured?.src ||
    getSlotSrc({ slotId: resolvedSlot, filename: resolvedFilename });
  const leafOpacity = opacity ?? config.leafOpacity;
  const photoOpacity = Math.min(0.65, opacity ?? 0.5);

  return (
    <div
      aria-hidden="true"
      data-backdrop-slot={resolvedSlot}
      data-backdrop-file={resolvedFilename}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Deep forest base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 95% at 85% 0%, rgba(30, 86, 56, 0.55) 0%, rgba(11, 34, 23, 0) 58%), radial-gradient(110% 90% at 8% 100%, rgba(9, 34, 22, 0.95) 0%, rgba(6, 21, 14, 0) 62%), linear-gradient(160deg, #06150E 0%, #0B2217 52%, #06150E 100%)',
        }}
      />

      {resolvedSrc ? (
        <img
          src={resolvedSrc}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={{ opacity: photoOpacity }}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <svg
          className="absolute inset-0 h-full w-full text-[#6FA784]"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="currentColor"
        >
          <g style={{ opacity: leafOpacity, filter: config.leafBlur }}>
            {config.sprigs.map((sprig, index) => (
              <PalmSprig key={index} {...sprig} />
            ))}
          </g>
        </svg>
      )}

      {variant === 'left-canopy' && (
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(11, 34, 23, 0.92) 0%, rgba(11, 34, 23, 0.55) 32%, rgba(6, 21, 14, 0) 68%)',
          }}
        />
      )}

      {/* Readability vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(6, 21, 14, 0) 40%, rgba(4, 14, 9, 0.62) 100%)',
        }}
      />

      {/* Fine grain */}
      <div className="grain-texture absolute inset-0 opacity-[0.035] mix-blend-overlay" />
    </div>
  );
}
