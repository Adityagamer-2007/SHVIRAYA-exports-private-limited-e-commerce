"use client";

import Image from "next/image";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { useMemo, useState } from "react";
import { AddToEnquiryButton } from "@/components/add-to-enquiry-button";
import {
  getCategoryLabel,
  productCategories,
  products,
  type Product,
  type ProductCategoryId,
  type ProductDirection,
} from "@/lib/products";

type DirectionFilter = ProductDirection | "all";
type ProductView = "grid" | "ledger";

type ProductBrowserProps = {
  initialCategory: ProductCategoryId | "all";
  initialDirection: DirectionFilter;
};

function ProductFilters({
  direction,
  category,
  onDirectionChange,
  onCategoryChange,
}: {
  direction: DirectionFilter;
  category: ProductCategoryId | "all";
  onDirectionChange: (value: DirectionFilter) => void;
  onCategoryChange: (value: ProductCategoryId | "all") => void;
}) {
  const visibleCategories = productCategories.filter(
    (item) => direction === "all" || item.direction === direction,
  );

  return (
    <div className="product-filter-groups">
      <fieldset className="product-filter-group">
        <legend>Trade direction</legend>
        {(
          [
            ["all", "All products"],
            ["import", "Imports from China"],
            ["export", "Indian exports"],
          ] as const
        ).map(([value, label]) => (
          <button
            aria-pressed={direction === value}
            className="product-filter-option"
            key={value}
            onClick={() => {
              onDirectionChange(value);
              onCategoryChange("all");
            }}
            type="button"
          >
            {label}
          </button>
        ))}
      </fieldset>
      <fieldset className="product-filter-group">
        <legend>Category</legend>
        <button
          aria-pressed={category === "all"}
          className="product-filter-option"
          onClick={() => onCategoryChange("all")}
          type="button"
        >
          All categories
        </button>
        {visibleCategories.map((item) => (
          <button
            aria-pressed={category === item.id}
            className="product-filter-option"
            key={item.id}
            onClick={() => onCategoryChange(item.id)}
            type="button"
          >
            <span>{item.label}</span>
          </button>
        ))}
      </fieldset>
    </div>
  );
}

function ProductCard({
  product,
  eager,
}: {
  product: Product;
  eager: boolean;
}) {
  return (
    <article
      className={`product-card product-card--${product.category}`}
      key={product.slug}
    >
      <Link
        className="product-card__image"
        href={`/products/${product.slug}`}
      >
        <Image
          alt={`Illustration of ${product.name}`}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(max-width: 620px) 100vw, (max-width: 900px) 50vw, 33vw"
          src={product.images[0].src}
        />
        <span className="origin-mark">{product.originMark}</span>
      </Link>
      <div className="product-card__body">
        <p className="product-card__category">
          {getCategoryLabel(product.category)}
        </p>
        <h2>
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h2>
        <p className="product-card__summary">{product.summary}</p>
        <dl className="product-card__trade-specs">
          <div>
            <dt>MOQ</dt>
            <dd>{product.moq}</dd>
          </div>
          <div>
            <dt>Packaging</dt>
            <dd>{product.packaging}</dd>
          </div>
        </dl>
        <div className="product-card__actions">
          <Link
            className="button button--primary product-card__enquire"
            href={`/products/${product.slug}`}
          >
            Enquire
          </Link>
          <AddToEnquiryButton product={product} compact />
        </div>
      </div>
    </article>
  );
}

