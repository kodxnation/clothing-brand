export type ProductSize = "S" | "M" | "L" | "XL";

export type ProductCategory = "hoodies" | "tees" | "pants" | "outerwear" | "accessories";

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  category: ProductCategory;
  description: string;
  sizes: ProductSize[];
  isNewDrop?: boolean;
  isBestSeller?: boolean;
  isLimitedEdition?: boolean;
}

export type PriceFilter = "all" | "under-75" | "75-150" | "over-150";

export type SizeFilter = ProductSize | "all";
