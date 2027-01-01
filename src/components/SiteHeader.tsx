
"use client";

import Link from "next/link";
import { useState } from "react";
import { contact } from "@/lib/contact";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner">

        <Link
          href="/"
          className="brand"
          onClick={closeMenu}
        >
          <span className="brand-mark">N</span>

          <span className="brand-name">
            <strong>NANYUKI</strong>
            <small>PROPERTIES</small>
          </span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav
          className={`navigation ${
            menuOpen ? "navigation-open" : ""
          }`}
          aria-label="Main navigation"
        >
          <Link href="/" onClick={closeMenu}>
            Home
          </Link>

          <Link href="/properties" onClick={closeMenu}>
            Properties
          </Link>

          <Link
            href="/properties?category=House"
            onClick={closeMenu}
          >
            Houses
          </Link>

          <Link
            href="/properties?category=Rental"
            onClick={closeMenu}
          >
            Rentals
          </Link>

          <Link
            href="/properties?category=Land"
            onClick={closeMenu}
          >
            Land
          </Link>

          <Link href="/#about" onClick={closeMenu}>
            About
          </Link>

          <Link href="/#contact" onClick={closeMenu}>
            Contact
          </Link>

          <a
            href={contact.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="header-cta"
            onClick={closeMenu}
          >
            WhatsApp Us
          </a>
        </nav>

      </div>
    </header>
  );
}
