
import Link from "next/link";
import type { Property } from "@/lib/properties";
import { formatPrice } from "@/lib/properties";

type PropertyCardProps = {
  property: Property;
};

export default function PropertyCard({
  property,
}: PropertyCardProps) {
  return (
    <article className="property-card">
      <Link
        href={`/properties/${property.slug}`}
        className="property-image-link"
      >
        <img
          src={property.image}
          alt={property.title}
          className="property-card-image"
        />

        <span className="property-category">
          {property.category}
        </span>

        {property.featured && (
          <span className="featured-label">
            Featured
          </span>
        )}

        {property.isDemo && (
          <span className="demo-label">
            Sample listing
          </span>
        )}
      </Link>

      <div className="property-card-content">
        <p className="property-location">
          <span aria-hidden="true">📍</span>{" "}
          {property.location}
        </p>

        <h3>
          <Link href={`/properties/${property.slug}`}>
            {property.title}
          </Link>
        </h3>

        <div className="property-details">
          {property.bedrooms !== undefined && (
            <span>{property.bedrooms} Bedrooms</span>
          )}

          {property.bathrooms !== undefined && (
            <span>{property.bathrooms} Bathrooms</span>
          )}

          {property.size && (
            <span>{property.size}</span>
          )}
        </div>

        <div className="property-card-bottom">
          <div>
            <strong>{formatPrice(property.price)}</strong>
            <small>{property.priceLabel}</small>
          </div>

          <Link
            href={`/properties/${property.slug}`}
            className="view-property"
          >
            View Property &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
