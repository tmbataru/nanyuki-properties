
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { properties, formatPrice } from "@/lib/properties";
import PropertyCard from "@/components/PropertyCard";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return properties.map((property) => ({
    slug: property.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const property = properties.find(
    (item) => item.slug === slug
  );

  if (!property) {
    return {
      title: "Property Not Found",
    };
  }

  return {
    title: `${property.title} | Nanyuki Properties`,
    description: property.description,
  };
}

export default async function PropertyDetailsPage({
  params,
}: PageProps) {
  const { slug } = await params;

  const property = properties.find(
    (item) => item.slug === slug
  );

  if (!property) {
    notFound();
  }

  const relatedProperties = properties
    .filter((item) => item.id !== property.id)
    .slice(0, 3);

  return (
    <main className="property-detail-page">
      <div className="property-detail-container">
        <div className="property-breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/properties">Properties</Link>
          <span>/</span>
          <span>{property.title}</span>
        </div>

        <div className="property-detail-header">
          <span className="detail-category">
            {property.category}
          </span>

          <h1>{property.title}</h1>
          <p>{property.location}</p>
        </div>

        <div className="property-detail-layout">
          <div className="property-detail-main">
            <div className="property-detail-gallery">
              <img
                src={property.image}
                alt={property.title}
                className="property-detail-image"
              />
            </div>

            <section className="property-overview">
              <h2>Property overview</h2>

              <div className="property-specifications">
                {property.bedrooms !== undefined && (
                  <div>
                    <strong>{property.bedrooms}</strong>
                    <span>Bedrooms</span>
                  </div>
                )}

                {property.bathrooms !== undefined && (
                  <div>
                    <strong>{property.bathrooms}</strong>
                    <span>Bathrooms</span>
                  </div>
                )}

                {property.size && (
                  <div>
                    <strong>{property.size}</strong>
                    <span>Property size or type</span>
                  </div>
                )}

                <div>
                  <strong>{property.category}</strong>
                  <span>Category</span>
                </div>
              </div>

              <h2>About this property</h2>
              <p>{property.description}</p>

              <h2>Location</h2>
              <p>{property.location}</p>

              {property.isDemo && (
                <div className="property-demo-notice">
                  This is a demonstration listing.
                  Images, prices and availability are
                  illustrative and must be verified
                  before any transaction.
                </div>
              )}
            </section>
          </div>

          <aside className="property-enquiry-card">
            <p className="enquiry-eyebrow">
              PROPERTY INFORMATION
            </p>

            <h2>{formatPrice(property.price)}</h2>
            <p>{property.priceLabel}</p>

            <hr />

            <h3>Interested in this property?</h3>

            <p>
              Explore more property opportunities
              across Nanyuki and its surroundings.
            </p>

            <Link
              href="/properties"
              className="detail-enquiry-button"
            >
              Browse more properties
            </Link>

            <Link
              href="/"
              className="detail-secondary-button"
            >
              Back to homepage
            </Link>
          </aside>
        </div>

        {relatedProperties.length > 0 && (
          <section className="related-properties">
            <h2>Explore more properties</h2>

            <div className="marketplace-property-grid">
              {relatedProperties.map((item) => (
                <PropertyCard
                  key={item.id}
                  property={item}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
