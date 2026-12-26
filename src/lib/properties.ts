
export type PropertyCategory =
  | "House"
  | "Rental"
  | "Land"
  | "Hotel"
  | "BnB"
  | "Commercial"
  | "Holiday stay";

export type Property = {
  id: number;
  slug: string;
  title: string;
  category: PropertyCategory;
  location: string;
  price: number;
  priceLabel: string;
  description: string;
  image: string;
  bedrooms?: number;
  bathrooms?: number;
  size?: string;
  featured: boolean;
  isDemo: boolean;
};

export const properties: Property[] = [
  {
    id: 1,
    slug: "modern-family-home-nanyuki",
    title: "Modern Family Home",
    category: "House",
    location: "Nanyuki, Laikipia",
    price: 18500000,
    priceLabel: "For Sale",
    description:
      "Illustrative family home listing with spacious living areas and contemporary design.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85",
    bedrooms: 4,
    bathrooms: 3,
    size: "Family home",
    featured: true,
    isDemo: true,
  },
  {
    id: 2,
    slug: "modern-rental-apartment-nanyuki",
    title: "Modern Rental Apartment",
    category: "Rental",
    location: "Nanyuki, Laikipia",
    price: 35000,
    priceLabel: "Per Month",
    description:
      "Illustrative rental apartment with comfortable modern accommodation.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    bedrooms: 2,
    bathrooms: 2,
    size: "Apartment",
    featured: true,
    isDemo: true,
  },
  {
    id: 3,
    slug: "prime-residential-plot-nanyuki",
    title: "Prime Residential Plot",
    category: "Land",
    location: "Nanyuki, Laikipia County",
    price: 2500000,
    priceLabel: "For Sale",
    description:
      "Illustrative residential land listing. Acreage, title and location require verification.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85",
    size: "Residential plot",
    featured: true,
    isDemo: true,
  },
  {
    id: 4,
    slug: "mountain-view-holiday-villa",
    title: "Mountain View Holiday Villa",
    category: "Holiday stay",
    location: "Nanyuki, Laikipia",
    price: 25000,
    priceLabel: "Per Night",
    description:
      "Illustrative holiday accommodation with a relaxing setting and modern interiors.",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85",
    bedrooms: 3,
    bathrooms: 2,
    size: "Holiday villa",
    featured: true,
    isDemo: true,
  },
];

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(price);
}
