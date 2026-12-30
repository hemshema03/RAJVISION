import Image from "next/image";
import { business } from "@/data/business";

const quickLinks = [
  ["Home", "#home"],
  ["Services", "#services"],
  ["Internet Plans", "#plans"],
  ["About", "#about"],
  ["FAQs", "#faqs"],
  ["Contact", "#contact"],
];

export default function Footer() {
  const copyrightYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <a className="footer-logo-box" href="#home" aria-label="Back to home">
            <Image
              src={business.logo}
              alt="Raj Vision Cable TV"
              width={342}
              height={331}
            />
          </a>
          <p>Local fibre internet connection help and cable TV enquiries.</p>
        </div>
        <div className="footer-column">
          <h2>Quick links</h2>
          <ul>
            {quickLinks.map(([label, href]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-column">
          <h2>Services</h2>
          <ul>
            <li>
              <a href="#plans">Fibre Internet</a>
            </li>
            <li>
              <a href="#contact">Digital Cable TV</a>
            </li>
            <li>
              <a href="#contact">Internet + Cable TV</a>
            </li>
          </ul>
          <h2 className="footer-phone-heading">Call us</h2>
          <ul>
            {business.phones.map((phone) => (
              <li key={phone.href}>
                <a href={phone.href}>{phone.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-column footer-business">
          <h2>Business details</h2>
          <p>
            <strong>Enterprise name:</strong> {business.legalName}
          </p>
          <p>
            <strong>{business.registrationLabel}:</strong> {business.msmeNumber}
          </p>
          <p>
            <strong>Registered address:</strong> {business.address},{" "}
            {business.country}
          </p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {copyrightYear} {business.tradeName}</span>
        <span>{business.locationLabel}, {business.region}</span>
      </div>
    </footer>
  );
}
