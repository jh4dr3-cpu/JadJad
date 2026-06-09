// [AO-CHANGE] 2025-06-07 - Acceso al catalogo estatico de productos

import productsData from "@/content/products.json";

export interface Product {
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  cardImage: string;
  galleryFolder: string | null;
}

const products = productsData as Product[];

export function getProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
