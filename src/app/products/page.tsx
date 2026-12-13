import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductBrowser } from "@/components/product-browser";
import {
  productCategories,
  type ProductCategoryId,
  type ProductDirection,
} from "@/lib/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse import supply from China and Indian export products from Shviraya Exports.",
};

export default function ProductsPage(props: PageProps<"/products">) {
  return (
    <Suspense
      fallback={
        <p aria-live="polite" className="products-loading">
          Loading product catalogue…
        </p>
      }
    >
      <Catalogue searchParams={props.searchParams} />
    </Suspense>
  );
}

async function Catalogue({
  searchParams,
}: Pick<PageProps<"/products">, "searchParams">) {
  const resolvedSearchParams = await searchParams;
  const requestedDirection = resolvedSearchParams.direction;
  const initialDirection: ProductDirection | "all" =
    requestedDirection === "import" || requestedDirection === "export"
      ? requestedDirection
      : "all";
  const requestedCategory = resolvedSearchParams.category;
  const matchedCategory =
    typeof requestedCategory === "string"
      ? productCategories.find((category) => category.id === requestedCategory)
      : undefined;
  const initialCategory: ProductCategoryId | "all" =
    matchedCategory?.id ?? "all";

  return (
    <ProductBrowser
      initialCategory={initialCategory}
      initialDirection={initialDirection}
    />
  );
}
