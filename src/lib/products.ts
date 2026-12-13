import productData from "@/data/products.json";

export const productCategories = [
  { id: "stationery", label: "Stationery", direction: "import" },
  { id: "tumblers", label: "Tumblers", direction: "import" },
  { id: "electronics", label: "Electronics", direction: "import" },
  { id: "rice-and-millets", label: "Rice and millets", direction: "export" },
  { id: "spices", label: "Spices", direction: "export" },
  { id: "fresh-vegetables", label: "Fresh vegetables", direction: "export" },
  { id: "pooja-articles", label: "Pooja articles", direction: "export" },
  { id: "handicrafts", label: "Handicrafts", direction: "export" },
  { id: "homecare-products", label: "Homecare products", direction: "export" },
  { id: "copper-bottles", label: "Copper bottles", direction: "export" },
] as const;

export type ProductCategoryId = (typeof productCategories)[number]["id"];
export type ProductDirection = "import" | "export";
export type ProductOrigin = "India" | "China";
export type ProductOriginMark =
  | "Grown in India"
  | "Handmade in India"
  | "Sourced in China"
  | "From India";

export type ProductImage = {
  src: string;
  alt: string;
};

export type ProductSpec = {
  label: string;
  value: string;
};

export type Product = {
  slug: string;
  name: string;
  direction: ProductDirection;
  origin: ProductOrigin;
  originMark: ProductOriginMark;
  category: ProductCategoryId;
  summary: string;
  description: string;
  moq: string;
  packaging: string;
  specs: ProductSpec[];
  images: ProductImage[];
};

export type EnquiryProduct = Pick<
  Product,
  "slug" | "name" | "origin" | "originMark"
>;

const categoryIds = new Set<string>(
  productCategories.map((category) => category.id),
);
const originMarks = new Set<string>([
  "Grown in India",
  "Handmade in India",
  "Sourced in China",
  "From India",
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isProductImage(value: unknown): value is ProductImage {
  return (
    isRecord(value) &&
    typeof value.src === "string" &&
    value.src.startsWith("/products/") &&
    typeof value.alt === "string"
  );
}

function isProductSpec(value: unknown): value is ProductSpec {
  return (
    isRecord(value) &&
    typeof value.label === "string" &&
    typeof value.value === "string"
  );
}

function isProduct(value: unknown): value is Product {
  return (
    isRecord(value) &&
    typeof value.slug === "string" &&
    typeof value.name === "string" &&
    (value.direction === "import" || value.direction === "export") &&
    (value.origin === "India" || value.origin === "China") &&
    typeof value.originMark === "string" &&
    originMarks.has(value.originMark) &&
    typeof value.category === "string" &&
    categoryIds.has(value.category) &&
    typeof value.summary === "string" &&
    typeof value.description === "string" &&
    typeof value.moq === "string" &&
    typeof value.packaging === "string" &&
    Array.isArray(value.specs) &&
    value.specs.every(isProductSpec) &&
    Array.isArray(value.images) &&
    value.images.length > 0 &&
    value.images.every(isProductImage)
  );
}

function isProductList(value: unknown): value is Product[] {
  return Array.isArray(value) && value.every(isProduct);
}

const rawProducts: unknown = productData;

if (!isProductList(rawProducts)) {
  throw new Error("The local product catalogue contains invalid product data.");
}

export const products = rawProducts;

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getCategoryLabel(categoryId: ProductCategoryId): string {
  const category = productCategories.find((item) => item.id === categoryId);
  if (!category) {
    throw new Error(`Unknown product category: ${categoryId}`);
  }
  return category.label;
}
