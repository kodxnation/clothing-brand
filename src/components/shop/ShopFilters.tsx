"use client";

import { PriceFilter, ProductSize, SizeFilter } from "@/types/product";

interface ShopFiltersProps {
  selectedSize: SizeFilter;
  selectedPrice: PriceFilter;
  onSizeChange: (size: SizeFilter) => void;
  onPriceChange: (price: PriceFilter) => void;
  productCount: number;
}

const sizes: SizeFilter[] = ["all", "S", "M", "L", "XL"];

const priceRanges: { value: PriceFilter; label: string }[] = [
  { value: "all", label: "All Prices" },
  { value: "under-75", label: "Under $75" },
  { value: "75-150", label: "$75 – $150" },
  { value: "over-150", label: "Over $150" },
];

/**
 * Filter controls for the shop page.
 * @param props - Filter state and change handlers
 * @returns Shop filters component
 */
export default function ShopFilters({
  selectedSize,
  selectedPrice,
  onSizeChange,
  onPriceChange,
  productCount,
}: ShopFiltersProps) {
  return (
    <aside className="space-y-8">
      <div>
        <p className="text-display text-2xl font-bold text-white">
          {productCount}
        </p>
        <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-zinc-600">
          Products
        </p>
      </div>

      <div className="divider-gradient" />

      <div>
        <h3 className="text-label mb-4">Size</h3>
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => onSizeChange(size)}
              className={`rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.12em] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                selectedSize === size
                  ? "bg-white text-black"
                  : "border border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-white"
              }`}
            >
              {size === "all" ? "All" : size}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-label mb-4">Price</h3>
        <div className="space-y-2">
          {priceRanges.map((range) => (
            <button
              key={range.value}
              type="button"
              onClick={() => onPriceChange(range.value)}
              className={`block w-full rounded-xl px-4 py-3 text-left text-[11px] uppercase tracking-[0.1em] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                selectedPrice === range.value
                  ? "bg-white text-black"
                  : "border border-white/[0.06] bg-transparent text-zinc-400 hover:border-white/15 hover:text-white"
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}

/**
 * Filters products by size availability.
 * @param sizes - Product available sizes
 * @param filter - Selected size filter
 * @returns Whether product matches filter
 */
export function matchesSizeFilter(
  sizes: ProductSize[],
  filter: SizeFilter
): boolean {
  if (filter === "all") return true;
  return sizes.includes(filter);
}

/**
 * Filters products by price range.
 * @param price - Product price
 * @param filter - Selected price filter
 * @returns Whether product matches filter
 */
export function matchesPriceFilter(
  price: number,
  filter: PriceFilter
): boolean {
  switch (filter) {
    case "under-75":
      return price < 75;
    case "75-150":
      return price >= 75 && price <= 150;
    case "over-150":
      return price > 150;
    default:
      return true;
  }
}
