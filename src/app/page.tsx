import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HomeHeroCopy } from "@/components/home-hero-copy";
import { HomeRouteMap } from "@/components/home-route-map";
import { LotusDivider } from "@/components/lotus-divider";
import {
  getCategoryLabel,
  getProductBySlug,
  type Product,
  type ProductCategoryId,
} from "@/lib/products";

export const metadata: Metadata = {
  title: "Bringing Tradition to the World",
  description:
    "Source everyday goods from China and Indian products for wholesale supply. Talk with Shviraya Exports about your next enquiry.",
};

const orderSteps = [
  {
    title: "Enquiry",
    description:
      "Share the product, destination and quantity you have in mind.",
  },
  {
    title: "Quote",
    description:
      "Review the available specification, pack format, commercial terms and lead time.",
  },
  {
    title: "Sample",
    description:
      "Ask for a sample when the product and shipping route allow it.",
  },
  {
    title: "Quality check",
    description:
      "Confirm the order details and packing requirements before dispatch.",
  },
  {
    title: "Shipping",
    description:
      "Agree the shipping terms and documents before the goods leave.",
  },
];

const categoryShowcases: {
  category: ProductCategoryId;
  productSlug: Product["slug"];
  story: string;
}[] = [
  {
    category: "spices",
    productSlug: "whole-spices",
    story:
      "Tell us the variety and grade you need; confirm packing and destination together.",
  },
  {
    category: "rice-and-millets",
    productSlug: "premium-basmati-rice",
    story:
      "Discuss grain variety, grade, volume and export packing for your market.",
  },
  {
    category: "copper-bottles",
    productSlug: "copper-water-bottle",
    story:
      "Specify capacity, finish and order volume before we prepare a quote.",
  },
  {
    category: "pooja-articles",
    productSlug: "brass-diya-set",
    story:
      "Share the articles, set contents and protective packing your market needs.",
  },
  {
    category: "handicrafts",
    productSlug: "woven-storage-basket",
    story:
      "Describe the style, dimensions and quantities you are sourcing.",
  },
  {
    category: "stationery",
    productSlug: "everyday-stationery-set",
    story:
      "List the items, formats and carton quantities for your requirement.",
  },
  {
    category: "tumblers",
    productSlug: "insulated-steel-tumbler",
    story:
      "Tell us the capacities, finishes and pack format you need.",
  },
  {
    category: "electronics",
    productSlug: "compact-desk-electronics",
    story:
      "Share a model or use case so compatibility and destination requirements can be checked.",
  },
];

