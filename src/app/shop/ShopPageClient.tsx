"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/product/ProductCard";
import AnimateIn from "@/components/ui/AnimateIn";
import PageHeader from "@/components/ui/PageHeader";
import ShopFilters, {
  matchesPriceFilter,
  matchesSizeFilter,
} from "@/components/shop/ShopFilters";
import { products } from "@/data/products";
import { PriceFilter, SizeFilter } from "@/types/product";

/**
 * Shop page with product grid and filters.
 * @returns Shop page component
 */
export default function ShopPageClient() {
  const [selectedSize, setSelectedSize] = useState<SizeFilter>("all");
  const [selectedPrice, setSelectedPrice] = useState<PriceFilter>("all");

  const filteredProducts = useMemo(() => {
    return products.filter(
      (product) =>
        matchesSizeFilter(product.sizes, selectedSize) &&
        matchesPriceFilter(product.price, selectedPrice)
    );
  }, [selectedSize, selectedPrice]);

  return (
    <div className="container-main section-padding !pb-20">
      <PageHeader
        label="Collection"
        title="Shop All"
        description="Explore the full Motive collection. Premium streetwear designed for those who lead, not follow."
      />

      <div className="grid gap-12 lg:grid-cols-[260px_1fr] lg:gap-16">
        <AnimateIn>
          <div className="surface-card sticky top-28 rounded-2xl p-6 lg:p-7">
            <ShopFilters
              selectedSize={selectedSize}
              selectedPrice={selectedPrice}
              onSizeChange={setSelectedSize}
              onPriceChange={setSelectedPrice}
              productCount={filteredProducts.length}
            />
          </div>
        </AnimateIn>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-14">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
              />
            ))}
          </div>
        ) : (
          <AnimateIn>
            <div className="flex flex-col items-center justify-center rounded-2xl border border-white/[0.06] bg-white/[0.02] py-32 text-center">
              <p className="text-body">No products match your filters.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedSize("all");
                  setSelectedPrice("all");
                }}
                className="mt-5 text-[11px] uppercase tracking-[0.18em] text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
              >
                Clear Filters
              </button>
            </div>
          </AnimateIn>
        )}
      </div>
    </div>
  );
}
