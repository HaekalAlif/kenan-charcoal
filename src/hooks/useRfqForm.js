import { useState } from 'react';
import { packagingTiers } from '../data/packaging';
import { products } from '../data/products';

/**
 * Custom hook to manage RFQ form state.
 * @returns {Object}
 */
export function useRfqForm() {
  const [rfqForm, setRfqForm] = useState({
    productName: products[0].name,
    size: products[0].sizes[0] || "",
    packaging: packagingTiers[0].rfqOption,
    volume: "1 × 20\" FCL Container (18 Tons)",
    incoterm: "FOB Tanjung Perak, Surabaya",
    destination: "",
    company: "",
    name: "",
    email: "",
    phone: "",
    notes: ""
  });

  const updateField = (field, value) => {
    setRfqForm(prev => ({ ...prev, [field]: value }));
  };

  const setProduct = (product) => {
    setRfqForm(prev => ({
      ...prev,
      productName: product.name,
      size: product.sizes[0] || ""
    }));
  };

  return { rfqForm, updateField, setProduct };
}
