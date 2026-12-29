import React, { useState } from 'react';
import { siteConfig } from './config/siteConfig';
import { products, categories, processSteps, packagingTiers, tradeTerms } from './data/products';
import { generateMailtoLink, generateWhatsAppLink } from './utils/rfqHelper';
import { 
  ShieldCheck, 
  Package, 
  Layers, 
  FileText, 
  Mail, 
  Phone, 
  Globe, 
  MapPin, 
  ArrowRight, 
  CheckCircle2, 
  X, 
  ExternalLink, 
  Copy, 
  Check, 
  Menu, 
  ChevronRight,
  Anchor,
  Factory
} from 'lucide-react';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeModalProduct, setActiveModalProduct] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  // RFQ Form State
  const [rfqForm, setRfqForm] = useState({
    productName: products[0].name,
    size: products[0].sizes[0] || "",
    packaging: "Full OEM (Inner Box + Master Carton)",
    volume: "1 × 20\" FCL Container (18 Tons)",
    incoterm: "FOB Tanjung Perak, Surabaya",
    destination: "",
    company: "",
    name: "",
    email: "",
    phone: "",
    notes: ""
  });

  const filteredProducts = selectedCategory === "All" 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const handleProductSelectForRfq = (prod) => {
    setRfqForm(prev => ({
      ...prev,
      productName: prod.name,
      size: prod.sizes[0] || ""
    }));
    const rfqElement = document.getElementById("rfq-builder");
    if (rfqElement) {
      rfqElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopySummary = () => {
    const summaryText = 
      `B2B RFQ INQUIRY - KENAN CHARCOAL INDONESIA\n` +
      `Company: ${rfqForm.company || 'N/A'}\n` +
      `Contact: ${rfqForm.name || 'N/A'} (${rfqForm.email})\n` +
      `Product: ${rfqForm.productName}\n` +
      `Size/Variant: ${rfqForm.size}\n` +
      `Packaging: ${rfqForm.packaging}\n` +
      `Volume: ${rfqForm.volume}\n` +
      `Incoterms: ${rfqForm.incoterm} | Destination: ${rfqForm.destination || 'N/A'}\n` +
      `Notes: ${rfqForm.notes || 'None'}`;
    
    navigator.clipboard.writeText(summaryText);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 3000);
  };

  return (
    <div className="min-h-screen bg-charcoal-darker text-parchment font-sans selection:bg-bronze selection:text-charcoal-darker">
      
      {/* TOP BAR / HEADER */}
      <header className="sticky top-0 z-40 bg-charcoal-dark/95 backdrop-blur border-b border-bronze/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded bg-charcoal-darker border border-bronze flex items-center justify-center font-bold text-bronze text-xl tracking-wider">
              KCI
            </div>
            <div>
              <span className="font-bold text-lg tracking-wide text-parchment block leading-tight">Kenan Charcoal Indonesia</span>
              <span className="text-xs text-bronze/90 font-mono tracking-widest uppercase">PT Kenan Mandiri International</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide">
            <a href="#catalog" className="text-parchment/80 hover:text-bronze transition-colors">Products</a>
            <a href="#oem" className="text-parchment/80 hover:text-bronze transition-colors">OEM & Packaging</a>
            <a href="#process" className="text-parchment/80 hover:text-bronze transition-colors">9-Step QC</a>
            <a href="#trade" className="text-parchment/80 hover:text-bronze transition-colors">Trade Terms</a>
            <a href="#rfq-builder" className="bg-bronze text-charcoal-darker px-4 py-2 rounded font-bold hover:bg-bronze/90 transition-colors">
              Request Quote
            </a>
          </nav>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-parchment hover:text-bronze p-2"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-charcoal-dark border-b border-bronze/20 px-4 pt-2 pb-6 space-y-3 font-medium">
            <a href="#catalog" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-parchment/90 hover:text-bronze">Products</a>
            <a href="#oem" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-parchment/90 hover:text-bronze">OEM & Packaging</a>
            <a href="#process" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-parchment/90 hover:text-bronze">9-Step QC</a>
            <a href="#trade" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-parchment/90 hover:text-bronze">Trade Terms</a>
            <a href="#rfq-builder" onClick={() => setMobileMenuOpen(false)} className="block text-center bg-bronze text-charcoal-darker py-2 rounded font-bold mt-2">
              Request Quote
            </a>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-16 pb-24 lg:pt-24 lg:pb-32 border-b border-bronze/10">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 border border-bronze/40 bg-charcoal-dark px-3.5 py-1.5 rounded text-xs font-mono uppercase tracking-widest text-bronze mb-6 shadow-sm">
              <ShieldCheck size={14} className="text-bronze" />
              <span>PT Kenan Mandiri International • Export Supplier & Sourcing Partner</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-parchment mb-6 leading-[1.1]">
              Export-Grade Indonesian Charcoal &amp; Commodity Sourcing
            </h1>
            
            <p className="text-lg sm:text-xl text-parchment/80 mb-8 leading-relaxed font-normal">
              Connecting global importers with certified Indonesian coconut charcoal briquettes, activated carbon, and agricultural commodities. Backed by strict quality control, transparent supply chains, and up to <strong className="text-bronze font-semibold">100 Tons/Month</strong> capacity.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a 
                href="#catalog" 
                className="bg-bronze text-charcoal-darker px-8 py-3.5 rounded font-bold hover:bg-bronze/90 transition-colors text-center flex items-center justify-center space-x-2 shadow-lg"
              >
                <span>Explore 7 Product Lines</span>
                <ArrowRight size={18} />
              </a>
              <a 
                href="#rfq-builder" 
                className="border border-bronze/40 bg-charcoal-dark/50 text-parchment px-8 py-3.5 rounded font-bold hover:bg-charcoal-dark hover:border-bronze transition-colors text-center"
              >
                Send Smart RFQ Inquiry
              </a>
            </div>

            {/* Trust Anchors Grid */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-bronze/20 text-xs font-mono tracking-wider">
              <div className="bg-charcoal-dark/60 p-3.5 rounded border border-bronze/10">
                <span className="text-bronze block font-bold mb-1">SUPPLY CAPACITY</span>
                <span className="text-parchment font-semibold text-sm">100 Tons / Month</span>
              </div>
              <div className="bg-charcoal-dark/60 p-3.5 rounded border border-bronze/10">
                <span className="text-bronze block font-bold mb-1">ACTIVATED CARBON</span>
                <span className="text-parchment font-semibold text-sm">1210.55 mg/g Iodine</span>
              </div>
              <div className="bg-charcoal-dark/60 p-3.5 rounded border border-bronze/10">
                <span className="text-bronze block font-bold mb-1">MIN. ORDER (MOQ)</span>
                <span className="text-parchment font-semibold text-sm">1 × 20" FCL (18 Tons)</span>
              </div>
              <div className="bg-charcoal-dark/60 p-3.5 rounded border border-bronze/10">
                <span className="text-bronze block font-bold mb-1">SHIPPING PORTS</span>
                <span className="text-parchment font-semibold text-sm">FOB Surabaya / CIF</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CATALOG SECTION */}
      <section id="catalog" className="py-20 lg:py-28 bg-charcoal-dark/30 border-b border-bronze/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-bronze font-mono text-xs uppercase tracking-widest block mb-2">Digital Product Catalog</span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-parchment">
                Export Commodity Portfolio
              </h2>
            </div>
            <p className="text-parchment/70 max-w-md mt-4 md:mt-0 text-sm">
              Explore 7 certified product lines designed for shisha lounges, barbecue distributors, water treatment plants, and international wholesalers.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                  selectedCategory === cat 
                    ? 'bg-bronze text-charcoal-darker font-bold' 
                    : 'bg-charcoal-dark text-parchment/80 border border-bronze/20 hover:border-bronze/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <div 
                key={product.id} 
                className="bg-charcoal-dark border border-bronze/20 rounded-lg p-6 flex flex-col justify-between hover:border-bronze/60 transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono px-2.5 py-1 rounded bg-charcoal-darker text-bronze border border-bronze/30">
                      {product.category}
                    </span>
                    {product.hsCode && (
                      <span className="text-xs font-mono text-parchment/50">
                        HS: {product.hsCode}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-parchment mb-2 group-hover:text-bronze transition-colors">
                    {product.name}
                  </h3>
                  
                  <p className="text-parchment/70 text-sm mb-6 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Specs Table Preview */}
                  <div className="bg-charcoal-darker/70 rounded p-3 mb-6 space-y-1.5 border border-bronze/10 font-mono text-xs">
                    {product.specs.slice(0, 3).map((spec, idx) => (
                      <div key={idx} className="flex justify-between py-1 border-b border-bronze/5 last:border-0">
                        <span className="text-parchment/60">{spec.label}:</span>
                        <span className="text-parchment font-semibold tabular-nums">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-bronze/10">
                  <button
                    onClick={() => setActiveModalProduct(product)}
                    className="flex-1 bg-charcoal-darker border border-bronze/40 text-parchment py-2.5 rounded text-sm font-bold hover:bg-bronze hover:text-charcoal-darker transition-colors text-center"
                  >
                    View Spec Sheet
                  </button>
                  <button
                    onClick={() => handleProductSelectForRfq(product)}
                    className="bg-bronze text-charcoal-darker px-4 py-2.5 rounded text-sm font-bold hover:bg-bronze/90 transition-colors"
                    title="Request Quote for this product"
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* OEM & PACKAGING SHOWCASE */}
      <section id="oem" className="py-20 lg:py-28 border-b border-bronze/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <span className="text-bronze font-mono text-xs uppercase tracking-widest block mb-2">Customization &amp; Logistics</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-parchment mb-4">
              OEM / Private Label &amp; Packaging Tiers
            </h2>
            <p className="text-parchment/70 text-base leading-relaxed">
              We offer full OEM support starting from inner retail boxes custom-printed with your brand identity to heavy-duty master cartons and bulk industrial woven bags.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packagingTiers.map((tier, idx) => (
              <div key={idx} className="bg-charcoal-dark p-6 rounded-lg border border-bronze/20 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded bg-charcoal-darker border border-bronze/40 flex items-center justify-center font-mono font-bold text-bronze mb-4">
                    0{idx + 1}
                  </div>
                  <h3 className="text-lg font-bold text-parchment mb-3">{tier.tier}</h3>
                  <p className="text-sm text-parchment/70 leading-relaxed">{tier.description}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-bronze/10 text-xs font-mono text-bronze">
                  Export Ready Standard
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9-STEP QUALITY & PRODUCTION PROCESS */}
      <section id="process" className="py-20 lg:py-28 bg-charcoal-dark/30 border-b border-bronze/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <span className="text-bronze font-mono text-xs uppercase tracking-widest block mb-2">Rigorous Quality Assurance</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-parchment mb-4">
              9-Stage Production &amp; QC Workflow
            </h2>
            <p className="text-parchment/70 text-base leading-relaxed">
              From raw material selection at sustainable sources to final container sealing, every batch undergoes stringent laboratory inspection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6">
            {processSteps.map((step) => (
              <div key={step.step} className="bg-charcoal-dark p-6 rounded-lg border border-bronze/20 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs px-2.5 py-1 rounded bg-charcoal-darker text-bronze border border-bronze/30">
                      Stage 0{step.step}
                    </span>
                    <CheckCircle2 size={18} className="text-bronze/60" />
                  </div>
                  <h3 className="text-lg font-bold text-parchment mb-2">{step.title}</h3>
                  <p className="text-sm text-parchment/70 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRADE TERMS & CONTAINER OVERVIEW */}
      <section id="trade" className="py-20 lg:py-28 border-b border-bronze/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <span className="text-bronze font-mono text-xs uppercase tracking-widest block mb-2">Global Export Standards</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-parchment mb-4">
              Trade Terms &amp; Container Logistics
            </h2>
            <p className="text-parchment/70 text-base leading-relaxed">
              Transparent B2B trading framework designed for international distributors and procurement teams.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-charcoal-dark p-8 rounded-lg border border-bronze/20 space-y-6">
              <div className="flex items-center space-x-3 text-bronze border-b border-bronze/20 pb-4">
                <Anchor size={24} />
                <h3 className="text-xl font-bold text-parchment">Container Specifications &amp; MOQ</h3>
              </div>
              <ul className="space-y-4 font-mono text-sm">
                <li className="flex justify-between py-2 border-b border-bronze/10">
                  <span className="text-parchment/60">Minimum Order Quantity:</span>
                  <span className="text-parchment font-semibold text-right">{tradeTerms.moq}</span>
                </li>
                <li className="flex justify-between py-2 border-b border-bronze/10">
                  <span className="text-parchment/60">Monthly Supply Capacity:</span>
                  <span className="text-bronze font-semibold text-right">{tradeTerms.capacity}</span>
                </li>
                <li className="flex justify-between py-2 border-b border-bronze/10">
                  <span className="text-parchment/60">Standard Port of Loading:</span>
                  <span className="text-parchment font-semibold text-right">Tanjung Perak, Surabaya, Indonesia</span>
                </li>
                <li className="flex justify-between py-2">
                  <span className="text-parchment/60">Production Lead Time:</span>
                  <span className="text-parchment font-semibold text-right">{tradeTerms.leadTime}</span>
                </li>
              </ul>
            </div>

            <div className="bg-charcoal-dark p-8 rounded-lg border border-bronze/20 space-y-6">
              <div className="flex items-center space-x-3 text-bronze border-b border-bronze/20 pb-4">
                <Factory size={24} />
                <h3 className="text-xl font-bold text-parchment">Incoterms &amp; Payment Terms</h3>
              </div>
              <div className="space-y-4 text-sm text-parchment/80 leading-relaxed">
                <div>
                  <strong className="text-bronze block font-mono mb-1">INCOTERMS 2020:</strong>
                  <p>{tradeTerms.incoterms}</p>
                </div>
                <div>
                  <strong className="text-bronze block font-mono mb-1">PAYMENT METHOD:</strong>
                  <p>{tradeTerms.payment}</p>
                </div>
                <div>
                  <strong className="text-bronze block font-mono mb-1">CORPORATE ENTITY:</strong>
                  <p>{siteConfig.companyName} ({siteConfig.brandName})</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SMART RFQ BUILDER SECTION */}
      <section id="rfq-builder" className="py-20 lg:py-28 bg-charcoal-dark/40 border-b border-bronze/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-bronze font-mono text-xs uppercase tracking-widest block mb-2">Direct B2B Inquiry</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-parchment mb-4">
              Smart RFQ (Request for Quotation) Builder
            </h2>
            <p className="text-parchment/70 text-base leading-relaxed">
              Configure your container order details below. Submit instantly via WhatsApp Business or Professional Email, or copy the formatted summary.
            </p>
          </div>

          <div className="bg-charcoal-dark p-8 sm:p-10 rounded-xl border border-bronze/30 shadow-2xl">
            <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-bronze mb-2">Select Product</label>
                  <select 
                    value={rfqForm.productName}
                    onChange={(e) => {
                      const selected = products.find(p => p.name === e.target.value);
                      setRfqForm(prev => ({
                        ...prev,
                        productName: e.target.value,
                        size: selected?.sizes[0] || ""
                      }));
                    }}
                    className="w-full bg-charcoal-darker border border-bronze/30 rounded px-4 py-3 text-parchment focus:outline-none focus:border-bronze font-medium text-sm"
                  >
                    {products.map(p => (
                      <option key={p.id} value={p.name}>{p.name} ({p.category})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-bronze mb-2">Size / Variant</label>
                  <select 
                    value={rfqForm.size}
                    onChange={(e) => setRfqForm(prev => ({ ...prev, size: e.target.value }))}
                    className="w-full bg-charcoal-darker border border-bronze/30 rounded px-4 py-3 text-parchment focus:outline-none focus:border-bronze font-medium text-sm"
                  >
                    {products.find(p => p.name === rfqForm.productName)?.sizes.map((s, idx) => (
                      <option key={idx} value={s}>{s}</option>
                    )) || <option value="Standard Export Specification">Standard Export Specification</option>}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-bronze mb-2">Packaging Option</label>
                  <select 
                    value={rfqForm.packaging}
                    onChange={(e) => setRfqForm(prev => ({ ...prev, packaging: e.target.value }))}
                    className="w-full bg-charcoal-darker border border-bronze/30 rounded px-4 py-3 text-parchment focus:outline-none focus:border-bronze font-medium text-sm"
                  >
                    <option value="Full OEM (Custom Inner Box + Master Carton)">Full OEM (Custom Inner Box + Master Carton)</option>
                    <option value="Bulk Packaging (Plastic Bundles in Master Carton)">Bulk Packaging (Plastic Bundles in Master Carton)</option>
                    <option value="Bulk Loose Packaging (Direct in Master Carton)">Bulk Loose Packaging (Direct in Master Carton)</option>
                    <option value="Woven Bag (PP Bag for Industrial)">Woven Bag (PP Bag for Industrial)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-bronze mb-2">Estimated Volume</label>
                  <select 
                    value={rfqForm.volume}
                    onChange={(e) => setRfqForm(prev => ({ ...prev, volume: e.target.value }))}
                    className="w-full bg-charcoal-darker border border-bronze/30 rounded px-4 py-3 text-parchment focus:outline-none focus:border-bronze font-medium text-sm"
                  >
                    <option value='1 × 20" FCL Container (18 Tons)'>1 × 20" FCL Container (18 Tons)</option>
                    <option value='1 × 40" FCL Container (26 Tons)'>1 × 40" FCL Container (26 Tons)</option>
                    <option value="Multiple Containers / Long-Term Supply">Multiple Containers / Long-Term Supply (100 Tons/Mo)</option>
                    <option value="Sample Order Request">Sample Order Request</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-bronze mb-2">Incoterm &amp; Port</label>
                  <select 
                    value={rfqForm.incoterm}
                    onChange={(e) => setRfqForm(prev => ({ ...prev, incoterm: e.target.value }))}
                    className="w-full bg-charcoal-darker border border-bronze/30 rounded px-4 py-3 text-parchment focus:outline-none focus:border-bronze font-medium text-sm"
                  >
                    <option value="FOB Tanjung Perak, Surabaya">FOB Tanjung Perak, Surabaya</option>
                    <option value="CIF (Cost, Insurance & Freight)">CIF (Cost, Insurance & Freight)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-bronze/10">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-bronze mb-2">Company Name *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g., Global Shisha Distribution LLC"
                    value={rfqForm.company}
                    onChange={(e) => setRfqForm(prev => ({ ...prev, company: e.target.value }))}
                    className="w-full bg-charcoal-darker border border-bronze/30 rounded px-4 py-3 text-parchment focus:outline-none focus:border-bronze font-medium text-sm placeholder:text-parchment/30"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-bronze mb-2">Contact Name *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g., Mr. Alexander Vance"
                    value={rfqForm.name}
                    onChange={(e) => setRfqForm(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full bg-charcoal-darker border border-bronze/30 rounded px-4 py-3 text-parchment focus:outline-none focus:border-bronze font-medium text-sm placeholder:text-parchment/30"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-bronze mb-2">Professional Email *</label>
                  <input 
                    type="email" 
                    required
                    placeholder="alexander@globalshisha.com"
                    value={rfqForm.email}
                    onChange={(e) => setRfqForm(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full bg-charcoal-darker border border-bronze/30 rounded px-4 py-3 text-parchment focus:outline-none focus:border-bronze font-medium text-sm placeholder:text-parchment/30"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-bronze mb-2">WhatsApp / Phone Number</label>
                  <input 
                    type="text" 
                    placeholder="+1 (555) 019-2834"
                    value={rfqForm.phone}
                    onChange={(e) => setRfqForm(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full bg-charcoal-darker border border-bronze/30 rounded px-4 py-3 text-parchment focus:outline-none focus:border-bronze font-medium text-sm placeholder:text-parchment/30"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-bronze mb-2">Destination Port / Country &amp; Special Requirements</label>
                <textarea 
                  rows="3"
                  placeholder="Destination Port (e.g. Port of Rotterdam, Netherlands) or specific packaging requirements..."
                  value={rfqForm.destination}
                  onChange={(e) => setRfqForm(prev => ({ ...prev, destination: e.target.value }))}
                  className="w-full bg-charcoal-darker border border-bronze/30 rounded px-4 py-3 text-parchment focus:outline-none focus:border-bronze font-medium text-sm placeholder:text-parchment/30"
                ></textarea>
              </div>

              {/* ACTION SUBMIT BUTTONS */}
              <div className="pt-6 border-t border-bronze/20 flex flex-col sm:flex-row items-center gap-4">
                <a 
                  href={generateWhatsAppLink(rfqForm, siteConfig.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:flex-1 bg-[#25D366] hover:bg-[#20ba5a] text-charcoal-darker font-bold py-4 px-6 rounded text-center transition-colors flex items-center justify-center space-x-2 shadow-lg"
                >
                  <span>Send RFQ via WhatsApp</span>
                  <ExternalLink size={18} />
                </a>

                <a 
                  href={generateMailtoLink(rfqForm, siteConfig.email)}
                  className="w-full sm:flex-1 bg-bronze hover:bg-bronze/90 text-charcoal-darker font-bold py-4 px-6 rounded text-center transition-colors flex items-center justify-center space-x-2 shadow-lg"
                >
                  <Mail size={18} />
                  <span>Send RFQ via Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="w-full sm:w-auto bg-charcoal-darker border border-bronze/40 hover:border-bronze text-parchment font-bold py-4 px-6 rounded transition-colors flex items-center justify-center space-x-2"
                >
                  {copiedSummary ? <Check size={18} className="text-bronze" /> : <Copy size={18} />}
                  <span>{copiedSummary ? "Copied Summary!" : "Copy Summary"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-charcoal-darker py-16 border-t border-bronze/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded bg-charcoal-dark border border-bronze flex items-center justify-center font-bold text-bronze text-xl tracking-wider">
                KCI
              </div>
              <div>
                <span className="font-bold text-lg tracking-wide text-parchment block leading-tight">{siteConfig.brandName}</span>
                <span className="text-xs text-bronze font-mono tracking-widest uppercase">{siteConfig.companyName}</span>
              </div>
            </div>
            <p className="text-sm text-parchment/70 max-w-sm leading-relaxed">
              {siteConfig.tagline}. Delivering premium Indonesian coconut charcoal briquettes, activated carbon, and agricultural commodities with uncompromised export standards.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-bronze mb-4">Direct Contact</h4>
            <ul className="space-y-3 text-sm text-parchment/80">
              <li className="flex items-center space-x-2">
                <Mail size={16} className="text-bronze flex-shrink-0" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-bronze transition-colors">{siteConfig.email}</a>
              </li>
              <li className="flex items-center space-x-2">
                <Globe size={16} className="text-bronze flex-shrink-0" />
                <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-bronze transition-colors">{siteConfig.instagram}</a>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin size={16} className="text-bronze flex-shrink-0" />
                <span>{siteConfig.address}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-bronze mb-4">Export Standards</h4>
            <ul className="space-y-2 text-xs font-mono text-parchment/60">
              <li>• Capacity: 100 Tons / Month</li>
              <li>• MOQ: 20" FCL (18 Tons)</li>
              <li>• Incoterms: FOB Surabaya / CIF</li>
              <li>• Payment: T/T Secure Wire</li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-bronze/10 flex flex-col sm:flex-row justify-between items-center text-xs text-parchment/50 font-mono">
          <p>© {new Date().getFullYear()} {siteConfig.companyName}. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">Industrial Export Editorial Design Standard</p>
        </div>
      </footer>

      {/* SPEC SHEET MODAL */}
      {activeModalProduct && (
        <div className="fixed inset-0 z-50 bg-charcoal-darker/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-charcoal-dark border border-bronze/40 rounded-xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <button 
              onClick={() => setActiveModalProduct(null)}
              className="absolute top-6 right-6 text-parchment/60 hover:text-bronze p-1"
              aria-label="Close modal"
            >
              <X size={24} />
            </button>

            <span className="text-xs font-mono px-3 py-1 rounded bg-charcoal-darker text-bronze border border-bronze/30 inline-block mb-3">
              {activeModalProduct.category} {activeModalProduct.hsCode ? `• HS Code: ${activeModalProduct.hsCode}` : ''}
            </span>

            <h3 className="text-2xl font-bold text-parchment mb-3">{activeModalProduct.name}</h3>
            <p className="text-parchment/70 text-sm mb-6 leading-relaxed">{activeModalProduct.description}</p>

            <div className="space-y-4 mb-8">
              <h4 className="font-mono text-xs uppercase tracking-widest text-bronze border-b border-bronze/20 pb-2">Technical Specifications</h4>
              <div className="bg-charcoal-darker rounded-lg p-4 border border-bronze/10 space-y-2 font-mono text-sm">
                {activeModalProduct.specs.map((spec, idx) => (
                  <div key={idx} className="flex justify-between py-1.5 border-b border-bronze/5 last:border-0">
                    <span className="text-parchment/60">{spec.label}:</span>
                    <span className="text-parchment font-semibold tabular-nums">{spec.value}</span>
                  </div>
                ))}
              </div>

              <h4 className="font-mono text-xs uppercase tracking-widest text-bronze border-b border-bronze/20 pb-2 pt-2">Available Sizes &amp; Packaging</h4>
              <div className="bg-charcoal-darker rounded-lg p-4 border border-bronze/10 space-y-2 text-sm">
                <div className="mb-2">
                  <span className="text-xs font-mono text-bronze block mb-1">SIZES / VARIANTS:</span>
                  <ul className="list-disc list-inside text-parchment/80 font-mono text-xs space-y-1">
                    {activeModalProduct.sizes.map((sz, idx) => (
                      <li key={idx}>{sz}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="text-xs font-mono text-bronze block mb-1">PACKAGING:</span>
                  <p className="text-parchment/80 text-xs font-mono">{activeModalProduct.packaging}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button 
                onClick={() => {
                  handleProductSelectForRfq(activeModalProduct);
                  setActiveModalProduct(null);
                }}
                className="flex-1 bg-bronze text-charcoal-darker font-bold py-3 rounded hover:bg-bronze/90 transition-colors text-center text-sm"
              >
                Request Quote for This Product
              </button>
              <button 
                onClick={() => setActiveModalProduct(null)}
                className="bg-charcoal-darker border border-bronze/30 text-parchment font-bold py-3 px-6 rounded hover:border-bronze transition-colors text-sm"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
