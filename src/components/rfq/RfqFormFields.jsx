import React from 'react';
import { packagingTiers } from '../../data/packaging';
import { products } from '../../data/products';

const VOLUME_OPTIONS = [
  {
    value: '1 × 20" FCL Container (18 Tons)',
    label: '1 × 20" FCL Container (18 Tons)',
  },
  {
    value: '1 × 40" FCL Container (26 Tons)',
    label: '1 × 40" FCL Container (26 Tons)',
  },
  {
    value: 'Multiple Containers / Long-Term Supply',
    label: 'Multiple Containers / Long-Term Supply (100 Tons/Mo)',
  },
  {
    value: 'Sample Order Request',
    label: 'Sample Order Request',
  },
];

const INCOTERM_OPTIONS = [
  {
    value: 'FOB Tanjung Perak, Surabaya',
    label: 'FOB Tanjung Perak, Surabaya',
  },
  {
    value: 'CIF (Cost, Insurance & Freight)',
    label: 'CIF (Cost, Insurance & Freight)',
  },
];

const FIELD_CLASS =
  'w-full rounded-[3px] border border-white/15 bg-forest-deep/80 px-3.5 py-2.5 text-sm font-medium text-white transition-colors placeholder:text-sage/60 focus:border-frame-strong focus:outline-none [&>option]:bg-forest-deep [&>option]:text-white';

const LABEL_CLASS =
  'mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-sage';

export default function RfqFormFields({ rfqForm, onUpdateField }) {
  const selectedProduct =
    products.find((product) => product.name === rfqForm.productName) || products[0];
  const sizes = selectedProduct?.sizes || [];

  const handleProductChange = (event) => {
    const nextName = event.target.value;
    const nextProduct = products.find((product) => product.name === nextName);
    onUpdateField('productName', nextName);
    if (nextProduct?.sizes?.[0]) {
      onUpdateField('size', nextProduct.sizes[0]);
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="rfq-product" className={LABEL_CLASS}>
            Select Product
          </label>
          <select
            id="rfq-product"
            name="productName"
            value={rfqForm.productName}
            onChange={handleProductChange}
            className={FIELD_CLASS}
          >
            {products.map((product) => (
              <option key={product.id} value={product.name}>
                {product.name} ({product.category})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="rfq-size" className={LABEL_CLASS}>
            Size / Variant
          </label>
          <select
            id="rfq-size"
            name="size"
            value={rfqForm.size}
            onChange={(event) => onUpdateField('size', event.target.value)}
            className={FIELD_CLASS}
          >
            {sizes.length > 0 ? (
              sizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))
            ) : (
              <option value="Standard Export Specification">
                Standard Export Specification
              </option>
            )}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div>
          <label htmlFor="rfq-packaging" className={LABEL_CLASS}>
            Packaging Option
          </label>
          <select
            id="rfq-packaging"
            name="packaging"
            value={rfqForm.packaging}
            onChange={(event) => onUpdateField('packaging', event.target.value)}
            className={FIELD_CLASS}
          >
            {packagingTiers.map((tier) => (
              <option key={tier.id} value={tier.rfqOption}>
                {tier.rfqOption}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="rfq-volume" className={LABEL_CLASS}>
            Estimated Volume
          </label>
          <select
            id="rfq-volume"
            name="volume"
            value={rfqForm.volume}
            onChange={(event) => onUpdateField('volume', event.target.value)}
            className={FIELD_CLASS}
          >
            {VOLUME_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="rfq-incoterm" className={LABEL_CLASS}>
            Incoterm &amp; Port
          </label>
          <select
            id="rfq-incoterm"
            name="incoterm"
            value={rfqForm.incoterm}
            onChange={(event) => onUpdateField('incoterm', event.target.value)}
            className={FIELD_CLASS}
          >
            {INCOTERM_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 border-t border-white/10 pt-5 md:grid-cols-2">
        <div>
          <label htmlFor="rfq-company" className={LABEL_CLASS}>
            Company Name *
          </label>
          <input
            id="rfq-company"
            name="company"
            type="text"
            required
            placeholder="e.g., Global Shisha Distribution LLC"
            value={rfqForm.company}
            onChange={(event) => onUpdateField('company', event.target.value)}
            className={FIELD_CLASS}
          />
        </div>

        <div>
          <label htmlFor="rfq-name" className={LABEL_CLASS}>
            Contact Name *
          </label>
          <input
            id="rfq-name"
            name="name"
            type="text"
            required
            placeholder="e.g., Mr. Alexander Vance"
            value={rfqForm.name}
            onChange={(event) => onUpdateField('name', event.target.value)}
            className={FIELD_CLASS}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="rfq-email" className={LABEL_CLASS}>
            Professional Email *
          </label>
          <input
            id="rfq-email"
            name="email"
            type="email"
            required
            placeholder="alexander@globalshisha.com"
            value={rfqForm.email}
            onChange={(event) => onUpdateField('email', event.target.value)}
            className={FIELD_CLASS}
          />
        </div>

        <div>
          <label htmlFor="rfq-phone" className={LABEL_CLASS}>
            WhatsApp / Phone Number
          </label>
          <input
            id="rfq-phone"
            name="phone"
            type="text"
            placeholder="+1 (555) 019-2834"
            value={rfqForm.phone}
            onChange={(event) => onUpdateField('phone', event.target.value)}
            className={FIELD_CLASS}
          />
        </div>
      </div>

      <div>
        <label htmlFor="rfq-destination" className={LABEL_CLASS}>
          Destination Port / Country &amp; Special Requirements
        </label>
        <textarea
          id="rfq-destination"
          name="destination"
          rows="3"
          placeholder="Destination Port (e.g. Port of Rotterdam, Netherlands) or specific packaging requirements..."
          value={rfqForm.destination}
          onChange={(event) => onUpdateField('destination', event.target.value)}
          className={FIELD_CLASS}
        />
      </div>
    </>
  );
}
