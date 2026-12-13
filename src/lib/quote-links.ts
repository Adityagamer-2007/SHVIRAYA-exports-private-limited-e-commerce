import type { EnquiryProduct } from "@/lib/products";

export type QuoteRequestFields = {
  name: string;
  company: string;
  country: string;
  quantity: string;
  message: string;
};

const whatsappNumber = "919999934141";
const quoteEmail = "Shvirayaexports@gmail.com";

function formatProducts(products: EnquiryProduct[]): string {
  return products
    .map(
      (product) =>
        `- ${product.name} (${product.originMark}, ${product.origin})`,
    )
    .join("\n");
}

export function buildEnquiryMessage(products: EnquiryProduct[]): string {
  return [
    "Hello Shviraya Exports,",
    "",
    "I would like a quote for:",
    formatProducts(products),
    "",
    "Please share the available specifications, MOQ, packaging and shipping details.",
  ].join("\n");
}

export function buildQuoteRequestMessage(
  fields: QuoteRequestFields,
  products: EnquiryProduct[],
): string {
  return [
    "Hello Shviraya Exports,",
    "",
    "I would like to request a quote.",
    "",
    `Name: ${fields.name}`,
    `Company: ${fields.company}`,
    `Country: ${fields.country}`,
    "",
    "Products:",
    formatProducts(products),
    "",
    `Approximate quantity: ${fields.quantity}`,
    `Additional message: ${fields.message || "None"}`,
  ].join("\n");
}

export function getQuoteContactLinks(message: string) {
  const subject = "Quote request for Shviraya Exports";

  return {
    whatsapp: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
    email: `mailto:${quoteEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`,
  };
}
