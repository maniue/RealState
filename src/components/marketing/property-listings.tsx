"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { PropertyCard } from "@/components/marketing/property-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatCurrency } from "@/lib/format";
import { propertyTypes } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import type { Property } from "@/lib/types";

const PAGE_SIZE = 6;
const ANY = "any";

type SortKey = "featured" | "price-asc" | "price-desc" | "newest" | "oldest";

const sortLabels: Record<SortKey, string> = {
  featured: "Featured",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  newest: "Newest",
  oldest: "Oldest",
};

export function PropertyListings({
  properties,
  initialQuery = "",
}: {
  properties: Property[];
  initialQuery?: string;
}) {
  const cities = React.useMemo(
    () => Array.from(new Set(properties.map((p) => p.city))).sort(),
    [properties],
  );
  const maxPrice = React.useMemo(
    () => Math.max(...properties.map((p) => p.price)),
    [properties],
  );

  const [query, setQuery] = React.useState(initialQuery);
  const [type, setType] = React.useState<string>(ANY);
  const [city, setCity] = React.useState<string>(ANY);
  const [status, setStatus] = React.useState<string>(ANY);
  const [beds, setBeds] = React.useState<string>(ANY);
  const [baths, setBaths] = React.useState<string>(ANY);
  const [minArea, setMinArea] = React.useState<string>("");
  const [priceCap, setPriceCap] = React.useState<number>(maxPrice);
  const [sort, setSort] = React.useState<SortKey>("featured");
  const [view, setView] = React.useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = React.useState(false);
  const [page, setPage] = React.useState(1);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const result = properties.filter((p) => {
      if (
        q &&
        !`${p.title} ${p.address} ${p.city} ${p.type} ${p.state}`
          .toLowerCase()
          .includes(q)
      )
        return false;
      if (type !== ANY && p.type !== type) return false;
      if (city !== ANY && p.city !== city) return false;
      if (status !== ANY && p.status !== status) return false;
      if (beds !== ANY && p.bedrooms < Number(beds)) return false;
      if (baths !== ANY && p.bathrooms < Number(baths)) return false;
      if (minArea && p.area < Number(minArea)) return false;
      if (p.price > priceCap) return false;
      return true;
    });

    result.sort((a, b) => {
      switch (sort) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "newest":
          return +new Date(b.createdAt) - +new Date(a.createdAt);
        case "oldest":
          return +new Date(a.createdAt) - +new Date(b.createdAt);
        default:
          return Number(b.featured) - Number(a.featured) || b.views - a.views;
      }
    });
    return result;
  }, [properties, query, type, city, status, beds, baths, minArea, priceCap, sort]);

  React.useEffect(() => setPage(1), [
    query,
    type,
    city,
    status,
    beds,
    baths,
    minArea,
    priceCap,
    sort,
  ]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const activeFilters =
    (type !== ANY ? 1 : 0) +
    (city !== ANY ? 1 : 0) +
    (status !== ANY ? 1 : 0) +
    (beds !== ANY ? 1 : 0) +
    (baths !== ANY ? 1 : 0) +
    (minArea ? 1 : 0) +
    (priceCap < maxPrice ? 1 : 0);

  function reset() {
    setType(ANY);
    setCity(ANY);
    setStatus(ANY);
    setBeds(ANY);
    setBaths(ANY);
    setMinArea("");
    setPriceCap(maxPrice);
    setQuery("");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
      {/* Filters sidebar */}
      <aside
        className={cn(
          "lg:block",
          showFilters ? "block" : "hidden",
        )}
      >
        <div className="sticky top-24 space-y-5 rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-semibold">
              <SlidersHorizontal className="h-4 w-4" /> Filters
            </h3>
            {activeFilters > 0 && (
              <button
                onClick={reset}
                className="text-xs font-medium text-accent hover:underline"
              >
                Clear all
              </button>
            )}
          </div>

          <Field label="Property Type">
            <Select value={type} onValueChange={setType}>
              <SelectTrigger>
                <SelectValue placeholder="Any type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ANY}>Any type</SelectItem>
                {propertyTypes.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field label="City">
            <Select value={city} onValueChange={setCity}>
              <SelectTrigger>
                <SelectValue placeholder="Any city" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ANY}>Any city</SelectItem>
                {cities.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field label="Status">
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger>
                <SelectValue placeholder="Any status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ANY}>Any status</SelectItem>
                <SelectItem value="For Sale">For Sale</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Sold">Sold</SelectItem>
              </SelectContent>
            </Select>
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Beds">
              <Select value={beds} onValueChange={setBeds}>
                <SelectTrigger>
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ANY}>Any</SelectItem>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <SelectItem key={n} value={String(n)}>
                      {n}+
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field label="Baths">
              <Select value={baths} onValueChange={setBaths}>
                <SelectTrigger>
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ANY}>Any</SelectItem>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <SelectItem key={n} value={String(n)}>
                      {n}+
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>

          <Field label="Min. Square Footage">
            <Input
              type="number"
              inputMode="numeric"
              placeholder="e.g. 2000"
              value={minArea}
              onChange={(e) => setMinArea(e.target.value)}
            />
          </Field>

          <Field
            label={`Max Price · ${formatCurrency(priceCap, true)}`}
          >
            <input
              type="range"
              min={500000}
              max={maxPrice}
              step={50000}
              value={priceCap}
              onChange={(e) => setPriceCap(Number(e.target.value))}
              className="w-full accent-[var(--accent)]"
            />
          </Field>
        </div>
      </aside>

      {/* Results */}
      <div>
        <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-2.5 rounded-lg border border-input bg-background px-3.5">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search properties…"
              className="h-10 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            {query && (
              <button onClick={() => setQuery("")} aria-label="Clear search">
                <X className="h-4 w-4 text-muted-foreground" />
              </button>
            )}
          </div>

          <Button
            variant="outline"
            className="lg:hidden"
            onClick={() => setShowFilters((v) => !v)}
          >
            <SlidersHorizontal />
            Filters
            {activeFilters > 0 && (
              <Badge variant="accent" className="ml-1">
                {activeFilters}
              </Badge>
            )}
          </Button>

          <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
            <SelectTrigger className="sm:w-52">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(sortLabels).map(([k, label]) => (
                <SelectItem key={k} value={k}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="hidden items-center rounded-lg border border-input p-1 sm:flex">
            <button
              aria-label="Grid view"
              onClick={() => setView("grid")}
              className={cn(
                "grid h-8 w-8 place-items-center rounded-md transition-colors",
                view === "grid"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary",
              )}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              aria-label="List view"
              onClick={() => setView("list")}
              className={cn(
                "grid h-8 w-8 place-items-center rounded-md transition-colors",
                view === "list"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary",
              )}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>

        <p className="mt-4 text-sm text-muted-foreground">
          Showing <span className="font-medium text-foreground">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "property" : "properties"}
        </p>

        {pageItems.length === 0 ? (
          <div className="mt-8 grid place-items-center rounded-2xl border border-dashed border-border bg-card py-20 text-center">
            <Search className="h-10 w-10 text-muted-foreground/50" />
            <h3 className="mt-4 font-display text-lg font-semibold">
              No properties found
            </h3>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              Try adjusting your filters or search terms to see more results.
            </p>
            <Button variant="outline" className="mt-5" onClick={reset}>
              Clear filters
            </Button>
          </div>
        ) : (
          <motion.div
            layout
            className={cn(
              "mt-4 grid gap-6",
              view === "grid" ? "sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1",
            )}
          >
            {pageItems.map((property, i) => (
              <motion.div
                key={property.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <PropertyCard property={property} layout={view} />
              </motion.div>
            ))}
          </motion.div>
        )}

        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </Button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={cn(
                  "h-9 w-9 rounded-lg text-sm font-medium transition-colors",
                  page === i + 1
                    ? "bg-primary text-primary-foreground"
                    : "border border-input hover:bg-secondary",
                )}
              >
                {i + 1}
              </button>
            ))}
            <Button
              variant="outline"
              size="sm"
              disabled={page === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}
