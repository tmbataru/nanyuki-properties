
import MarketplaceClient from "./MarketplaceClient";

type PageProps = {
  searchParams: Promise<{
    category?: string;
  }>;
};

export default async function PropertiesPage({
  searchParams,
}: PageProps) {
  const params = await searchParams;

  return (
    <MarketplaceClient
      initialCategory={params.category ?? "All categories"}
    />
  );
}
