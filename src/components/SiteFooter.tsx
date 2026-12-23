
import Link from "next/link";
import { contact } from "@/lib/contact";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">

        <div className="footer-about">
          <Link href="/" className="footer-brand">
            NANYUKI PROPERTIES
          </Link>

          <p>
            Your destination for discovering property
            opportunities in Nanyuki and surrounding areas.
            Explore houses, rentals, land and holiday stays.
          </p>
        </div>

        <div className="footer-column">
          <h3>Explore</h3>
          <Link href="/properties">All Properties</Link>
          <Link href="/properties?category=House">Houses</Link>
          <Link href="/properties?category=Rental">Rentals</Link>
          <Link href="/properties?category=Land">Land and Plots</Link>
          <Link href="/properties?category=Holiday%20stay">
            Holiday Stays
          </Link>
        </div>

        <div className="footer-column">
          <h3>Company</h3>
          <Link href="/#about">About Us</Link>
          <Link href="/#contact">Contact Us</Link>
          <Link href="/properties">Browse Properties</Link>
        </div>

        <div className="footer-column">
          <h3>Contact Us</h3>

          <p>Nanyuki, Laikipia County, Kenya</p>

          <a href={contact.phoneLink}>
            {contact.phone}
          </a>

          <a href={contact.emailLink}>
            {contact.email}
          </a>

          <a
            href={contact.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp Us
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Nanyuki Properties.
          All rights reserved.
        </p>

        <p>Discover. Connect. Find Your Place.</p>
      </div>
    </footer>
  );
}
