"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Save } from "lucide-react";
import { toast } from "sonner";
import { useData } from "@/components/dashboard/data-store";
import { ImageUploader } from "@/components/dashboard/image-uploader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  allAmenities,
  propertyStatuses,
  propertyTypes,
} from "@/lib/mock-data";
import type { Property, PropertyStatus, PropertyType } from "@/lib/types";

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80";

const schema = z.object({
  title: z.string().min(3, "Title is required"),
  description: z.string().min(20, "Add at least 20 characters"),
  address: z.string().min(3, "Address is required"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  zip: z.string().min(3, "ZIP is required"),
  price: z.coerce.number().min(1, "Price must be greater than 0"),
  bedrooms: z.coerce.number().min(0),
  bathrooms: z.coerce.number().min(0),
  garage: z.coerce.number().min(0),
  area: z.coerce.number().min(1, "Area is required"),
  yearBuilt: z.coerce.number().min(1800).max(2100),
});
type FormValues = z.input<typeof schema>;

export function PropertyForm({
  property,
  onDone,
}: {
  property?: Property | null;
  onDone?: () => void;
}) {
  const { addProperty, updateProperty, agents } = useData();
  const isEdit = !!property;

  const [type, setType] = React.useState<PropertyType>(
    property?.type ?? "House",
  );
  const [status, setStatus] = React.useState<PropertyStatus>(
    property?.status ?? "For Sale",
  );
  const [agentId, setAgentId] = React.useState<string>(
    property?.agentId ?? agents[0]?.id ?? "",
  );
  const [amenities, setAmenities] = React.useState<string[]>(
    property?.amenities ?? [],
  );
  const [images, setImages] = React.useState<string[]>(property?.images ?? []);
  const [featured, setFeatured] = React.useState(property?.featured ?? false);
  const [published, setPublished] = React.useState(property?.published ?? true);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: property?.title ?? "",
      description: property?.description ?? "",
      address: property?.address ?? "",
      city: property?.city ?? "",
      state: property?.state ?? "CA",
      zip: property?.zip ?? "",
      price: property?.price ?? 0,
      bedrooms: property?.bedrooms ?? 3,
      bathrooms: property?.bathrooms ?? 2,
      garage: property?.garage ?? 1,
      area: property?.area ?? 1500,
      yearBuilt: property?.yearBuilt ?? new Date().getFullYear(),
    },
  });

  function toggleAmenity(a: string) {
    setAmenities((prev) =>
      prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a],
    );
  }

  async function onSubmit(values: FormValues) {
    await new Promise((r) => setTimeout(r, 700));
    const payload = {
      ...values,
      price: Number(values.price),
      bedrooms: Number(values.bedrooms),
      bathrooms: Number(values.bathrooms),
      garage: Number(values.garage),
      area: Number(values.area),
      yearBuilt: Number(values.yearBuilt),
      type,
      status,
      agentId,
      amenities,
      images: images.length ? images : [DEFAULT_IMAGE],
      featured,
      published,
      lat: property?.lat ?? 37.7749,
      lng: property?.lng ?? -122.4194,
    };

    if (isEdit && property) {
      updateProperty(property.id, payload);
      toast.success("Property updated", { description: values.title });
    } else {
      addProperty(payload);
      toast.success("Property created", {
        description: `${values.title} was added to your portfolio.`,
      });
    }
    onDone?.();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8" noValidate>
      <Section title="Basic information">
        <div className="space-y-1.5">
          <Label htmlFor="title">Title</Label>
          <Input id="title" placeholder="Skyline Glass Villa" {...register("title")} />
          <FieldError msg={errors.title?.message} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            rows={4}
            placeholder="Describe the property…"
            {...register("description")}
          />
          <FieldError msg={errors.description?.message} />
        </div>
      </Section>

      <Section title="Location">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="address">Address</Label>
            <Input id="address" {...register("address")} />
            <FieldError msg={errors.address?.message} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="city">City</Label>
            <Input id="city" {...register("city")} />
            <FieldError msg={errors.city?.message} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="state">State</Label>
              <Input id="state" {...register("state")} />
              <FieldError msg={errors.state?.message} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="zip">ZIP</Label>
              <Input id="zip" {...register("zip")} />
              <FieldError msg={errors.zip?.message} />
            </div>
          </div>
        </div>
      </Section>

      <Section title="Details & pricing">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label htmlFor="price">Price (USD)</Label>
            <Input id="price" type="number" {...register("price")} />
            <FieldError msg={errors.price?.message} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="area">Square Footage</Label>
            <Input id="area" type="number" {...register("area")} />
            <FieldError msg={errors.area?.message} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="yearBuilt">Year Built</Label>
            <Input id="yearBuilt" type="number" {...register("yearBuilt")} />
            <FieldError msg={errors.yearBuilt?.message} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="bedrooms">Bedrooms</Label>
            <Input id="bedrooms" type="number" {...register("bedrooms")} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="bathrooms">Bathrooms</Label>
            <Input id="bathrooms" type="number" {...register("bathrooms")} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="garage">Garage</Label>
            <Input id="garage" type="number" {...register("garage")} />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label>Property Type</Label>
            <Select value={type} onValueChange={(v) => setType(v as PropertyType)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {propertyTypes.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Status</Label>
            <Select
              value={status}
              onValueChange={(v) => setStatus(v as PropertyStatus)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {propertyStatuses.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Assigned Agent</Label>
            <Select value={agentId} onValueChange={setAgentId}>
              <SelectTrigger>
                <SelectValue placeholder="Select agent" />
              </SelectTrigger>
              <SelectContent>
                {agents.map((a) => (
                  <SelectItem key={a.id} value={a.id}>
                    {a.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </Section>

      <Section title="Amenities">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {allAmenities.map((a) => (
            <label
              key={a}
              className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-border px-3 py-2.5 text-sm transition-colors hover:bg-secondary/50"
            >
              <Checkbox
                checked={amenities.includes(a)}
                onCheckedChange={() => toggleAmenity(a)}
              />
              {a}
            </label>
          ))}
        </div>
      </Section>

      <Section title="Images">
        <ImageUploader value={images} onChange={setImages} />
      </Section>

      <Section title="Visibility">
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="flex flex-1 items-center justify-between gap-4 rounded-xl border border-border px-4 py-3">
            <div>
              <p className="text-sm font-medium">Featured</p>
              <p className="text-xs text-muted-foreground">
                Highlight on the homepage
              </p>
            </div>
            <Switch checked={featured} onCheckedChange={setFeatured} />
          </label>
          <label className="flex flex-1 items-center justify-between gap-4 rounded-xl border border-border px-4 py-3">
            <div>
              <p className="text-sm font-medium">Published</p>
              <p className="text-xs text-muted-foreground">
                Visible to the public
              </p>
            </div>
            <Switch checked={published} onCheckedChange={setPublished} />
          </label>
        </div>
      </Section>

      <div className="flex items-center justify-end gap-3 border-t border-border pt-5">
        {onDone && (
          <Button type="button" variant="outline" onClick={onDone}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 className="animate-spin" /> : <Save />}
          {isEdit ? "Save changes" : "Create property"}
        </Button>
      </div>
    </form>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-4">
      <h3 className="font-display text-base font-semibold">{title}</h3>
      {children}
    </div>
  );
}

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <p className="text-xs text-destructive">{msg}</p>;
}
