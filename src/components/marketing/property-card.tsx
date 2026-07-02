import Image from "next/image";
import Link from "next/link";
import { Bath, BedDouble, MapPin, Maximize, Car } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { FavoriteButton } from "@/components/marketing/favorite-button";
import { formatCurrency } from "@/lib/format";
import { propertyStatusVariant } from "@/lib/status";
import { cn } from "@/lib/utils";
import type { Property } from "@/lib/types";

export function PropertyCard({
  property,
  layout = "grid",
  priority = false,
}: {
  property: Property;
  layout?: "grid" | "list";
  priority?: boolean;
}) {
  const isList = layout === "list";

  return (
    <Link
      href={`/properties/${property.id}`}
      className={cn(
        "group relative flex overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isList ? "flex-col sm:flex-row" : "flex-col",
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden",
          isList ? "sm:w-72 sm:shrink-0" : "w-full",
        )}
      >
        <div className={cn("relative", isList ? "h-56 sm:h-full" : "h-60")}>
          <Image
            src={property.images[0]}
            alt={property.title}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        </div>

        <div className="absolute left-3 top-3 flex items-center gap-2">
          <Badge variant={propertyStatusVariant[property.status]}>
            {property.status}
          </Badge>
          {property.featured && <Badge variant="accent">Featured</Badge>}
        </div>

        <div className="absolute right-3 top-3">
          <FavoriteButton propertyTitle={property.title} />
        </div>

        <div className="absolute bottom-3 left-3">
          <span className="rounded-lg bg-black/40 px-3 py-1.5 text-lg font-semibold text-white backdrop-blur-md">
            {formatCurrency(property.price)}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-1 flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" />
          <span className="line-clamp-1">
            {property.address}, {property.city}
          </span>
        </div>
        <h3 className="font-display text-xl font-semibold tracking-tight transition-colors group-hover:text-primary">
          {property.title}
        </h3>

        {isList && (
          <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
            {property.description}
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-4 pt-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <BedDouble className="h-4 w-4 text-primary/70" />
            {property.bedrooms} Beds
          </span>
          <span className="flex items-center gap-1.5">
            <Bath className="h-4 w-4 text-primary/70" />
            {property.bathrooms} Baths
          </span>
          <span className="flex items-center gap-1.5">
            <Car className="h-4 w-4 text-primary/70" />
            {property.garage}
          </span>
          <span className="flex items-center gap-1.5">
            <Maximize className="h-4 w-4 text-primary/70" />
            {property.area.toLocaleString()} ft²
          </span>
        </div>
      </div>
    </Link>
  );
}
