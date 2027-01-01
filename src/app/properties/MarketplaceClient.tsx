
"use client";

import { useMemo, useState } from "react";
import PropertyCard from "@/components/PropertyCard";
import {
  properties,
  formatPrice,
  type PropertyCategory,
} from "@/lib/properties";

const categories = [
  "All categories",
  "House",
  "Rental",
  "Land",
  "Hotel",
  "BnB",
  "Commercial",
  "Holiday stay",
];

type MarketplaceClientProps = {
  initialCategory: string;
};

export default function MarketplaceClient({
  initialCategory,
}: MarketplaceClientProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(
    categories.includes(initialCategory)
      ? initialCategory
      : "All categories"
  );
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("featured");

  const filteredProperties = useMemo(() => {
    let results = properties.filter((property) => {
      const term = search.toLowerCase().trim();

      const matchesSearch =
        !term ||
        property.title.toLowerCase().includes(term) ||
        property.location.toLowerCase().includes(term) ||
        property.description.toLowerCase().includes(term) ||
        property.category.toLowerCase().includes(term);

      const matchesCategory =
        category === "All categories" ||
        property.category === category;

      const matchesMin =
        minPrice === "" ||
        property.price >= Number(minPrice);

      const matchesMax =
        maxPrice === "" ||
        property.price <= Number(maxPrice);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesMin &&
        matchesMax
      );
    });

    if (sort === "price-low") {
      results = [...results].sort(
        (a, b) => a.price - b.price
      );
    }

    if (sort === "price-high") {
      results = [...results].sort(
        (a, b) => b.price - a.price
      );
    }

    if (sort === "featured") {
      results = [...results].sort(
        (a, b) => Number(b.featured) - Number(a.featured)
      );
    }

    return results;
  }, [search, category, minPrice, maxPrice, sort]);

  function clearFilters() {
    setSearch("");
    setCategory("All categories");
    setMinPrice("");
    setMaxPrice("");
    setSort("featured");
  }

  return (
    <main className="marketplace-page">
      <section className="marketplace-hero">
        <div className="marketplace-hero-inner">
          <p className="section-eyebrow">
            THE NANYUKI PROPERTY MARKETPLACE
          </p>

          <h1>
            Find the right property.
            <br />
            <span>Make your next move.</span>
          </h1>

          <p>
            Explore houses, rentals, land, hotels,
            BnBs and commercial opportunities.
          </p>
        </div>
      </section>

      <section className="marketplace-container">
        <div className="marketplace-heading">
          <div>
            <p className="marketplace-eyebrow">
              PROPERTY DISCOVERY
            </p>
            <h2>Explore properties</h2>
            <p>
              Find opportunities that match your needs.
            </p>
          </div>

          <span className="marketplace-count">
            {filteredProperties.length} listings
          </span>
        </div>

        <div className="marketplace-filter-panel">
          <div className="marketplace-search">
            <label htmlFor="property-search">
              Search properties
            </label>

            <input
              id="property-search"
              type="search"
              placeholder="Property name, location or category"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="marketplace-filter-grid">
            <div>
              <label htmlFor="property-category">
                Property category
              </label>

              <select
                id="property-category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="minimum-price">
                Minimum price (KES)
              </label>

              <input
                id="minimum-price"
                type="number"
                min="0"
                placeholder="Minimum"
                value={minPrice}
                onChange={(event) => setMinPrice(event.target.value)}
              />
            </div>

            <div>
              <label htmlFor="maximum-price">
                Maximum price (KES)
              </label>

              <input
                id="maximum-price"
                type="number"
                min="0"
                placeholder="Maximum"
                value={maxPrice}
                onChange={(event) => setMaxPrice(event.target.value)}
              />
            </div>

            <div>
              <label htmlFor="property-sort">
                Sort listings
              </label>

              <select
                id="property-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                <option value="featured">Featured first</option>
                <option value="price-low">Price: Low to high</option>
                <option value="price-high">Price: High to low</option>
              </select>
            </div>
          </div>

          <button
            type="button"
            className="marketplace-clear-button"
            onClick={clearFilters}
          >
            Clear all filters
          </button>
        </div>

        <div className="marketplace-results-heading">
          <h3>
            {category === "All categories"
              ? "Available properties"
              : `${category} listings`}
          </h3>

          <span>
            Showing {filteredProperties.length} results
          </span>
        </div>

        {filteredProperties.length > 0 ? (
          <div className="marketplace-property-grid">
            {filteredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
              />
            ))}
          </div>
        ) : (
          <div className="marketplace-empty">
            <div className="marketplace-empty-icon">
              Γîò
            </div>

            <h3>No matching properties found</h3>

            <p>
              Try changing your search or adjusting your
              filters. New listings will appear here as
              inventory is added.
            </p>

            <button
              type="button"
              className="primary-button"
              onClick={clearFilters}
            >
              View all properties
            </button>
          </div>
        )}

        <p className="marketplace-disclaimer">
          Demonstration listings are illustrative and have
          not been independently verified. Confirm property
          details, ownership and availability before making
          any transaction.
        </p>
      </section>
    </main>
  );
}
