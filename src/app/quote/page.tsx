import type { Metadata } from "next";
import { QuoteRequestForm } from "@/components/quote-request-form";
import { LotusDivider } from "@/components/lotus-divider";

export const metadata: Metadata = {
  title: "Request a quote",
  description:
    "Prepare a bulk product enquiry for Shviraya Exports. Add products, destination and quantity, then send the request by WhatsApp or email.",
};

export default function QuotePage() {
  return (
    <div className="editorial-page quote-page">
      <header className="editorial-page__heading">
        <p className="eyebrow">Bulk and trade enquiries</p>
        <h1>Request a quote</h1>
        <p>
          Tell us what you need, where it is going and roughly how much. We will
          use those details to prepare a product-specific response.
        </p>
      </header>
      <LotusDivider />
      <QuoteRequestForm />
    </div>
  );
}
