"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { EnquiryProduct } from "@/lib/products";

type EnquiryContextValue = {
  selectedProducts: EnquiryProduct[];
  addProduct: (product: EnquiryProduct) => void;
  removeProduct: (slug: string) => void;
  hasProduct: (slug: string) => boolean;
};

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [selectedProducts, setSelectedProducts] = useState<EnquiryProduct[]>([]);

  const addProduct = useCallback((product: EnquiryProduct) => {
    setSelectedProducts((current) =>
      current.some((item) => item.slug === product.slug)
        ? current
        : [...current, product],
    );
  }, []);

  const removeProduct = useCallback((slug: string) => {
    setSelectedProducts((current) =>
      current.filter((product) => product.slug !== slug),
    );
  }, []);

  const hasProduct = useCallback(
    (slug: string) =>
      selectedProducts.some((product) => product.slug === slug),
    [selectedProducts],
  );

  const value = useMemo(
    () => ({ selectedProducts, addProduct, removeProduct, hasProduct }),
    [selectedProducts, addProduct, removeProduct, hasProduct],
  );

  return (
    <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>
  );
}

export function useEnquiry(): EnquiryContextValue {
  const context = useContext(EnquiryContext);
  if (!context) {
    throw new Error("useEnquiry must be used within an EnquiryProvider.");
  }
  return context;
}
