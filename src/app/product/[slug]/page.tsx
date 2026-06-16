import { notFound } from "next/navigation";
import ProductDetail from "@/components/product/ProductDetail";
import { getProductBySlug, products } from "@/data/products";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Generates static params for all product pages.
 * @returns Array of product slugs
 */
export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

/**
 * Generates metadata for a product page.
 * @param props - Route params
 * @returns Page metadata
 */
export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.name,
    description: product.description,
  };
}

/**
 * Product detail page.
 * @param props - Route params with product slug
 * @returns Product page component
 */
export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return <ProductDetail product={product} />;
}
