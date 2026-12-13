"use client";

import Image from "next/image";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import type { ReactNode } from "react";
import { EnquiryProvider, useEnquiry } from "@/components/enquiry-provider";
import {
  buildEnquiryMessage,
  getQuoteContactLinks,
} from "@/lib/quote-links";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/#process", label: "Process" },
  { href: "/contact", label: "Contact" },
];

function Brand() {
  return (
    <Link className="brand" href="/">
      <span aria-hidden="true" className="brand__mark">
        <Image
          alt=""
          height={1152}
          sizes="100px"
          src="/logo.png"
          width={768}
        />
      </span>
      <span className="brand__name">
        Shviraya
        <small>EXPORTS PVT LTD</small>
        <span aria-hidden="true" className="brand__lotus-divider">
          <span />
          <svg fill="none" viewBox="0 0 20 12" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M10 10C7.4 8.4 6.4 6.5 10 2c3.6 4.5 2.6 6.4 0 8ZM10 10C6 8.5 3.7 7.8 2 4.5c4.1-.1 6.4 1.6 8 5.5ZM10 10c4-1.5 6.3-2.2 8-5.5-4.1-.1-6.4 1.6-8 5.5Z"
              stroke="currentColor"
              strokeLinejoin="round"
              strokeWidth="1"
            />
          </svg>
          <span />
        </span>
        <span className="brand__tagline">Bringing Tradition to the World</span>
      </span>
    </Link>
  );
}

function EnquiryDrawer() {
  const { selectedProducts, removeProduct } = useEnquiry();
  const enquiryLinks = getQuoteContactLinks(
    buildEnquiryMessage(selectedProducts),
  );

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button className="text-button" type="button">
          Enquiry list
          <span
            aria-label={`${selectedProducts.length} products`}
            className="header-enquiry-count"
          >
            {selectedProducts.length}
          </span>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content
          aria-describedby="enquiry-drawer-description"
          className="enquiry-drawer"
        >
          <div className="enquiry-drawer__heading">
            <div>
              <Dialog.Title asChild>
                <h2>Enquiry list</h2>
              </Dialog.Title>
              <Dialog.Description
                className="enquiry-drawer__heading-description"
                id="enquiry-drawer-description"
              >
                Gather products here before requesting a quote.
              </Dialog.Description>
            </div>
            <Dialog.Close aria-label="Close enquiry list" className="drawer-close">
              <span aria-hidden="true">×</span>
            </Dialog.Close>
          </div>
          {selectedProducts.length === 0 ? (
            <div className="enquiry-drawer__empty">
              <h3>No products added yet</h3>
              <p>
                Browse the catalogue and add the goods you would like us to
                quote.
              </p>
              <Dialog.Close asChild>
                <Link className="button button--primary" href="/products">
                  Browse products
                </Link>
              </Dialog.Close>
            </div>
          ) : (
            <div className="enquiry-drawer__items">
              <ul>
                {selectedProducts.map((product) => (
                  <li key={product.slug}>
                    <div>
                      <Link href={`/products/${product.slug}`}>
                        {product.name}
                      </Link>
                      <span>
                        {product.originMark} · {product.origin}
                      </span>
                    </div>
                    <button
                      aria-label={`Remove ${product.name} from enquiry`}
                      className="enquiry-remove"
                      onClick={() => removeProduct(product.slug)}
                      type="button"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
              <div className="enquiry-drawer__actions">
                <Dialog.Close asChild>
                  <Link className="button button--primary" href="/quote">
                    Request a quote
                  </Link>
                </Dialog.Close>
                <a
                  className="button button--outline"
                  href={enquiryLinks.whatsapp}
                  rel="noreferrer"
                  target="_blank"
                >
                  Send list on WhatsApp
                </a>
              </div>
            </div>
          )}
          <p className="enquiry-drawer__footer">
            No order or payment is processed on this site. We will follow up
            about your requirements.
          </p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <EnquiryProvider>
      <SiteFrame>{children}</SiteFrame>
    </EnquiryProvider>
  );
}

function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-header__inner">
          <Brand />
          <nav aria-label="Main navigation" className="desktop-nav">
            {navigation.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <Link className="button button--primary header-quote" href="/quote">
              Request a quote
            </Link>
            <EnquiryDrawer />
            <details className="mobile-nav">
              <summary>Menu</summary>
              <nav aria-label="Mobile navigation" className="mobile-nav__links">
                {navigation.map((item) => (
                  <Link href={item.href} key={item.href}>
                    {item.label}
                  </Link>
                ))}
                <Link
                  className="button button--primary header-quote mobile-nav__quote"
                  href="/quote"
                >
                  Request a quote
                </Link>
              </nav>
            </details>
          </div>
        </div>
      </header>
      <main className="site-main">{children}</main>
      <footer className="site-footer">
        <div className="site-footer__inner">
          <section className="site-footer__brand" aria-labelledby="footer-brand">
            <h2 className="site-footer__title" id="footer-brand">
              Shviraya Exports Pvt Ltd
            </h2>
            <p>Bringing Tradition to the World</p>
            <p>
              Import and export supply for wholesale buyers and businesses.
            </p>
          </section>
          <nav aria-label="Footer navigation" className="site-footer__links">
            <h2 className="site-footer__title">Explore</h2>
            <Link href="/products">Browse products</Link>
            <Link href="/about">About the company</Link>
            <Link href="/shipping">Shipping and terms</Link>
            <Link href="/quote">Request a quote</Link>
          </nav>
          <section
            aria-labelledby="footer-contact"
            className="site-footer__contact"
          >
            <h2 className="site-footer__title" id="footer-contact">
              Speak with our team
            </h2>
            <p>
              L-2/B, Mohan Garden, Nawada,
              <br />
              New Delhi 110059, India
            </p>
            <p>
              <a href="mailto:Shvirayaexports@gmail.com">
                Shvirayaexports@gmail.com
              </a>
              <br />
              <a href="tel:+919999934141">+91 99999 34141</a>
            </p>
          </section>
          <div className="site-footer__legal">
            Shviraya Exports Pvt Ltd. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
