"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PropertyForm } from "@/components/dashboard/property-form";
import type { Property } from "@/lib/types";

export function PropertyFormDialog({
  open,
  onOpenChange,
  property,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  property?: Property | null;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">
            {property ? "Edit property" : "New property"}
          </DialogTitle>
          <DialogDescription>
            {property
              ? "Update the details for this listing."
              : "Fill in the details to add a new listing to your portfolio."}
          </DialogDescription>
        </DialogHeader>
        <PropertyForm
          property={property}
          onDone={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
