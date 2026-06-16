"use client";

import Image from "next/image";
import Link from "next/link";
import AnimateIn from "@/components/ui/AnimateIn";
import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  badge?: string;
  index?: number;
}

/**
 * Displays a product card with image, name, and price.
 * @param props - Product and optional badge
 * @returns Product card link
 */
export default function ProductCard({
  product,
  badge,
  index = 0,
}: ProductCardProps) {
  const displayBadge =
    badge ??
    (product.isNewDrop
      ? "New"
      : product.isLimitedEdition
        ? "Limited"
        : undefined);

  return (
    <AnimateIn delay={index * 80}>
      <Link href={`/product/${product.slug}`} className="group block">
        <div className="surface-card relative aspect-[3/4] overflow-hidden rounded-2xl">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            aria-hidden="true"
          />
          {displayBadge && (
            <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-black backdrop-blur-sm">
              {displayBadge}
            </span>
          )}
          <div className="absolute inset-x-4 bottom-4 translate-y-2 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100">
            <span className="inline-flex w-full items-center justify-center rounded-full border border-white/20 bg-black/40 px-4 py-2.5 text-[10px] uppercase tracking-[0.15em] text-white backdrop-blur-md">
              View Product
            </span>
          </div>
        </div>
        <div className="mt-5 flex items-start justify-between gap-4 px-0.5">
          <div>
            <h3 className="text-[15px] font-medium tracking-[-0.01em] text-white transition-colors duration-300 group-hover:text-zinc-300">
              {product.name}
            </h3>
            <p className="mt-1.5 text-[11px] uppercase tracking-[0.14em] text-zinc-600">
              {product.category}
            </p>
          </div>
          <p className="text-[15px] font-medium tabular-nums tracking-[-0.01em] text-white">
            ${product.price}
          </p>
        </div>
      </Link>
    </AnimateIn>
  );
}
