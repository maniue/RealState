"use client";

import * as React from "react";
import { Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/dashboard/page-header";
import { useData } from "@/components/dashboard/data-store";
import { InquiryDetailDialog } from "@/components/dashboard/inquiry-detail-dialog";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
import type { Inquiry } from "@/lib/types";

const ANY = "any";

export default function InquiriesPage() {
  const { inquiries, properties, agents, deleteInquiry } = useData();
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState(ANY);
  const [selected, setSelected] = React.useState<Inquiry | null>(null);
  const [detailOpen, setDetailOpen] = React.useState(false);
  const [toDelete, setToDelete] = React.useState<Inquiry | null>(null);

  const propTitle = (id: string) =>
    properties.find((p) => p.id === id)?.title ?? "—";
  const agentName = (id: string | null) =>
    id ? (agents.find((a) => a.id === id)?.name ?? "—") : "Unassigned";

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return inquiries.filter((i) => {
      if (
        q &&
        !`${i.clientName} ${i.email} ${propTitle(i.propertyId)}`
          .toLowerCase()
          .includes(q)
      )
        return false;
      if (statusFilter !== ANY && i.status !== statusFilter) return false;
      return true;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inquiries, search, statusFilter, properties]);

  const counts = React.useMemo(() => {
    const map: Record<string, number> = {};
    inquiries.forEach((i) => (map[i.status] = (map[i.status] ?? 0) + 1));
    return map;
  }, [inquiries]);

  return (
    <div>
      <PageHeader
        title="Inquiries"
        description="Your lead pipeline — track, assign, and convert every inquiry."
      />

      {/* Pipeline summary */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {inquiryStatuses.map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(statusFilter === s ? ANY : s)}
            className={`rounded-xl border bg-card p-3 text-left shadow-soft transition-colors ${
              statusFilter === s ? "border-accent" : "border-border"
            }`}
          >
            <p className="font-display text-2xl font-semibold">
              {counts[s] ?? 0}
            </p>
            <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
              {s}
            </p>
          </button>
        ))}
      </div>

      {/* Toolbar */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center gap-2.5 rounded-lg border border-input bg-background px-3.5">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search leads…"
            className="h-10 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="sm:w-48">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ANY}>All statuses</SelectItem>
            {inquiryStatuses.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="rounded-2xl border border-border bg-card shadow-soft">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Client</TableHead>
              <TableHead>Property</TableHead>
              <TableHead>Source</TableHead>
              <TableHead>Agent</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length ? (
              filtered.map((inq) => (
                <TableRow
                  key={inq.id}
                  className="cursor-pointer"
                  onClick={() => {
                    setSelected(inq);
                    setDetailOpen(true);
                  }}
                >
                  <TableCell>
                    <p className="font-medium">{inq.clientName}</p>
                    <p className="text-xs text-muted-foreground">{inq.email}</p>
                  </TableCell>
                  <TableCell className="max-w-[180px]">
                    <span className="line-clamp-1 text-sm">
                      {propTitle(inq.propertyId)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{inq.source}</Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {agentName(inq.agentId)}
                  </TableCell>
                  <TableCell>
                    <Badge variant={inquiryStatusVariant[inq.status]}>
                      {inq.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {formatDate(inq.createdAt)}
                  </TableCell>
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      onClick={() => setToDelete(inq)}
                      aria-label="Delete lead"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="h-32 text-center text-muted-foreground"
                >
                  No inquiries match your filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <InquiryDetailDialog
        inquiry={selected}
        open={detailOpen}
        onOpenChange={setDetailOpen}
      />

      <ConfirmDialog
        open={!!toDelete}
        onOpenChange={(o) => !o && setToDelete(null)}
        title="Delete lead?"
        description={`The inquiry from ${toDelete?.clientName} will be permanently removed.`}
        destructive
        confirmLabel="Delete"
        onConfirm={() => {
          if (toDelete) {
            deleteInquiry(toDelete.id);
            toast.success("Lead deleted");
            setToDelete(null);
          }
        }}
      />
    </div>
  );
}
