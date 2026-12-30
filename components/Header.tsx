"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { business } from "@/data/business";
import Icon from "@/components/Icons";

const links = [
  ["Home", "#home"],
  ["Services", "#services"],
  ["Internet Plans", "#plans"],
  ["About", "#about"],
  ["FAQs", "#faqs"],
  ["Contact", "#contact"],
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setMenuOpen(false);
  }

  function closeMenuFromKeyboard(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape") {
      closeMenu();
      menuButtonRef.current?.focus();
    }
  }

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-location">
            <Icon name="pin" size={15} />
            <span>{business.locationLabel}</span>
          </div>
          <div className="topbar-phones" aria-label="Call our local team">
            {business.phones.map((phone) => (
              <a href={phone.href} key={phone.href}>
                {phone.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <a
            className="brand"
            href="#home"
            aria-label={`${business.displayName} home`}
          >
            <Image
              src={business.logo}
              alt="Raj Vision Cable TV"
              width={342}
              height={331}
              priority
            />
          </a>
          <nav
            id="primary-navigation"
            className="primary-nav"
            data-open={menuOpen}
            aria-label="Main navigation"
            onKeyDown={closeMenuFromKeyboard}
          >
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={closeMenu}>
                {label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <a
              className="header-call"
              href={business.phones[0].href}
              aria-label={`Call ${business.phones[0].label}`}
            >
              <Icon name="phone" size={18} />
              <span>Call</span>
            </a>
            <a className="button button-dark" href="#contact" onClick={closeMenu}>
              Get a Connection
            </a>
            <button
              ref={menuButtonRef}
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-controls="primary-navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((isOpen) => !isOpen)}
            >
              <Icon name="menu" size={21} />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
