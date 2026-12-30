import React from 'react';
import { ArrowDownRight, FileText } from 'lucide-react';
import ProductFilterTabs from './ProductFilterTabs';

const VIEW_MODES = [
  { id: 'deck', label: 'Deck View' },
  { id: 'grid', label: 'Compact Grid' },
];

export default function ProductDirectoryBar({
  products,
  categories,
  selectedCategory,
  onSelectCategory,
  onSelectProduct,
  onQuickSpec,
  viewMode,
  onChangeView,
}) {
  return (
    <div>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-frame-strong">
            01 — 07 · Product Index
          </span>
          <h2 className="mt-2 font-display text-5xl font-semibold uppercase leading-[0.9] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Our Products
          </h2>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center lg:justify-end">
          <ProductFilterTabs
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={onSelectCategory}
          />

          <div
            role="group"
            aria-label="Catalog view mode"
            className="inline-flex self-start rounded-[3px] border border-white/20 p-0.5 sm:self-auto"
          >
            {VIEW_MODES.map((mode) => {
              const active = viewMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChangeView(mode.id)}
                  className={`rounded-[2px] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                    active ? 'bg-white text-forest-deep' : 'text-sage hover:text-white'
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <ol className="mt-8 grid grid-cols-1 border-t border-white/10 md:grid-cols-2 md:gap-x-12">
        {products.map((product) => {
          const dimmed =
            selectedCategory !== 'All' && product.category !== selectedCategory;
          return (
            <li key={product.id} className="border-b border-white/10">
              <div className={`flex items-center gap-2 ${dimmed ? 'opacity-45' : ''}`}>
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="group flex flex-1 items-center gap-4 py-3.5 text-left"
                >
                  <span className="font-mono text-xs tabular-nums text-frame-strong">
                    {product.number}
                  </span>
                  <span className="flex-1">
                    <span className="block font-display text-xl uppercase tracking-wide text-white transition-colors group-hover:text-frame-strong sm:text-2xl">
                      {product.name}
                    </span>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-sage">
                      {product.category}
                    </span>
                  </span>
                  <ArrowDownRight
                    size={16}
                    aria-hidden="true"
                    className="text-sage transition-colors group-hover:text-white"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => onQuickSpec(product)}
                  aria-label={`Quick spec view for ${product.name}`}
                  title="Compare / Quick Spec View"
                  className="rounded-[3px] border border-white/15 p-2 text-sage transition-colors hover:border-frame-strong hover:text-white"
                >
                  <FileText size={15} aria-hidden="true" />
                </button>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
