"use client";

import * as React from "react";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export function FavoriteButton({
  propertyTitle,
  className,
}: {
  propertyTitle: string;
  className?: string;
}) {
  const [active, setActive] = React.useState(false);

  return (
    <button
      type="button"
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={active}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        const next = !active;
        setActive(next);
        toast[next ? "success" : "message"](
          next ? "Added to favorites" : "Removed from favorites",
          { description: propertyTitle },
        );
      }}
      className={cn(
        "grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 active:scale-95",
        className,
      )}
    >
      <Heart
        className={cn(
          "h-[18px] w-[18px] transition-all duration-300",
          active && "fill-rose-500 text-rose-500",
        )}
      />
    </button>
  );
}
