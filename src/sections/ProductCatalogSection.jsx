import React, { useState } from 'react';
import Container from '../components/layout/Container';
import ForestBackdrop from '../components/ui/ForestBackdrop';
import ProductCard from '../components/catalog/ProductCard';
import ProductDirectoryBar from '../components/catalog/ProductDirectoryBar';
import ProductShowcaseBand from '../components/catalog/ProductShowcaseBand';

export default function ProductCatalogSection({
  products,
  allProducts,
  categories,
  selectedCategory,
  onSelectCategory,
  onOpenSpec,
  onRequestQuote,
}) {
  const [viewMode, setViewMode] = useState('deck');

  const handleJump = (product) => {
    const isVisible =
      selectedCategory === 'All' || product.category === selectedCategory;

    if (!isVisible) {
      onSelectCategory('All');
    }

    window.setTimeout(
      () => {
        document
          .getElementById(`product-${product.id}`)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      },
      isVisible ? 0 : 80,
    );
  };

  return (
    <section
      id="catalog"
      aria-label="Product catalog"
      className="relative scroll-mt-20 overflow-hidden bg-forest"
    >
      <ForestBackdrop variant="subtle" />

      <div className="relative z-10 border-b border-white/10 py-16 sm:py-20 lg:py-24">
        <Container>
          <ProductDirectoryBar
            products={allProducts}
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={onSelectCategory}
            onSelectProduct={handleJump}
            onQuickSpec={onOpenSpec}
            viewMode={viewMode}
            onChangeView={setViewMode}
          />
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-sage">
            Select an index entry to jump straight to its catalog band, or open the quick
            spec view to compare key figures. Deck View follows the printed catalog
            photography patterns.
          </p>
        </Container>
      </div>

      {viewMode === 'deck' ? (
        <div className="relative z-10">
          {products.map((product) => (
            <ProductShowcaseBand
              key={product.id}
              product={product}
              onOpenSpec={() => onOpenSpec(product)}
              onRequestQuote={() => onRequestQuote(product)}
            />
          ))}
        </div>
      ) : (
        <div className="relative z-10 py-12 lg:py-16">
          <Container>
            {products.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {products.map((product) => (
                  <div
                    key={product.id}
                    id={`product-${product.id}`}
                    className="scroll-mt-24"
                  >
                    <ProductCard
                      product={product}
                      onViewSpec={() => onOpenSpec(product)}
                      onRequestQuote={() => onRequestQuote(product)}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <p className="rounded-2xl border border-white/15 bg-forest-canopy p-6 text-sm text-sage">
                No products match this category.
              </p>
            )}
          </Container>
        </div>
      )}
    </section>
  );
}
