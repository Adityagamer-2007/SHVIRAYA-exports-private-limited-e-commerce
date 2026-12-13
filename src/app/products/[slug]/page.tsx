import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductDetail } from "@/components/product-detail";
import { getProductBySlug, products } from "@/lib/products";

type ProductPageProps = PageProps<"/products/[slug]">;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata(
  props: ProductPageProps,
): Promise<Metadata> {
  const { slug } = await props.params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product not found" };
  }

  return {
    title: product.name,
    description: product.summary,
  };
}

export default function ProductPage(props: ProductPageProps) {
  return (
    <Suspense
      fallback={
        <p aria-live="polite" className="product-detail-loading">
          Loading product details…
        </p>
      }
    >
      <ProductPageContent params={props.params} />
    </Suspense>
  );
}

async function ProductPageContent({
  params,
}: Pick<ProductPageProps, "params">) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter(
      (item) =>
        item.slug !== product.slug &&
        item.direction === product.direction &&
        item.category === product.category,
    )
    .concat(
      products.filter(
        (item) =>
          item.slug !== product.slug &&
          item.direction === product.direction &&
          item.category !== product.category,
      ),
    )
    .slice(0, 3);

  return <ProductDetail product={product} relatedProducts={relatedProducts} />;
}