export default function Home() {
  return (
    <>
      <section aria-labelledby="home-title" className="home-hero">
        <HomeHeroCopy />
        <HomeRouteMap />
      </section>

      <section aria-label="Our trade directions" className="trade-paths">
        <article className="trade-path trade-path--import">
          <div className="trade-path__topline">
            <span>Sourced from China</span>
            <span aria-hidden="true" className="trade-path__rule" />
          </div>
          <h2>Imported goods</h2>
          <p>
            Everyday lines for businesses looking for dependable supply and
            clear product specifications.
          </p>
          <ul>
            <li>Stationery</li>
            <li>Tumblers</li>
            <li>Electronics</li>
          </ul>
          <Link className="text-link" href="/products?direction=import">
            Explore imports
          </Link>
          <svg
            aria-hidden="true"
            className="trade-path__crate"
            viewBox="0 0 100 100"
            fill="none"
          >
            <path d="M15 31h70v55H15zM15 31l35-17 35 17M50 14v72M15 58h70" />
            <path d="m31 31 19 27 19-27M31 86l19-28 19 28" />
          </svg>
        </article>
        <article className="trade-path trade-path--export">
          <div className="trade-path__topline">
            <span>Grown and made in India</span>
            <span aria-hidden="true" className="trade-path__leaf-mark">
              <svg viewBox="0 0 36 36" fill="none">
                <path
                  d="M29.5 5.5C17 6.1 8.6 10.9 8.2 19.1c-.2 4.1 2.6 6.6 6.4 6.4 8.2-.4 13-8.8 14.9-20Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <path d="M7 30c5.5-8 11-13 18-18" stroke="currentColor" />
                <path
                  d="M20.5 27c-.8-5.7 2-9.2 8.7-10.4-.2 6.6-3 10.1-8.7 10.4Z"
                  stroke="currentColor"
                />
              </svg>
            </span>
          </div>
          <h2>Indian exports</h2>
          <p>
            Regional produce, household essentials and crafted goods for
            importers, wholesalers and retail buyers.
          </p>
          <ul>
            <li>Pooja articles</li>
            <li>Spices, rice and millets</li>
            <li>Fresh vegetables and handicrafts</li>
            <li>Homecare products and copper bottles</li>
          </ul>
          <Link className="text-link" href="/products?direction=export">
            Explore Indian exports
          </Link>
        </article>
      </section>

      <LotusDivider />

      <section aria-labelledby="range-title" className="category-showcases">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Product catalogue</p>
            <h2 id="range-title">Goods for different markets and needs.</h2>
          </div>
          <Link className="section-heading__link" href="/products">
            Browse all products
          </Link>
        </div>
        <div className="category-showcase-list">
          {categoryShowcases.map((showcase, index) => {
            const product = getProductBySlug(showcase.productSlug);
            if (!product) {
              throw new Error(
                `Missing showcase product: ${showcase.productSlug}`,
              );
            }

            return (
              <article
                className={`category-showcase${index % 2 === 1 ? " category-showcase--reverse" : ""}`}
                key={showcase.category}
              >
                <Link
                  aria-label={`View ${getCategoryLabel(showcase.category)} range, ${product.originMark}`}
                  className="category-showcase__image"
                  href={`/products?category=${showcase.category}`}
                >
                  <Image
                    alt={product.images[0].alt}
                    fill
                    sizes="(max-width: 620px) 100vw, (max-width: 900px) 90vw, 55vw"
                    src={product.images[0].src}
                  />
                  <span className="origin-mark">{product.originMark}</span>
                </Link>
                <div className="category-showcase__copy">
                  <p className="eyebrow">{getCategoryLabel(showcase.category)}</p>
                  <h3>{product.name}</h3>
                  <p>{showcase.story}</p>
                  <Link
                    className="text-link"
                    href={`/products?category=${showcase.category}`}
                  >
                    View range
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <LotusDivider />

      <section
        aria-labelledby="order-title"
        className="order-section"
        id="process"
      >
        <div className="section-heading section-heading--order">
          <div>
            <p className="eyebrow">From first message to dispatch</p>
            <h2 id="order-title">How an order works</h2>
          </div>
          <p>
            A straightforward process, with product and shipping details
            discussed before you commit.
          </p>
        </div>
        <ol className="order-steps">
          {orderSteps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="documents-title" className="trust-band">
        <div className="trust-band__intro">
          <p className="eyebrow">For a confident first order</p>
          <h2 id="documents-title">Trade details, made clear.</h2>
          <p>Business and product documents are confirmed for each enquiry.</p>
        </div>
        <dl className="trust-band__items">
          <div>
            <dt>IEC</dt>
            <dd>Details to be confirmed</dd>
          </div>
          <div>
            <dt>GST</dt>
            <dd>Details to be confirmed</dd>
          </div>
          <div>
            <dt>Product certificates</dt>
            <dd>Shared where applicable</dd>
          </div>
        </dl>
      </section>

      <LotusDivider />

      <section aria-labelledby="about-title" className="about-teaser">
        <div>
          <p className="eyebrow">A trading house in New Delhi</p>
          <h2 id="about-title">
            Two directions of trade. One point of contact.
          </h2>
        </div>
        <div className="about-teaser__copy">
          <p>
            Shviraya Exports handles sourcing requests from China and supply
            enquiries for Indian goods. From everyday stationery and tumblers
            to rice, spices and handicrafts, we help buyers clarify the product,
            quantity, packaging and destination before a quote is prepared.
          </p>
          <Link className="text-link" href="/about">
            About the company
          </Link>
        </div>
      </section>

      <section aria-labelledby="quote-title" className="home-quote">
        <div>
          <p className="eyebrow">Planning a shipment or replenishment?</p>
          <h2 id="quote-title">Tell us what you need.</h2>
          <p>
            Share a product, destination and approximate quantity. We will
            follow up with the information needed to prepare a quote.
          </p>
        </div>
        <div className="home-quote__actions">
          <Link className="button button--primary" href="/quote">
            Request a quote
          </Link>
          <a
            className="button button--outline"
            href="https://wa.me/919999934141?text=Hello%20Shviraya%20Exports%2C%20I%20would%20like%20to%20discuss%20a%20product%20enquiry."
            rel="noreferrer"
            target="_blank"
          >
            WhatsApp our team
          </a>
        </div>
      </section>
    </>
  );
}
