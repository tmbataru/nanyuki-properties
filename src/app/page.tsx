
import Link from "next/link";
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/lib/properties";
import { contact } from "@/lib/contact";

const categories = [
  {
    title: "Hotels",
    description: "Discover hotels and accommodation in Nanyuki.",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85",
    href: "/properties?category=Hotel",
  },
  {
    title: "B&Bs and Guest Houses",
    description: "Find welcoming places for your next stay.",
    image:
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=900&q=85",
    href: "/properties?category=B%26B",
  },
  {
    title: "Land and Plots",
    description: "Explore residential and investment land.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=85",
    href: "/properties?category=Land",
  },
  {
    title: "Rental Properties",
    description: "Discover houses, apartments and rental units.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",
    href: "/properties?category=Rental",
  },
];

const benefits = [
  {
    number: "01",
    title: "Local Property Discovery",
    description:
      "Explore property and accommodation opportunities across Nanyuki and surrounding areas.",
  },
  {
    number: "02",
    title: "Professional Presentation",
    description:
      "Discover listings presented with photographs, useful details and clear property information.",
  },
  {
    number: "03",
    title: "Direct Enquiries",
    description:
      "Connect with property owners, authorised agents and accommodation providers.",
  },
  {
    number: "04",
    title: "Opportunities for Partners",
    description:
      "Give property owners and businesses a dedicated platform to showcase their offerings.",
  },
];

const whatsappMessage = encodeURIComponent(
  "Hello Nanyuki Properties. I am interested in listing my property or accommodation on your platform. Please share more information."
);

