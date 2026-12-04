import { SOLAR_PRODUCTS } from "./products-solar";
import { POWER_AND_RENEWABLE_PRODUCTS } from "./products-power";
import { BESS_PRODUCTS } from "./products-bess";
import { Product } from "./types";

export const ALL_PRODUCTS: Product[] = [
  ...SOLAR_PRODUCTS,
  ...POWER_AND_RENEWABLE_PRODUCTS,
  ...BESS_PRODUCTS,
];

export function getProductBySlug(slug: string): Product | undefined {
  return ALL_PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return ALL_PRODUCTS.filter((p) => p.categorySlug === categorySlug);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const sameCategory = ALL_PRODUCTS.filter(
    (p) => p.categorySlug === product.categorySlug && p.slug !== product.slug
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const others = ALL_PRODUCTS.filter(
    (p) => p.categorySlug !== product.categorySlug && p.slug !== product.slug
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export const FEATURED_PRODUCTS: Product[] = [
  getProductBySlug("monocrystalline-topcon-solar-modules")!,
  getProductBySlug("utl-350-kva-utility-scale-mppt-on-grid-solar-inverter")!,
  getProductBySlug("aluminum-mounting-rails")!,
  getProductBySlug("distribution-transformers")!,
  getProductBySlug("medium-voltage-switchgear")!,
  getProductBySlug("containerized-bess")!,
].filter(Boolean);
