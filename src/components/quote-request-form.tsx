"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useEnquiry } from "@/components/enquiry-provider";
import {
  buildQuoteRequestMessage,
  getQuoteContactLinks,
  type QuoteRequestFields,
} from "@/lib/quote-links";

type QuoteField = keyof QuoteRequestFields;
type QuoteErrors = Partial<Record<QuoteField | "products", string>>;

const initialFields: QuoteRequestFields = {
  name: "",
  company: "",
  country: "",
  quantity: "",
  message: "",
};

const requiredFieldErrors: Record<
  Exclude<QuoteField, "message">,
  string
> = {
  name: "Enter your name.",
  company: "Enter your company or organization.",
  country: "Enter your country.",
  quantity: "Enter an approximate quantity and unit.",
};

export function QuoteRequestForm() {
  const { selectedProducts, removeProduct } = useEnquiry();
  const [fields, setFields] = useState(initialFields);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [submitted, setSubmitted] = useState<{
    fields: QuoteRequestFields;
    products: typeof selectedProducts;
  } | null>(null);

  function updateField(field: QuoteField, value: string) {
    setFields((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: QuoteErrors = {};
    for (const field of ["name", "company", "country", "quantity"] as const) {
      if (!fields[field].trim()) {
        nextErrors[field] = requiredFieldErrors[field];
      }
    }
    if (selectedProducts.length === 0) {
      nextErrors.products =
        "Add at least one product to your enquiry list before preparing a quote.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted({
      fields: {
        name: fields.name.trim(),
        company: fields.company.trim(),
        country: fields.country.trim(),
        quantity: fields.quantity.trim(),
        message: fields.message.trim(),
      },
      products: [...selectedProducts],
    });
  }

  if (submitted) {
    const message = buildQuoteRequestMessage(
      submitted.fields,
      submitted.products,
    );
    const contactLinks = getQuoteContactLinks(message);

    return (
      <section
        aria-labelledby="quote-ready-title"
        className="quote-ready"
        role="status"
      >
        <p className="eyebrow">Prepared in this browser</p>
        <h2 id="quote-ready-title">Your quote request is ready.</h2>
        <p>
          It has not been sent. Choose WhatsApp or email to open a message with
          your products and requirements filled in.
        </p>
        <dl className="quote-ready__summary">
          <div>
            <dt>Products</dt>
            <dd>{submitted.products.map((product) => product.name).join(", ")}</dd>
          </div>
          <div>
            <dt>Approximate quantity</dt>
            <dd>{submitted.fields.quantity}</dd>
          </div>
          <div>
            <dt>Destination</dt>
            <dd>{submitted.fields.country}</dd>
          </div>
        </dl>
        <div className="quote-ready__actions">
          <a
            className="button button--primary"
            href={contactLinks.whatsapp}
            rel="noreferrer"
            target="_blank"
          >
            Send on WhatsApp
          </a>
          <a className="button button--outline" href={contactLinks.email}>
            Send by email
          </a>
          <button
            className="button button--quiet"
            onClick={() => setSubmitted(null)}
            type="button"
          >
            Edit request
          </button>
        </div>
      </section>
    );
  }

  return (
    <form className="quote-form" noValidate onSubmit={handleSubmit}>
      <div className="quote-form__intro">
        <h2>Tell us what you need.</h2>
        <p>
          Add your business and destination details. We will prepare a message
          you can send to our team.
        </p>
      </div>

      {Object.keys(errors).length > 0 ? (
        <div className="quote-form__errors" role="alert">
          <p>Check the following before continuing:</p>
          <ul>
            {Object.values(errors).map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="quote-form__fields">
        <label className="form-field">
          <span>Your name</span>
          <input
            aria-describedby={errors.name ? "quote-name-error" : undefined}
            aria-invalid={Boolean(errors.name)}
            autoComplete="name"
            maxLength={100}
            name="name"
            onChange={(event) => updateField("name", event.target.value)}
            value={fields.name}
          />
          {errors.name ? (
            <span className="form-field__error" id="quote-name-error">
              {errors.name}
            </span>
          ) : null}
        </label>

        <label className="form-field">
          <span>Company</span>
          <input
            aria-describedby={errors.company ? "quote-company-error" : undefined}
            aria-invalid={Boolean(errors.company)}
            autoComplete="organization"
            maxLength={150}
            name="company"
            onChange={(event) => updateField("company", event.target.value)}
            value={fields.company}
          />
          {errors.company ? (
            <span className="form-field__error" id="quote-company-error">
              {errors.company}
            </span>
          ) : null}
        </label>

        <label className="form-field">
          <span>Country</span>
          <input
            aria-describedby={errors.country ? "quote-country-error" : undefined}
            aria-invalid={Boolean(errors.country)}
            autoComplete="country-name"
            maxLength={100}
            name="country"
            onChange={(event) => updateField("country", event.target.value)}
            value={fields.country}
          />
          {errors.country ? (
            <span className="form-field__error" id="quote-country-error">
              {errors.country}
            </span>
          ) : null}
        </label>

        <fieldset
          aria-describedby={
            errors.products ? "quote-products-error" : undefined
          }
          aria-invalid={Boolean(errors.products)}
          className="quote-form__products"
          tabIndex={-1}
        >
          <legend>Products on your enquiry list</legend>
          {selectedProducts.length > 0 ? (
            <ul>
              {selectedProducts.map((product) => (
                <li key={product.slug}>
                  <span>
                    <strong>{product.name}</strong>
                    <small>
                      {product.originMark} · {product.origin}
                    </small>
                  </span>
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
          ) : (
            <div className="quote-form__empty-products">
              <p>
                No products selected. Browse the catalogue and add the items
                you would like us to quote.
              </p>
              <Link className="text-link" href="/products">
                Browse products
              </Link>
            </div>
          )}
          {errors.products ? (
            <span className="form-field__error" id="quote-products-error">
              {errors.products}
            </span>
          ) : null}
        </fieldset>

        <label className="form-field">
          <span>Approximate quantity</span>
          <input
            aria-describedby={
              errors.quantity ? "quote-quantity-error" : undefined
            }
            aria-invalid={Boolean(errors.quantity)}
            maxLength={120}
            name="quantity"
            onChange={(event) => updateField("quantity", event.target.value)}
            placeholder="For example, 500 units or 2 tonnes"
            value={fields.quantity}
          />
          {errors.quantity ? (
            <span className="form-field__error" id="quote-quantity-error">
              {errors.quantity}
            </span>
          ) : null}
        </label>

        <label className="form-field quote-form__message">
          <span>Message <small>(optional)</small></span>
          <textarea
            maxLength={2000}
            name="message"
            onChange={(event) => updateField("message", event.target.value)}
            rows={5}
            value={fields.message}
          />
        </label>
      </div>

      <p className="quote-form__privacy">
        This form does not submit to a server. After validation, choose WhatsApp
        or email to send the request yourself.
      </p>
      <button className="button button--primary" type="submit">
        Prepare quote request
      </button>
    </form>
  );
}
