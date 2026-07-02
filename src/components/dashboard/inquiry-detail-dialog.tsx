"use client";

import * as React from "react";
import Link from "next/link";
import { ExternalLink, Mail, Phone, Plus, StickyNote } from "lucide-react";
import { toast } from "sonner";
import { useData } from "@/components/dashboard/data-store";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { inquiryStatuses } from "@/lib/mock-data";
import { inquiryStatusVariant } from "@/lib/status";
import { formatDate } from "@/lib/format";
import type { Inquiry, InquiryStatus } from "@/lib/types";

const UNASSIGNED = "unassigned";

export function InquiryDetailDialog({
  inquiry,
  open,
  onOpenChange,
}: {
  inquiry: Inquiry | null;
  open: boolean;
  onOpenChange: (o: boolean) => void;
}) {
  const { properties, agents, updateInquiry, addInquiryNote } = useData();
  const [note, setNote] = React.useState("");

  if (!inquiry) return null;
  const property = properties.find((p) => p.id === inquiry.propertyId);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">
            {inquiry.clientName}
          </DialogTitle>
          <DialogDescription>
            Lead received {formatDate(inquiry.createdAt)} · via {inquiry.source}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={inquiryStatusVariant[inquiry.status]}>
              {inquiry.status}
            </Badge>
            <a
              href={`mailto:${inquiry.email}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1 text-xs hover:bg-secondary"
            >
              <Mail className="h-3.5 w-3.5" /> {inquiry.email}
            </a>
            <a
              href={`tel:${inquiry.phone}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1 text-xs hover:bg-secondary"
            >
              <Phone className="h-3.5 w-3.5" /> {inquiry.phone}
            </a>
          </div>

          {property && (
            <Link
              href={`/properties/${property.id}`}
              className="flex items-center justify-between rounded-xl border border-border bg-secondary/40 px-4 py-3 text-sm transition-colors hover:bg-secondary"
            >
              <span>
                Interested in{" "}
                <span className="font-medium">{property.title}</span>
              </span>
              <ExternalLink className="h-4 w-4 text-muted-foreground" />
            </Link>
          )}

          <div className="rounded-xl bg-secondary/40 p-4 text-sm">
            <p className="text-muted-foreground">“{inquiry.message}”</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Status</Label>
              <Select
                value={inquiry.status}
                onValueChange={(v) => {
                  updateInquiry(inquiry.id, { status: v as InquiryStatus });
                  toast.success("Status updated", { description: v });
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {inquiryStatuses.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Assigned agent</Label>
              <Select
                value={inquiry.agentId ?? UNASSIGNED}
                onValueChange={(v) => {
                  updateInquiry(inquiry.id, {
                    agentId: v === UNASSIGNED ? null : v,
                  });
                  toast.success("Agent assigned");
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Unassigned" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={UNASSIGNED}>Unassigned</SelectItem>
                  {agents.map((a) => (
                    <SelectItem key={a.id} value={a.id}>
                      {a.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label className="flex items-center gap-2">
              <StickyNote className="h-4 w-4" /> Notes
            </Label>
            <div className="mt-2 space-y-2">
              {inquiry.notes.length === 0 && (
                <p className="text-sm text-muted-foreground">No notes yet.</p>
              )}
              {inquiry.notes.map((n, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-border bg-card px-3 py-2 text-sm"
                >
                  {n}
                </div>
              ))}
            </div>
            <form
              className="mt-2 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (note.trim()) {
                  addInquiryNote(inquiry.id, note.trim());
                  setNote("");
                  toast.success("Note added");
                }
              }}
            >
              <Input
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Add a note…"
              />
              <Button type="submit" variant="outline">
                <Plus /> Add
              </Button>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
