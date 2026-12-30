import React from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import ProductCatalogSection from './sections/ProductCatalogSection';
import PackagingSection from './sections/PackagingSection';
import ProcessSection from './sections/ProcessSection';
import TradeTermsSection from './sections/TradeTermsSection';
import RfqSection from './sections/RfqSection';
import ProductSpecDrawer from './components/catalog/ProductSpecDrawer';
import { products, categories } from './data/products';
import { useProductFilter } from './hooks/useProductFilter';
import { useDisclosure } from './hooks/useDisclosure';
import { useRfqForm } from './hooks/useRfqForm';

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function App() {
  const { selectedCategory, setSelectedCategory } = useProductFilter();
  const { isOpen: isSpecOpen, onOpen: openSpec, onClose: closeSpec } = useDisclosure();
  const [activeProduct, setActiveProduct] = React.useState(null);
  const { rfqForm, updateField, setProduct } = useRfqForm();

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((product) => product.category === selectedCategory);

  const handleOpenSpec = (product) => {
    setActiveProduct(product);
    openSpec();
  };

  const handleRequestQuote = (product) => {
    setProduct(product);
    scrollToSection('rfq-builder');
  };

  const handleRequestQuoteFromDrawer = (product) => {
    handleRequestQuote(product);
    closeSpec();
  };

  const handleSelectPackaging = (packagingOption) => {
    updateField('packaging', packagingOption);
    scrollToSection('rfq-builder');
  };

  return (
    <div className="min-h-screen bg-forest-deep font-sans text-offwhite">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <ProductCatalogSection
          products={filteredProducts}
          allProducts={products}
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onOpenSpec={handleOpenSpec}
          onRequestQuote={handleRequestQuote}
        />
        <PackagingSection onSelectPackaging={handleSelectPackaging} />
        <ProcessSection />
        <TradeTermsSection />
        <RfqSection rfqForm={rfqForm} onUpdateField={updateField} />
      </main>

      <Footer />

      {activeProduct && isSpecOpen && (
        <ProductSpecDrawer
          product={activeProduct}
          isOpen={isSpecOpen}
          onClose={closeSpec}
          onRequestQuote={handleRequestQuoteFromDrawer}
        />
      )}
    </div>
  );
}
