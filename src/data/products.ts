import { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "1",
    slug: "shadow-oversized-hoodie",
    name: "Shadow Oversized Hoodie",
    price: 128,
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
    category: "hoodies",
    description:
      "Premium heavyweight fleece with dropped shoulders and a relaxed silhouette. Built for layering, designed to stand out.",
    sizes: ["S", "M", "L", "XL"],
    isNewDrop: true,
    isBestSeller: true,
  },
  {
    id: "2",
    slug: "void-graphic-tee",
    name: "Void Graphic Tee",
    price: 58,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    category: "tees",
    description:
      "240gsm organic cotton with a minimal front print. Clean lines, bold statement.",
    sizes: ["S", "M", "L", "XL"],
    isNewDrop: true,
    isBestSeller: true,
  },
  {
    id: "3",
    slug: "monochrome-cargo-pants",
    name: "Monochrome Cargo Pants",
    price: 145,
    image:
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80",
    category: "pants",
    description:
      "Technical cotton blend with articulated knees and utility pockets. Street-ready functionality.",
    sizes: ["S", "M", "L", "XL"],
    isNewDrop: true,
  },
  {
    id: "4",
    slug: "identity-bomber-jacket",
    name: "Identity Bomber Jacket",
    price: 198,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
    category: "outerwear",
    description:
      "Matte nylon shell with quilted lining. The signature piece of the Motive collection.",
    sizes: ["S", "M", "L", "XL"],
    isBestSeller: true,
    isLimitedEdition: true,
  },
  {
    id: "5",
    slug: "pulse-track-jacket",
    name: "Pulse Track Jacket",
    price: 112,
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80",
    category: "outerwear",
    description:
      "Retro-inspired track jacket with tonal stripe details and ribbed cuffs.",
    sizes: ["S", "M", "L", "XL"],
    isBestSeller: true,
  },
  {
    id: "6",
    slug: "essence-wide-leg-pants",
    name: "Essence Wide Leg Pants",
    price: 135,
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
    category: "pants",
    description:
      "Flowing wide-leg cut in brushed twill. Effortless drape with structured waist.",
    sizes: ["S", "M", "L", "XL"],
    isBestSeller: true,
  },
  {
    id: "7",
    slug: "motive-logo-cap",
    name: "Motive Logo Cap",
    price: 42,
    image:
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=80",
    category: "accessories",
    description:
      "Structured six-panel cap with embroidered logo. Adjustable strap closure.",
    sizes: ["S", "M", "L", "XL"],
    isNewDrop: true,
  },
  {
    id: "8",
    slug: "noir-zip-hoodie",
    name: "Noir Zip Hoodie",
    price: 148,
    image:
      "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=800&q=80",
    category: "hoodies",
    description:
      "Full-zip heavyweight hoodie with hidden pocket details and matte hardware.",
    sizes: ["S", "M", "L", "XL"],
    isLimitedEdition: true,
  },
];

/**
 * Returns a product by its URL slug.
 * @param slug - Product slug from the URL
 * @returns Matching product or undefined
 */
export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

/**
 * Returns products flagged as new drops.
 * @returns Array of new drop products
 */
export function getNewDrops(): Product[] {
  return products.filter((product) => product.isNewDrop);
}

/**
 * Returns products flagged as best sellers.
 * @returns Array of best seller products
 */
export function getBestSellers(): Product[] {
  return products.filter((product) => product.isBestSeller);
}

/**
 * Returns products flagged as limited edition.
 * @returns Array of limited edition products
 */
export function getLimitedEdition(): Product[] {
  return products.filter((product) => product.isLimitedEdition);
}
