import { Product } from '../types';
import { siteConfig } from '../config';

/**
 * Formats a numeric price into a localized currency string.
 */
export function formatPrice(price: number): string {
  const formatted = price.toFixed(2);
  return `${formatted} ${siteConfig.currency}`;
}

/**
 * Calculates the lowest starting price among all variants of a product.
 */
export function getStartingPrice(product: Product): number {
  if (!product.weights || product.weights.length === 0) {
    return 0;
  }
  return Math.min(...product.weights.map(w => w.price));
}
