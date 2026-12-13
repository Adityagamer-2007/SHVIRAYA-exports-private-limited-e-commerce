import type { Metadata } from "next";
import Link from "next/link";
import { LotusDivider } from "@/components/lotus-divider";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Shviraya Exports in New Delhi by email, phone or WhatsApp for product and bulk supply enquiries.",
};

const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=L-2%2FB%2C%20Mohan%20Garden%2C%20Nawada%2C%20New%20Delhi%20110059";

export default function ContactPage() {
  return (
    <div className="editorial-page contact-page">
      <header className="editorial-page__heading">
        <p className="eyebrow">Speak with our team</p>
        <h1>Let’s discuss your requirement.</h1>
        <p>
          Share the product, quantity and destination. We can confirm what
          information is needed to prepare a quote.
        </p>
      </header>

      <LotusDivider />

      <div className="contact-layout">
        <section aria-labelledby="contact-details-title" className="contact-details">
          <p className="eyebrow">New Delhi, India</p>
          <h2 id="contact-details-title">Contact details</h2>
          <address>
            L-2/B, Mohan Garden, Nawada,
            <br />
            New Delhi 110059, India
          </address>
          <dl className="contact-methods">
            <div>
              <dt>Email</dt>
              <dd>
                <a href="mailto:Shvirayaexports@gmail.com">
                  Shvirayaexports@gmail.com
                </a>
              </dd>
            </div>
            <div>
              <dt>Phone and WhatsApp</dt>
              <dd>
                <a href="tel:+919999934141">+91 99999 34141</a>
              </dd>
            </div>
            <div>
              <dt>Business hours</dt>
              <dd>To be confirmed with the team.</dd>
            </div>
          </dl>
          <div className="contact-actions">
            <a
              className="button button--primary"
              href="https://wa.me/919999934141?text=Hello%20Shviraya%20Exports%2C%20I%20would%20like%20to%20discuss%20a%20product%20enquiry."
              rel="noreferrer"
              target="_blank"
            >
              WhatsApp our team
            </a>
            <Link className="button button--outline" href="/quote">
              Request a quote
            </Link>
          </div>
        </section>

        <section aria-labelledby="contact-map-title" className="contact-location">
          <div
            aria-label="Schematic map placeholder for Mohan Garden, Nawada, New Delhi"
            className="contact-map"
            role="img"
          >
            <svg aria-hidden="true" viewBox="0 0 640 420">
              <path d="M-20 120 660 330M80-20 250 450M390-20 330 450M660 50 0 370" />
              <path d="M-20 220 660 100M170-20 540 450" />
              <circle cx="345" cy="208" r="13" />
              <circle cx="345" cy="208" r="28" />
            </svg>
            <span className="contact-map__label">
              <strong>Mohan Garden</strong>
              <span>Nawada · New Delhi</span>
            </span>
          </div>
          <div className="contact-location__caption">
            <div>
              <p className="eyebrow">Our address</p>
              <h2 id="contact-map-title">Mohan Garden, Nawada</h2>
              <p>Map illustration is indicative, not a live location feed.</p>
            </div>
            <a href={mapsUrl} rel="noreferrer" target="_blank">
              Open directions
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