function ProductLedger({ products }: { products: Product[] }) {
  return (
    <div className="product-ledger-wrap">
      <table className="product-ledger">
        <caption className="sr-only">
          Product origin, category, minimum order quantity, packaging and
          enquiry actions
        </caption>
        <thead>
          <tr>
            <th scope="col">Product</th>
            <th scope="col">Origin</th>
            <th scope="col">Category</th>
            <th scope="col">MOQ</th>
            <th scope="col">Packaging</th>
            <th scope="col">Add to enquiry</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.slug}>
              <td data-label="Product">
                <div className="ledger-product">
                  <Link
                    aria-label={`View ${product.name} details`}
                    className="ledger-product__image"
                    href={`/products/${product.slug}`}
                  >
                    <Image
                      alt=""
                      fill
                      sizes="56px"
                      src={product.images[0].src}
                    />
                  </Link>
                  <div>
                    <Link
                      className="ledger-product__name"
                      href={`/products/${product.slug}`}
                    >
                      {product.name}
                    </Link>
                    <p>{product.summary}</p>
                  </div>
                </div>
              </td>
              <td data-label="Origin">
                <span className="origin-mark">{product.originMark}</span>
                <span className="ledger-origin-country">{product.origin}</span>
              </td>
              <td data-label="Category">
                {getCategoryLabel(product.category)}
              </td>
              <td data-label="MOQ">{product.moq}</td>
              <td data-label="Packaging">{product.packaging}</td>
              <td data-label="Add to enquiry">
                <AddToEnquiryButton product={product} compact />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ProductBrowser({
  initialCategory,
  initialDirection,
}: ProductBrowserProps) {
  const [query, setQuery] = useState("");
  const [direction, setDirection] = useState<DirectionFilter>(initialDirection);
  const [category, setCategory] =
    useState<ProductCategoryId | "all">(initialCategory);
  const [view, setView] = useState<ProductView>("grid");

  const filteredProducts = useMemo(() => {
    const search = query.trim().toLocaleLowerCase();

    return products.filter((product) => {
      const directionMatches =
        direction === "all" || product.direction === direction;
      const categoryMatches = category === "all" || product.category === category;
      const searchMatches =
        search.length === 0 ||
        [
          product.name,
          product.summary,
          product.origin,
          product.originMark,
          getCategoryLabel(product.category),
        ].some((value) => value.toLocaleLowerCase().includes(search));

      return directionMatches && categoryMatches && searchMatches;
    });
  }, [category, direction, query]);

  const filterSummary =
    direction === "import"
      ? "Imports from China"
      : direction === "export"
        ? "Indian exports"
        : "All products";

  return (
    <div className="products-page">
      <header className="products-page__heading">
        <div>
          <p className="eyebrow">Import supply · Indian exports</p>
          <h1>Products</h1>
          <p>
            Browse the sample range. Confirm final specifications, availability,
            MOQ and packaging with us for your destination.
          </p>
        </div>
      </header>

      <div className="products-layout">
        <aside aria-label="Product filters" className="product-filter-rail">
          <ProductFilters
            category={category}
            direction={direction}
            onCategoryChange={setCategory}
            onDirectionChange={setDirection}
          />
        </aside>

        <section aria-label="Product catalogue" className="product-results">
          <div className="product-toolbar">
            <label className="product-search">
              <span>Search products</span>
              <input
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Name, category or origin"
                type="search"
                value={query}
              />
            </label>
            <Dialog.Root>
              <Dialog.Trigger asChild>
                <button className="mobile-filter-trigger" type="button">
                  Categories and filters
                </button>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="dialog-overlay" />
                <Dialog.Content className="product-filter-sheet">
                  <div className="product-filter-sheet__heading">
                    <div>
                      <Dialog.Title>Categories and filters</Dialog.Title>
                      <Dialog.Description>
                        Showing {filterSummary.toLowerCase()}
                      </Dialog.Description>
                    </div>
                    <Dialog.Close
                      aria-label="Close filters"
                      className="drawer-close"
                    >
                      <span aria-hidden="true">×</span>
                    </Dialog.Close>
                  </div>
                  <ProductFilters
                    category={category}
                    direction={direction}
                    onCategoryChange={setCategory}
                    onDirectionChange={setDirection}
                  />
                  <Dialog.Close asChild>
                    <button className="button button--primary" type="button">
                      Show {filteredProducts.length} products
                    </button>
                  </Dialog.Close>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
            <div
              aria-label="Product view"
              className="product-view-toggle"
              role="group"
            >
              <button
                aria-pressed={view === "grid"}
                onClick={() => setView("grid")}
                type="button"
              >
                Grid
              </button>
              <button
                aria-pressed={view === "ledger"}
                onClick={() => setView("ledger")}
                type="button"
              >
                Ledger
              </button>
            </div>
          </div>

          <div aria-live="polite" className="product-results__summary">
            <p>
              {filteredProducts.length === 1
                ? "1 product"
                : `${filteredProducts.length} products`}
              {category !== "all"
                ? ` in ${getCategoryLabel(category)}`
                : ` · ${filterSummary}`}
            </p>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="product-empty-state">
              <h2>No products match those filters.</h2>
              <p>Try another search or clear the current filters.</p>
              <button
                className="button button--outline"
                onClick={() => {
                  setQuery("");
                  setDirection("all");
                  setCategory("all");
                }}
                type="button"
              >
                Clear filters
              </button>
            </div>
          ) : view === "grid" ? (
            <div className="product-grid">
              {filteredProducts.map((product, index) => (
                <ProductCard
                  eager={index === 0}
                  key={product.slug}
                  product={product}
                />
              ))}
            </div>
          ) : (
            <ProductLedger products={filteredProducts} />
          )}
        </section>
      </div>
    </div>
  );
}
