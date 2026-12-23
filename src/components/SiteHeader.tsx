
"use client";

import Link from "next/link";
import { useState } from "react";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" onClick={closeMenu}>
          <span className="brand-mark">N</span>
          <span className="brand-name">
            <strong>NANYUKI</strong>
            <small>PROPERTIES</small>
          </span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`navigation ${menuOpen ? "navigation-open" : ""}`}>
          <Link href="/" onClick={closeMenu}>Home</Link>
          <Link href="/properties" onClick={closeMenu}>Properties</Link>
          <Link href="/properties?category=House" onClick={closeMenu}>Houses</Link>
          <Link href="/properties?category=Rental" onClick={closeMenu}>Rentals</Link>
          <Link href="/properties?category=Land" onClick={closeMenu}>Land</Link>
          <Link href="/#about" onClick={closeMenu}>About</Link>
          <Link href="/#contact" onClick={closeMenu}>Contact</Link>

          <Link
            href="/#contact"
            className="header-cta"
            onClick={closeMenu}
          >
            Get in Touch
          </Link>
        </nav>
      </div>
    </header>
  );
}
