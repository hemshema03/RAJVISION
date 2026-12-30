import Image from "next/image";
import { readylinkCatalog } from "@/data/readylink-plans";

export default function Partner() {
  return (
    <section className="container partner-section" aria-label="Internet provider">
      <div className="partner-card">
        <a
          className="partner-logo-link"
          href={readylinkCatalog.providerUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit Readylink Internet Services Limited (external website)"
        >
          <Image
            src="/images/readylink-logo.png"
            alt="Readylink logo"
            width={128}
            height={128}
          />
        </a>
        <div>
          <p className="partner-eyebrow">Our Internet Service Provider Partner</p>
          <p className="partner-copy">
            Readylink provides the internet connection. Raj Vision helps you
            choose a plan, check availability and arrange a new connection in
            Vellamadai, Coimbatore.
          </p>
        </div>
        <div className="partner-links">
          <a
            className="text-link"
            href={readylinkCatalog.tariffUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Readylink&apos;s tariff page (external) ↗
          </a>
          <a
            className="text-link"
            href={readylinkCatalog.termsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Provider terms (external) ↗
          </a>
        </div>
      </div>
    </section>
  );
}
