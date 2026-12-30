import Image from "next/image";
import { business } from "@/data/business";
import Icon from "@/components/Icons";

export default function Hero() {
  return (
    <>
      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-media">
          <Image
            className="hero-image"
            src="/images/hero-home.jpg"
            alt="Bright, modern living room with a wide sofa and natural light"
            fill
            sizes="(max-width: 640px) 100vw, 66vw"
            preload
          />
        </div>
        <span className="hero-lime-accent" aria-hidden="true" />
        <div className="hero-content">
          <div className="hero-copy">
            <p className="hero-location">
              <span className="hero-location-mark" aria-hidden="true" />
              {business.displayName} · {business.locationLabel}
            </p>
            <h1 id="hero-title">
              High-speed fibre internet and cable TV for your home
            </h1>
            <p className="hero-description">
              Compare Readylink plans and talk to our local team about a new
              connection at your address.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#plans">
                View Internet Plans <Icon name="arrow" size={18} />
              </a>
              <a
                className="button button-light"
                href={business.phones[0].href}
              >
                Call {business.phones[0].label}
              </a>
            </div>
          </div>
        </div>
      </section>
      <div className="availability-band">
        <div className="container availability-inner">
          <p>Is service available on your street?</p>
          <a href={business.phones[0].href}>
            Call to check availability <Icon name="arrow" size={17} />
          </a>
        </div>
      </div>
    </>
  );
}
