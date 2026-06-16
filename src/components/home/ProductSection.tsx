import ProductCard from "@/components/product/ProductCard";
import AnimateIn from "@/components/ui/AnimateIn";
import Button from "@/components/ui/Button";
import SectionLabel from "@/components/ui/SectionLabel";
import { Product } from "@/types/product";

interface ProductSectionProps {
  title: string;
  subtitle?: string;
  products: Product[];
  viewAllHref?: string;
}

/**
 * Reusable product grid section for home page.
 * @param props - Section title, products, and optional view all link
 * @returns Product section component
 */
export default function ProductSection({
  title,
  subtitle,
  products,
  viewAllHref = "/shop",
}: ProductSectionProps) {
  return (
    <section className="section-padding">
      <div className="container-main">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:mb-16 sm:flex-row sm:items-end lg:mb-20">
          <AnimateIn>
            <div>
              <SectionLabel>Curated</SectionLabel>
              <h2 className="text-display mt-4 text-3xl font-bold uppercase text-white sm:text-4xl lg:text-[2.75rem]">
                {title}
              </h2>
              {subtitle && (
                <p className="text-body mt-3 max-w-md">{subtitle}</p>
              )}
            </div>
          </AnimateIn>
          <AnimateIn delay={150}>
            <Button href={viewAllHref} variant="ghost">
              View All →
            </Button>
          </AnimateIn>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-14">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
