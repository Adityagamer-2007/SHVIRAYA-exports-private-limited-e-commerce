import type { Metadata } from "next";
import Link from "next/link";
import { LotusDivider } from "@/components/lotus-divider";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Learn how Shviraya Exports coordinates everyday imports from China and product enquiries for goods from India.",
};

const values = [
  {
    title: "Tradition in context",
    description:
      "We pay attention to how Indian pooja articles, foods and handicrafts should be described and presented for a buyer’s market.",
  },
  {
    title: "Practical quality checks",
    description:
      "Samples, inspection and product documents are discussed when they are available and relevant to the order.",
  },
  {
    title: "Reliable communication",
    description:
      "Buyers can confirm the important details with our New Delhi team before agreeing to an order or shipment.",
  },
];

export default function AboutPage() {
  return (
    <div className="editorial-page company-page">
      <header className="editorial-page__heading">
        <p className="eyebrow">Company profile · New Delhi, India</p>
        <h1>A trading partner for goods moving in both directions.</h1>
        <p>
          Shviraya Exports coordinates sourcing requests from China and supply
          enquiries for products from India, with product and shipping details
          confirmed before a buyer commits.
        </p>
      </header>

      <LotusDivider />

      <section aria-labelledby="company-story-title" className="editorial-split">
        <div>
          <p className="eyebrow">Our work</p>
          <h2 id="company-story-title">Trade begins with the details.</h2>
        </div>
        <div className="editorial-copy">
          <p>
            From our base in New Delhi, we work with businesses looking to source
            everyday goods from China and buyers seeking Indian products for
            their markets. An enquiry starts with the item and its intended use;
            quantity, destination and packing needs shape what can be quoted.
          </p>
          <p>
            Availability, specifications, lead time and shipping arrangements
            can differ by product and destination. We discuss those points
            directly so the buyer knows what is confirmed and what still needs
            checking.
          </p>
        </div>
      </section>

      <section aria-label="Our trade directions" className="trade-notes">
        <article className="trade-note trade-note--import">
          <p className="eyebrow">Imports from China</p>
          <h2>Everyday goods for business supply.</h2>
          <p>
            We handle enquiries for stationery, tumblers and electronics. Buyers
            can share a model or reference, target quantity and destination so
            the available specification and pack format can be checked.
          </p>
          <Link className="text-link" href="/products?direction=import">
            Browse imported goods
          </Link>
        </article>
        <article className="trade-note trade-note--export">
          <p className="eyebrow">Exports from India</p>
          <h2>Products with an Indian origin.</h2>
          <p>
            The export range includes pooja articles, spices, rice and millets,
            fresh vegetables, handicrafts, homecare products and copper bottles.
            Product, grade, seasonality and packaging are reviewed for each
            destination.
          </p>
          <Link className="text-link" href="/products?direction=export">
            Browse Indian exports
          </Link>
        </article>
      </section>

      <LotusDivider />

      <section aria-labelledby="values-title" className="editorial-values">
        <div className="editorial-section-heading">
          <p className="eyebrow">How we work</p>
          <h2 id="values-title">Clear answers before an order.</h2>
        </div>
        <div className="editorial-values__list">
          {values.map((value) => (
            <article key={value.title}>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-label="Quality and markets" className="editorial-split">
        <div>
          <p className="eyebrow">Quality and packaging</p>
          <h2>Requirements are agreed product by product.</h2>
        </div>
        <div className="editorial-copy">
          <p>
            Buyers can ask about samples, inspection, packing and applicable
            documents. What is available depends on the item, supplier and
            destination; the agreed details are confirmed in the quote before
            the order proceeds.
          </p>
          <p>
            We serve overseas importers and wholesale buyers, Indian businesses
            and retail enquiries. The right route depends on the product and
            order size, so we invite buyers to share their requirements first.
          </p>
        </div>
      </section>

      <section className="page-cta">
        <div>
          <p className="eyebrow">Start with a product enquiry</p>
          <h2>Tell us what you are looking to source.</h2>
        </div>
        <Link className="button button--primary" href="/quote">
          Request a quote
        </Link>
      </section>
    </div>
  );
}
