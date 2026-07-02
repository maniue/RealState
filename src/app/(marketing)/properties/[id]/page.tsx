import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Bath,
  BedDouble,
  Calendar,
  Car,
  Check,
  ChevronRight,
  Home,
  MapPin,
  Maximize,
} from "lucide-react";
import { PropertyGallery } from "@/components/marketing/property-gallery";
import { MortgageCalculator } from "@/components/marketing/mortgage-calculator";
import { PropertyMap } from "@/components/marketing/property-map";
import { AgentContactCard } from "@/components/marketing/agent-contact-card";
import { PropertyCard } from "@/components/marketing/property-card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { formatCurrency, formatNumber } from "@/lib/format";
import { propertyStatusVariant } from "@/lib/status";
import {
  getAgentById,
  getPropertyById,
  getPublishedProperties,
  getRelatedProperties,
} from "@/lib/mock-data";

export function generateStaticParams() {
  return getPublishedProperties().map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const property = getPropertyById(id);
  if (!property) return { title: "Property not found" };
  return {
    title: property.title,
    description: property.description.slice(0, 155),
  };
}

export default async function PropertyDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property = getPropertyById(id);
  if (!property) notFound();

  const agent = getAgentById(property.agentId);
  const related = getRelatedProperties(property);

  const facts = [
    { icon: BedDouble, label: "Bedrooms", value: property.bedrooms },
    { icon: Bath, label: "Bathrooms", value: property.bathrooms },
    { icon: Car, label: "Garage", value: property.garage },
    {
      icon: Maximize,
      label: "Area",
      value: `${formatNumber(property.area)} ft²`,
    },
    { icon: Home, label: "Type", value: property.type },
    { icon: Calendar, label: "Year Built", value: property.yearBuilt },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav className="mb-6 flex items-center gap-1.5 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/properties" className="hover:text-foreground">
          Properties
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="truncate text-foreground">{property.title}</span>
      </nav>

      <PropertyGallery images={property.images} title={property.title} />

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Badge variant={propertyStatusVariant[property.status]}>
                  {property.status}
                </Badge>
                {property.featured && <Badge variant="accent">Featured</Badge>}
              </div>
              <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                {property.title}
              </h1>
              <p className="mt-2 flex items-center gap-1.5 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                {property.address}, {property.city}, {property.state}{" "}
                {property.zip}
              </p>
            </div>
            <div className="text-right">
              <p className="font-display text-3xl font-semibold text-primary sm:text-4xl">
                {formatCurrency(property.price)}
              </p>
              <p className="text-sm text-muted-foreground">
                {formatCurrency(Math.round(property.price / property.area))} / ft²
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {facts.map((f) => (
              <div
                key={f.label}
                className="rounded-xl border border-border bg-card p-4"
              >
                <f.icon className="h-5 w-5 text-accent" />
                <p className="mt-2 text-lg font-semibold">{f.value}</p>
                <p className="text-xs text-muted-foreground">{f.label}</p>
              </div>
            ))}
          </div>

          <Separator className="my-8" />

          <section>
            <h2 className="font-display text-xl font-semibold">Description</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {property.description}
            </p>
          </section>

          <Separator className="my-8" />

          <section>
            <h2 className="font-display text-xl font-semibold">Amenities</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {property.amenities.map((a) => (
                <div
                  key={a}
                  className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2.5 text-sm"
                >
                  <span className="grid h-6 w-6 place-items-center rounded-md bg-accent/15 text-accent">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {a}
                </div>
              ))}
            </div>
          </section>

          <Separator className="my-8" />

          <section>
            <h2 className="mb-4 font-display text-xl font-semibold">Location</h2>
            <PropertyMap
              lat={property.lat}
              lng={property.lng}
              label={`${property.address}, ${property.city}`}
            />
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <AgentContactCard agent={agent} property={property} />
          <MortgageCalculator price={property.price} />
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-semibold tracking-tight">
            Related properties
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
