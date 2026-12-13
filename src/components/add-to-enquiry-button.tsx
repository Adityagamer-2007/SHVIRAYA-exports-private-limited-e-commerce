"use client";

import type { EnquiryProduct } from "@/lib/products";
import { useEnquiry } from "@/components/enquiry-provider";

type AddToEnquiryButtonProps = {
  product: EnquiryProduct;
  compact?: boolean;
};

export function AddToEnquiryButton({
  product,
  compact = false,
}: AddToEnquiryButtonProps) {
  const { addProduct, hasProduct, removeProduct } = useEnquiry();
  const added = hasProduct(product.slug);

  function toggleProduct() {
    if (added) {
      removeProduct(product.slug);
      return;
    }

    addProduct(product);
  }

  return (
    <button
      aria-pressed={added}
      className={`add-to-enquiry${compact ? " add-to-enquiry--compact" : ""}${added ? " add-to-enquiry--added" : ""}`}
      onClick={toggleProduct}
      type="button"
    >
      {added ? "Remove from enquiry" : "Add to enquiry"}
    </button>
  );
}
