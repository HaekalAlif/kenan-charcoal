import { useState } from 'react';

/**
 * Custom hook to manage product filtering state.
 * @returns {Object}
 */
export function useProductFilter(initialCategory = "All") {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  return { selectedCategory, setSelectedCategory };
}
