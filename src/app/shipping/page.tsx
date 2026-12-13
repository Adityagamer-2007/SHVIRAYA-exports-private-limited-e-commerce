import type { Metadata } from "next";
import Link from "next/link";
import { LotusDivider } from "@/components/lotus-divider";

export const metadata: Metadata = {
  title: "Shipping and terms",
  description:
    "Review the shipping, payment, packaging and documentation points confirmed for each Shviraya Exports quote.",
};

const terms = [
  {
    title: "Product and availability",
    description:
      "Final specification, origin, availability and any seasonal limits are checked for the product and requested destination.",
  },
  {
    title: "Quantity and packaging",
    description:
      "Minimum order, inner and outer packing, labelling and shipment quantity are confirmed before an order is accepted.",
  },
  {
    title: "Shipping and delivery",
    description:
      "Route, delivery timeline, freight responsibilities and applicable shipping terms are agreed in the written quote.",
  },
  {
    title: "Payment and documents",
    description:
      "Payment arrangements and product or export documents are confirmed in the quote or proforma invoice where applicable.",
  },
];

export default function ShippingPage() {
  return (
    <div className="editorial-page shipping-page">
      <header className="editorial-page__heading">
        <p className="eyebrow">Shipping and terms</p>
        <h1>Trade details are confirmed before you commit.</h1>
        <p>
          The points below are a guide to what we discuss. Final terms depend on
          the product, order size, supplier and destination, and are confirmed
          in writing for each enquiry.
        </p>
      </header>

      <LotusDivider />

      <section aria-labelledby="terms-title" className="terms-section">
        <div className="terms-section__intro">
          <p className="eyebrow">For each quote</p>
          <h2 id="terms-title">What we confirm together.</h2>
        </div>
        <dl className="terms-ledger">
          {terms.map((term) => (
            <div key={term.title}>
              <dt>{term.title}</dt>
              <dd>{term.description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="terms-note-title" className="terms-note">
        <div>
          <p className="eyebrow">No online payment</p>
          <h2 id="terms-note-title">A quote is not an order confirmation.</h2>
        </div>
        <p>
          This website does not take payment or confirm orders. Review the
          product specification, commercial terms, shipping details and
          documents with our team before proceeding.
        </p>
      </section>

      <section className="page-cta">
        <div>
          <p className="eyebrow">Need product-specific terms?</p>
          <h2>Send us the item and destination.</h2>
        </div>
        <Link className="button button--primary" href="/quote">
          Request a quote
        </Link>
      </section>
    </div>
  );
}
