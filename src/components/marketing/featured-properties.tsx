import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PropertyCard } from "@/components/marketing/property-card";
import { SectionHeading } from "@/components/marketing/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { getFeaturedProperties } from "@/lib/mock-data";

export function FeaturedProperties() {
  const featured = getFeaturedProperties().slice(0, 6);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col items-end justify-between gap-6 sm:flex-row">
        <SectionHeading
          align="left"
          eyebrow="Featured Listings"
          title="Handpicked premium properties"
          description="A curated selection of our finest homes, chosen for their design, location, and lasting value."
          className="mx-0"
        />
        <Reveal>
          <Button asChild variant="outline">
            <Link href="/properties">
              View all properties <ArrowRight />
            </Link>
          </Button>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((property, i) => (
          <Reveal key={property.id} delay={i}>
            <PropertyCard property={property} priority={i < 3} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
