import { Suspense } from "react";
import MarketplaceClient from "./MarketplaceClient";

type PageProps = {
  searchParams: Promise<{
    category?: string;
  }>;
};

async function MarketplaceContent({
  searchParams,
}: PageProps) {
  const params = await searchParams;

  return (
    <MarketplaceClient
      initialCategory={params.category ?? "All categories"}
    />
  );
}

export default function PropertiesPage({
  searchParams,
}: PageProps) {
  return (
    <Suspense
      fallback={
        <main className="marketplace-page">
          <div className="marketplace-container">
            <p>Loading properties...</p>
          </div>
        </main>
      }
    >
      <MarketplaceContent searchParams={searchParams} />
    </Suspense>
  );
}