export default function HomePage() {
  const featuredProperties = properties
    .filter((property) => property.featured)
    .slice(0, 4);

  return (
    <div className="professional-home">

      {/* HERO SECTION */}

      <section className="premium-hero">
        <div className="premium-hero-overlay" />

        <div className="premium-hero-content">
          <span className="premium-eyebrow">
            YOUR PROPERTY AND ACCOMMODATION MARKETPLACE
          </span>

          <h1>
            Discover Your
            <br />
            Next <span>Opportunity.</span>
          </h1>

          <p>
            From beautiful homes and investment land to hotels,
            guest houses and holiday accommodation, discover
            property opportunities in Nanyuki and beyond.
          </p>

          <div className="hero-actions">
            <Link href="/properties" className="hero-primary-button">
              Explore Properties <span>â†’</span>
            </Link>

            <Link href="#list-with-us" className="hero-secondary-button">
              List Your Property
            </Link>
          </div>

          <div className="hero-location">
            <span>âŒ–</span>
            NANYUKI Â· LAIKIPIA COUNTY Â· KENYA
          </div>
        </div>

        <div className="hero-search-panel">
          <form action="/properties" method="get">
            <div className="hero-search-field">
              <label htmlFor="property-search">
                WHAT ARE YOU LOOKING FOR?
              </label>
              <input
                id="property-search"
                name="search"
                type="search"
                placeholder="Enter a property or location"
              />
            </div>

            <div className="hero-search-field">
              <label htmlFor="property-category">
                PROPERTY CATEGORY
              </label>
              <select id="property-category" name="category">
                <option value="">All categories</option>
                <option value="Hotel">Hotels</option>
                <option value="B&B">B&Bs and guest houses</option>
                <option value="Land">Land and plots</option>
                <option value="Rental">Rental properties</option>
                <option value="House">Houses</option>
                <option value="Holiday stay">Holiday stays</option>
              </select>
            </div>

            <button type="submit">
              Search <span>â†’</span>
            </button>
          </form>
        </div>
      </section>

      {/* CATEGORY SECTION */}

      <section className="marketplace-categories section-padding">
        <div className="professional-section-heading">
          <div>
            <span className="professional-eyebrow">
              EXPLORE THE MARKETPLACE
            </span>
            <h2>Find What You Are Looking For</h2>
            <p>
              Discover a range of property and accommodation
              opportunities in one convenient destination.
            </p>
          </div>

          <Link href="/properties" className="professional-text-link">
            Explore marketplace â†’
          </Link>
        </div>

        <div className="professional-category-grid">
          {categories.map((category) => (
            <Link
              href={category.href}
              className="professional-category-card"
              key={category.title}
            >
              <div className="professional-category-image">
                <img src={category.image} alt={category.title} />
              </div>

              <div className="professional-category-content">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <span>Explore category â†’</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED PROPERTIES */}

      <section className="professional-featured section-padding">
        <div className="professional-section-heading">
          <div>
            <span className="professional-eyebrow">
              PROPERTY OPPORTUNITIES
            </span>
            <h2>Explore Featured Properties</h2>
            <p>
              Browse property opportunities presented on
              the Nanyuki Properties platform.
            </p>
          </div>

          <Link href="/properties" className="professional-text-link">
            View all listings â†’
          </Link>
        </div>

        <div className="professional-property-grid">
          {featuredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
            />
          ))}
        </div>

        {featuredProperties.some((property) => property.isDemo) && (
          <p className="professional-demo-note">
            Some displayed properties are illustrative demonstration
            listings and are not verified offers.
          </p>
        )}
      </section>

      {/* WHY CHOOSE US */}

      <section className="professional-benefits section-padding">
        <div className="professional-section-heading centered-heading">
          <span className="professional-eyebrow">
            THE NANYUKI PROPERTIES DIFFERENCE
          </span>

          <h2>A Better Way to Discover Property</h2>

          <p>
            We are building a dedicated platform that connects
            property seekers with owners, agents and accommodation
            providers.
          </p>
        </div>

        <div className="professional-benefits-grid">
          {benefits.map((benefit) => (
            <article className="professional-benefit-card" key={benefit.number}>
              <span>{benefit.number}</span>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ACCOMMODATION PROMOTION */}

      <section className="accommodation-promotion">
        <div className="accommodation-image">
          <img
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1400&q=85"
            alt="Beautiful hotel accommodation"
          />
        </div>

        <div className="accommodation-content">
          <span className="professional-eyebrow">
            STAYS AND ACCOMMODATION
          </span>

          <h2>
            Discover Places to Stay in Nanyuki.
          </h2>

          <p>
            Explore hotels, B&Bs, guest houses and holiday
            accommodation. Find a place that suits your
            travel needs and connect directly with providers.
          </p>

          <Link
            href="/properties?category=Hotel"
            className="professional-dark-button"
          >
            Explore Accommodation â†’
          </Link>
        </div>
      </section>

      {/* PARTNER SECTION */}

      <section className="partner-section" id="list-with-us">
        <div className="partner-background" />

        <div className="partner-content">
          <span className="partner-eyebrow">
            FOR PROPERTY OWNERS, AGENTS AND BUSINESSES
          </span>

          <h2>
            Your Property Deserves
            <br />
            to Be <span>Seen.</span>
          </h2>

          <p>
            Showcase your property, hotel, guest house,
            rental or land on Nanyuki Properties.
            Connect with potential customers through a
            dedicated property discovery platform.
          </p>

          <div className="partner-benefits">
            <span>âœ“ Professional property presentation</span>
            <span>âœ“ Dedicated listing opportunities</span>
            <span>âœ“ Direct customer enquiries</span>
          </div>

          <a
            href={`${contact.whatsappLink}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="partner-button"
          >
            Become a Listing Partner â†’
          </a>

          <p className="partner-small-note">
            Contact our team to discuss listing options and
            partnership arrangements.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}

      <section className="professional-process section-padding">
        <div className="professional-section-heading centered-heading">
          <span className="professional-eyebrow">
            SIMPLE AND CONVENIENT
          </span>

          <h2>How Nanyuki Properties Works</h2>

          <p>
            A straightforward way for property seekers and
            property providers to connect.
          </p>
        </div>

        <div className="process-grid">
          <article>
            <span>01</span>
            <h3>Discover</h3>
            <p>
              Browse property listings and accommodation
              opportunities.
            </p>
          </article>

          <article>
            <span>02</span>
            <h3>Explore</h3>
            <p>
              Review photographs, descriptions, prices
              and property information.
            </p>
          </article>

          <article>
            <span>03</span>
            <h3>Connect</h3>
            <p>
              Contact the relevant owner, agent or
              accommodation provider.
            </p>
          </article>

          <article>
            <span>04</span>
            <h3>Take the Next Step</h3>
            <p>
              Arrange a viewing, make an enquiry or
              discuss a booking directly.
            </p>
          </article>
        </div>
      </section>

      {/* ABOUT SECTION */}

      <section className="professional-about section-padding" id="about">
        <div className="professional-about-image">
          <img
            src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1300&q=85"
            alt="Modern property surrounded by nature"
          />

          <div className="about-image-label">
            <span>OUR FOCUS</span>
            <strong>Nanyuki and Beyond</strong>
          </div>
        </div>

        <div className="professional-about-content">
          <span className="professional-eyebrow">
            ABOUT NANYUKI PROPERTIES
          </span>

          <h2>
            Connecting People with Property Opportunities.
          </h2>

          <p>
            Nanyuki Properties is being developed as a
            dedicated property and accommodation discovery
            platform serving Nanyuki and surrounding areas.
          </p>

          <p>
            Our aim is to make it easier for customers to
            discover properties while providing owners,
            agents and hospitality businesses with a
            professional platform to showcase their offerings.
          </p>

          <Link href="/#list-with-us" className="professional-text-link">
            Discover partnership opportunities â†’
          </Link>
        </div>
      </section>

      {/* FINAL CONTACT SECTION */}

      <section className="professional-contact">
        <div>
          <span className="professional-eyebrow">
            LET&apos;S START A CONVERSATION
          </span>

          <h2>Looking for a Property or Ready to List Yours?</h2>

          <p>
            Connect with the Nanyuki Properties team
            and let us help you take the next step.
          </p>
        </div>

        <div className="professional-contact-actions">
          <a
            href={contact.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="professional-contact-button"
          >
            WhatsApp Us
          </a>

          <a
            href={contact.emailLink}
            className="professional-contact-email"
          >
            Email Our Team
          </a>
        </div>
      </section>

    </div>
  );
}

