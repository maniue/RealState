"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  type ColumnDef,
  type RowSelectionState,
  type SortingState,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  ArrowUpDown,
  Copy,
  Eye,
  EyeOff,
  MoreHorizontal,
  Pencil,
  Search,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { useData } from "@/components/dashboard/data-store";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import { PropertyFormDialog } from "@/components/dashboard/property-form-dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatCurrency, formatNumber } from "@/lib/format";
import { propertyStatusVariant } from "@/lib/status";
import { propertyStatuses, propertyTypes } from "@/lib/mock-data";
import type { Property } from "@/lib/types";

const ANY = "any";

export function PropertiesTable() {
  const {
    properties,
    agents,
    deleteProperty,
    deleteProperties,
    duplicateProperty,
    togglePublish,
  } = useData();

  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState(ANY);
  const [typeFilter, setTypeFilter] = React.useState(ANY);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
  const [editing, setEditing] = React.useState<Property | null>(null);
  const [editOpen, setEditOpen] = React.useState(false);
  const [toDelete, setToDelete] = React.useState<string | null>(null);
  const [bulkDelete, setBulkDelete] = React.useState(false);

  const agentName = React.useCallback(
    (id: string) => agents.find((a) => a.id === id)?.name ?? "Unassigned",
    [agents],
  );

  const data = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return properties.filter((p) => {
      if (
        q &&
        !`${p.title} ${p.city} ${p.address}`.toLowerCase().includes(q)
      )
        return false;
      if (statusFilter !== ANY && p.status !== statusFilter) return false;
      if (typeFilter !== ANY && p.type !== typeFilter) return false;
      return true;
    });
  }, [properties, search, statusFilter, typeFilter]);

  const columns = React.useMemo<ColumnDef<Property>[]>(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <Checkbox
            checked={table.getIsAllRowsSelected()}
            onCheckedChange={(v) => table.toggleAllRowsSelected(!!v)}
            aria-label="Select all"
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(v) => row.toggleSelected(!!v)}
            aria-label="Select row"
          />
        ),
        enableSorting: false,
      },
      {
        accessorKey: "title",
        header: ({ column }) => (
          <SortHeader column={column} label="Property" />
        ),
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <div className="relative h-11 w-14 shrink-0 overflow-hidden rounded-lg">
              <Image
                src={row.original.images[0]}
                alt=""
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <Link
                href={`/properties/${row.original.id}`}
                className="line-clamp-1 font-medium hover:text-primary"
              >
                {row.original.title}
              </Link>
              <p className="line-clamp-1 text-xs text-muted-foreground">
                {row.original.city}, {row.original.state}
              </p>
            </div>
          </div>
        ),
      },
      {
        accessorKey: "price",
        header: ({ column }) => <SortHeader column={column} label="Price" />,
        cell: ({ row }) => (
          <span className="font-medium">
            {formatCurrency(row.original.price)}
          </span>
        ),
      },
      {
        accessorKey: "type",
        header: "Type",
        cell: ({ row }) => (
          <Badge variant="secondary">{row.original.type}</Badge>
        ),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
          <Badge variant={propertyStatusVariant[row.original.status]}>
            {row.original.status}
          </Badge>
        ),
      },
      {
        accessorKey: "agentId",
        header: "Agent",
        cell: ({ row }) => (
          <span className="text-sm text-muted-foreground">
            {agentName(row.original.agentId)}
          </span>
        ),
      },
      {
        accessorKey: "views",
        header: ({ column }) => <SortHeader column={column} label="Views" />,
        cell: ({ row }) => (
          <span className="text-sm text-muted-foreground">
            {formatNumber(row.original.views)}
          </span>
        ),
      },
      {
        id: "actions",
        cell: ({ row }) => {
          const p = row.original;
          return (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  onClick={() => {
                    setEditing(p);
                    setEditOpen(true);
                  }}
                >
                  <Pencil /> Edit
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    duplicateProperty(p.id);
                    toast.success("Property duplicated", {
                      description: `A draft copy of "${p.title}" was created.`,
                    });
                  }}
                >
                  <Copy /> Duplicate
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => {
                    togglePublish(p.id);
                    toast.success(
                      p.published ? "Unpublished" : "Published",
                      { description: p.title },
                    );
                  }}
                >
                  {p.published ? <EyeOff /> : <Eye />}
                  {p.published ? "Unpublish" : "Publish"}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="text-destructive"
                  onClick={() => setToDelete(p.id)}
                >
                  <Trash2 /> Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          );
        },
      },
    ],
    [agentName, duplicateProperty, togglePublish],
  );

  const table = useReactTable({
    data,
    columns,
    state: { sorting, rowSelection },
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    getRowId: (row) => row.id,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 8 } },
  });

  const selectedIds = Object.keys(rowSelection).filter((k) => rowSelection[k]);

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center gap-2.5 rounded-lg border border-input bg-background px-3.5">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search properties…"
            className="h-10 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="sm:w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ANY}>All statuses</SelectItem>
            {propertyStatuses.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="sm:w-40">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ANY}>All types</SelectItem>
            {propertyTypes.map((t) => (
              <SelectItem key={t} value={t}>
                {t}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Bulk actions */}
      {selectedIds.length > 0 && (
        <div className="flex items-center justify-between rounded-xl border border-accent/30 bg-accent/10 px-4 py-2.5">
          <p className="text-sm font-medium">
            {selectedIds.length} selected
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                selectedIds.forEach((id) => togglePublish(id));
                toast.success(`${selectedIds.length} listings updated`);
                setRowSelection({});
              }}
            >
              <Eye /> Toggle publish
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => setBulkDelete(true)}
            >
              <Trash2 /> Delete
            </Button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="rounded-2xl border border-border bg-card shadow-soft">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((hg) => (
              <TableRow key={hg.id} className="hover:bg-transparent">
                {hg.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-32 text-center text-muted-foreground"
                >
                  No properties match your filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {data.length} properties
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
          >
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {table.getState().pagination.pageIndex + 1} of{" "}
            {table.getPageCount() || 1}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
          >
            Next
          </Button>
        </div>
      </div>

      {/* Edit dialog */}
      <PropertyFormDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        property={editing}
      />

      {/* Single delete */}
      <ConfirmDialog
        open={!!toDelete}
        onOpenChange={(o) => !o && setToDelete(null)}
        title="Delete property?"
        description="This action cannot be undone. The listing will be permanently removed."
        destructive
        confirmLabel="Delete"
        onConfirm={() => {
          if (toDelete) {
            deleteProperty(toDelete);
            toast.success("Property deleted");
            setToDelete(null);
          }
        }}
      />

      {/* Bulk delete */}
      <ConfirmDialog
        open={bulkDelete}
        onOpenChange={setBulkDelete}
        title={`Delete ${selectedIds.length} properties?`}
        description="This action cannot be undone. All selected listings will be permanently removed."
        destructive
        confirmLabel="Delete all"
        onConfirm={() => {
          deleteProperties(selectedIds);
          toast.success(`${selectedIds.length} properties deleted`);
          setRowSelection({});
        }}
      />
    </div>
  );
}

function SortHeader({
  column,
  label,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  column: any;
  label: string;
}) {
  return (
    <button
      className="flex items-center gap-1.5 hover:text-foreground"
      onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
    >
      {label}
      <ArrowUpDown className="h-3.5 w-3.5" />
    </button>
  );
}
