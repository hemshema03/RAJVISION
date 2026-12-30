import About from "@/components/About";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Partner from "@/components/Partner";
import PlanPicker from "@/components/PlanPicker";
import Services from "@/components/Services";
import { business } from "@/data/business";

const localBusinessData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: business.displayName,
  legalName: business.legalName,
  telephone: business.phones[0].label,
  url: business.siteUrl,
  logo: `${business.siteUrl}${business.logo}`,
  identifier: {
    "@type": "PropertyValue",
    propertyID: business.registrationLabel,
    value: business.msmeNumber,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: business.streetAddress,
    addressLocality: business.locality,
    addressRegion: business.region,
    postalCode: business.postalCode,
    addressCountry: business.countryCode,
  },
  description:
    "Raj Vision is based in Vellamadai, Coimbatore. We help households choose cable TV packages and arrange Readylink fibre internet connections.",
};

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <Services />
        <Partner />
        <PlanPicker />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessData) }}
      />
    </>
  );
}
