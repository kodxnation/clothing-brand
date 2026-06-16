import type { Metadata } from "next";
import ShopPageClient from "./ShopPageClient";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse the full Motive Apparel collection.",
};

/**
 * Shop page wrapper with metadata.
 * @returns Shop page component
 */
export default function ShopPage() {
  return <ShopPageClient />;
}
