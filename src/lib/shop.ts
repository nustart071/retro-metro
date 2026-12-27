// Pages get all product data from here. To connect Shopify, replace the bodies
// of these functions with Storefront API queries and keep the return types.
import { collections, products, type Collection, type Money, type Product } from '../data/products';

export type { Collection, Money, Product };

export async function getProducts(): Promise<Product[]> {
  return products;
}

export async function getCollections(): Promise<Collection[]> {
  return collections;
}

export function formatMoney({ amount, currencyCode }: Money): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: currencyCode }).format(Number(amount));
}

/** Prefix an internal path with the site's base path. */
export function url(path = ''): string {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}
