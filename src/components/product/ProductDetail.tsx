"use client";

import { useState } from "react";
import Image from "next/image";
import AnimateIn from "@/components/ui/AnimateIn";
import Button from "@/components/ui/Button";
import SizeSelector from "@/components/product/SizeSelector";
import { Product, ProductSize } from "@/types/product";

interface ProductDetailProps {
  product: Product;
}

/**
 * Product detail view with size selection and add to cart.
 * @param props - Product data
 * @returns Product detail component
 */
export default function ProductDetail({ product }: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [addedToCart, setAddedToCart] = useState(false);

  /**
   * Handles add to cart button click.
   */
  const handleAddToCart = () => {
    if (!selectedSize) return;
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="container-main section-padding !pt-12 lg:!pt-16">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 xl:gap-28">
        <AnimateIn variant="scale">
          <div className="surface-card relative aspect-[3/4] overflow-hidden rounded-3xl">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
            {product.isLimitedEdition && (
              <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/50 px-4 py-1.5 text-[10px] uppercase tracking-[0.15em] text-white backdrop-blur-md">
                Limited Edition
              </span>
            )}
          </div>
        </AnimateIn>

        <div className="flex flex-col justify-center lg:py-8">
          <AnimateIn delay={100}>
            <p className="text-label">{product.category}</p>
          </AnimateIn>
          <AnimateIn delay={150}>
            <h1 className="text-display mt-4 text-3xl font-bold uppercase text-white sm:text-4xl lg:text-5xl">
              {product.name}
            </h1>
          </AnimateIn>
          <AnimateIn delay={200}>
            <p className="mt-5 text-2xl font-medium tabular-nums tracking-[-0.02em] text-white">
              ${product.price}
            </p>
          </AnimateIn>
          <AnimateIn delay={250}>
            <p className="text-body-lg mt-6 max-w-md">{product.description}</p>
          </AnimateIn>

          <AnimateIn delay={300}>
            <div className="mt-10">
              <SizeSelector
                sizes={product.sizes}
                selectedSize={selectedSize}
                onSelect={setSelectedSize}
              />
            </div>
          </AnimateIn>

          <AnimateIn delay={350}>
            <div className="mt-8 space-y-3">
              <Button
                fullWidth
                onClick={handleAddToCart}
                disabled={!selectedSize}
                variant={addedToCart ? "secondary" : "primary"}
              >
                {addedToCart
                  ? "Added to Cart ✓"
                  : selectedSize
                    ? "Add to Cart"
                    : "Select a Size"}
              </Button>
              {!selectedSize && (
                <p className="text-center text-[11px] tracking-[0.05em] text-zinc-600">
                  Please select a size to continue
                </p>
              )}
            </div>
          </AnimateIn>

          <AnimateIn delay={400}>
            <div className="mt-12 space-y-0 rounded-2xl border border-white/[0.06] bg-white/[0.02]">
              <DetailRow label="Shipping" value="Free on orders over $150" />
              <DetailRow label="Returns" value="30-day hassle-free returns" />
              <DetailRow label="Material" value="Premium cotton blend" isLast />
            </div>
          </AnimateIn>
        </div>
      </div>
    </div>
  );
}

interface DetailRowProps {
  label: string;
  value: string;
  isLast?: boolean;
}

/**
 * Renders a product detail info row.
 * @param props - Label and value text
 * @returns Detail row element
 */
function DetailRow({ label, value, isLast = false }: DetailRowProps) {
  return (
    <div
      className={`flex items-center justify-between px-5 py-4 ${
        !isLast ? "border-b border-white/[0.06]" : ""
      }`}
    >
      <span className="text-[13px] text-zinc-500">{label}</span>
      <span className="text-[13px] text-zinc-300">{value}</span>
    </div>
  );
}
