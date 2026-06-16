"use client";

import { ProductSize } from "@/types/product";

interface SizeSelectorProps {
  sizes: ProductSize[];
  selectedSize: ProductSize | null;
  onSelect: (size: ProductSize) => void;
}

/**
 * Size selector for product detail page.
 * @param props - Available sizes and selection handlers
 * @returns Size button group
 */
export default function SizeSelector({
  sizes,
  selectedSize,
  onSelect,
}: SizeSelectorProps) {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <span className="text-label">Size</span>
        <button
          type="button"
          className="text-[11px] text-zinc-500 underline decoration-zinc-700 underline-offset-4 transition-colors duration-300 hover:text-white hover:decoration-zinc-400"
        >
          Size Guide
        </button>
      </div>
      <div className="flex gap-2.5">
        {sizes.map((size) => (
          <button
            key={size}
            type="button"
            onClick={() => onSelect(size)}
            className={`flex h-12 min-w-12 flex-1 items-center justify-center rounded-xl border text-xs font-medium uppercase tracking-wider transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              selectedSize === size
                ? "scale-[1.02] border-white bg-white text-black shadow-[0_4px_16px_-2px_rgba(255,255,255,0.2)]"
                : "border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-white"
            }`}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}
