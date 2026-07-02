import type { Metadata } from "next";
import { PropertyListings } from "@/components/marketing/property-listings";
import { getPublishedProperties } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Properties",
  description:
    "Browse our full collection of premium residential properties for sale.",
};

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const properties = getPublishedProperties();

  return (
    <div>
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Our Collection
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Find your perfect property
          </h1>
          <p className="mt-3 max-w-xl text-muted-foreground">
            Explore our curated portfolio of premium homes. Use the filters to
            narrow down by price, location, size, and more.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <PropertyListings properties={properties} initialQuery={q ?? ""} />
      </div>
    </div>
  );
}
