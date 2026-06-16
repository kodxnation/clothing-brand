import BrandStorySection from "@/components/home/BrandStorySection";
import HeroSection from "@/components/home/HeroSection";
import LimitedEditionSection from "@/components/home/LimitedEditionSection";
import ProductSection from "@/components/home/ProductSection";
import { getBestSellers, getNewDrops } from "@/data/products";

/**
 * Home page with hero, product sections, and brand story.
 * @returns Home page component
 */
export default function Home() {
  const newDrops = getNewDrops();
  const bestSellers = getBestSellers();

  return (
    <>
      <HeroSection />
      <ProductSection
        title="New Drops"
        subtitle="Fresh arrivals — just landed"
        products={newDrops}
      />
      <ProductSection
        title="Best Sellers"
        subtitle="Community favorites"
        products={bestSellers}
      />
      <LimitedEditionSection />
      <BrandStorySection />
    </>
  );
}
