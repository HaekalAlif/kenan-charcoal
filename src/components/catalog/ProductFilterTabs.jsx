import React from 'react';

const LABELS = {
  All: 'All',
  'Shisha & Hookah': 'Shisha',
  'BBQ & Wood': 'BBQ & Wood',
  Industrial: 'Industrial',
  'Fresh Coconut': 'Fresh Coconut',
};

export default function ProductFilterTabs({ categories, selectedCategory, onSelectCategory }) {
  return (
    <div role="group" aria-label="Filter products by category" className="flex flex-wrap gap-2">
      {categories.map((category) => {
        const active = selectedCategory === category;
        return (
          <button
            key={category}
            type="button"
            aria-pressed={active}
            onClick={() => onSelectCategory(category)}
            className={`rounded-[3px] border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
              active
                ? 'border-white bg-white text-forest-deep'
                : 'border-white/20 text-sage hover:border-white/50 hover:text-white'
            }`}
          >
            {LABELS[category] || category}
          </button>
        );
      })}
    </div>
  );
}
