import { MapPin } from "lucide-react";

export function PropertyMap({
  lat,
  lng,
  label,
}: {
  lat: number;
  lng: number;
  label: string;
}) {
  const d = 0.01;
  const bbox = `${lng - d}%2C${lat - d}%2C${lng + d}%2C${lat + d}`;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`;

  return (
    <div className="overflow-hidden rounded-2xl border border-border shadow-soft">
      <div className="flex items-center gap-2 border-b border-border bg-card px-5 py-3 text-sm font-medium">
        <MapPin className="h-4 w-4 text-accent" /> {label}
      </div>
      <iframe
        title={`Map of ${label}`}
        src={src}
        loading="lazy"
        className="h-[320px] w-full"
        style={{ border: 0 }}
      />
    </div>
  );
}
