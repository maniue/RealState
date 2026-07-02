"use client";

import * as React from "react";
import Image from "next/image";
import { ImagePlus, Link2, Plus, UploadCloud, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function ImageUploader({
  value,
  onChange,
}: {
  value: string[];
  onChange: (images: string[]) => void;
}) {
  const [dragOver, setDragOver] = React.useState(false);
  const [url, setUrl] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  const addFiles = React.useCallback(
    (files: FileList | null) => {
      if (!files) return;
      const next: string[] = [];
      Array.from(files).forEach((file) => {
        if (file.type.startsWith("image/")) {
          next.push(URL.createObjectURL(file));
        }
      });
      if (next.length) onChange([...value, ...next]);
    },
    [value, onChange],
  );

  return (
    <div className="space-y-3">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          addFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-8 text-center transition-colors",
          dragOver
            ? "border-accent bg-accent/10"
            : "border-border hover:border-accent/50 hover:bg-secondary/40",
        )}
      >
        <span className="grid h-12 w-12 place-items-center rounded-full bg-secondary text-muted-foreground">
          <UploadCloud className="h-6 w-6" />
        </span>
        <p className="mt-3 text-sm font-medium">
          Drag &amp; drop images here, or click to browse
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          PNG, JPG up to 10MB each
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => addFiles(e.target.files)}
        />
      </div>

      <div className="flex items-center gap-2">
        <div className="flex flex-1 items-center gap-2 rounded-lg border border-input bg-background px-3">
          <Link2 className="h-4 w-4 text-muted-foreground" />
          <Input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="…or paste an image URL"
            className="border-0 px-0 shadow-none focus-visible:ring-0"
          />
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            if (url.trim()) {
              onChange([...value, url.trim()]);
              setUrl("");
            }
          }}
        >
          <Plus /> Add
        </Button>
      </div>

      {value.length > 0 ? (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {value.map((img, i) => (
            <div
              key={`${img}-${i}`}
              className="group relative aspect-square overflow-hidden rounded-lg border border-border"
            >
              <Image
                src={img}
                alt={`Upload ${i + 1}`}
                fill
                sizes="120px"
                className="object-cover"
                unoptimized={img.startsWith("blob:")}
              />
              {i === 0 && (
                <span className="absolute left-1 top-1 rounded bg-primary px-1.5 py-0.5 text-[10px] font-medium text-primary-foreground">
                  Cover
                </span>
              )}
              <button
                type="button"
                onClick={() => onChange(value.filter((_, idx) => idx !== i))}
                className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-black/60 text-white opacity-0 transition-opacity group-hover:opacity-100"
                aria-label="Remove image"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex items-center gap-2 rounded-lg bg-secondary/40 px-4 py-3 text-xs text-muted-foreground">
          <ImagePlus className="h-4 w-4" /> No images yet — a default cover will
          be used.
        </div>
      )}
    </div>
  );
}
