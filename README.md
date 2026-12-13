# Shviraya Exports

The design-only corporate, catalogue and enquiry website for Shviraya Exports
Pvt Ltd, based in New Delhi. The site introduces the company, presents sample
import and export products, and helps buyers prepare a bulk quote request.

This is not an ecommerce site. It has no cart, checkout, online payment,
customer account or backend submission.

## Run locally

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Available checks and production commands:

```bash
npm run lint
npm run build
npm run start
```

`npm run start` serves the most recent production build.

## Site routes

- `/` — company overview, trade directions and editorial category showcases
- `/about` — company profile, values and sourcing approach
- `/products` — searchable product catalogue with Grid and Ledger views
- `/products/[slug]` — product details, specifications and related products
- `/quote` — enquiry list and quote-request preparation
- `/contact` — contact details and location directions
- `/shipping` — shipping and commercial terms to confirm per enquiry

## Product catalogue

Product records are maintained in `src/data/products.json`. The typed data
checks and category labels are in `src/lib/products.ts`. Product illustrations
are local SVG placeholders in `public/products/`; replace them with approved
product photography before launch.

MOQ, packaging, certification and shipping details in the sample catalogue
must be confirmed for each product and destination.

## Enquiry flow

Buyers add products to the shared enquiry list, then either:

- prepare a quote request and open a pre-filled WhatsApp or email draft; or
- send the selected product list directly in a WhatsApp message.

Form validation and the confirmation state run in the browser. The form does
not send or store information on a server; the buyer chooses whether to send
the prepared message from WhatsApp or their email application. The enquiry
list is held in page-session memory and resets after a full reload.

## Before launch

Confirm business hours, company identifiers, product availability and
specifications, certificates, MOQ, packaging, payment arrangements, shipping
terms and approved product imagery with the company. The contact-page map is a
schematic placeholder; its directions link opens a map search for the supplied
New Delhi address.
