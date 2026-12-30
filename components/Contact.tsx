import { business, directionsUrl } from "@/data/business";

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="container contact-grid">
        <div className="contact-copy">
          <p className="section-kicker">Talk to a local person</p>
          <h2 className="section-heading">Get a new connection</h2>
          <p>
            Call or WhatsApp to check service availability, compare plans or ask
            about cable TV packages.
          </p>
          <div className="contact-phone-list">
            <a
              className="button button-dark"
              href={business.phones[0].href}
            >
              Call {business.phones[0].label}
            </a>
            <a
              className="button button-dark"
              href={business.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp Raj Vision at ${business.whatsapp.label}`}
            >
              WhatsApp {business.whatsapp.label}
            </a>
          </div>
        </div>
        <div className="contact-address">
          <h3>Visit or get directions</h3>
          <address>
            {business.displayName}
            <br />
            {business.address}
            <br />
            {business.country}
          </address>
          <a
            className="button button-dark"
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get Directions ↗
          </a>
        </div>
      </div>
    </section>
  );
}
