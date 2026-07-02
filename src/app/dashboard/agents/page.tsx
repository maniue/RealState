"use client";

import * as React from "react";
import Image from "next/image";
import {
  Building,
  DollarSign,
  Mail,
  MoreHorizontal,
  Pencil,
  Phone,
  Plus,
  Star,
  Trash2,
  UserCheck,
  UserX,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/dashboard/page-header";
import { useData } from "@/components/dashboard/data-store";
import { AgentFormDialog } from "@/components/dashboard/agent-form-dialog";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatCurrency } from "@/lib/format";
import type { Agent } from "@/lib/types";

export default function AgentsPage() {
  const { agents, properties, updateAgent, deleteAgent } = useData();
  const [open, setOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Agent | null>(null);
  const [toDelete, setToDelete] = React.useState<Agent | null>(null);

  const assignedCount = (id: string) =>
    properties.filter((p) => p.agentId === id).length;

  return (
    <div>
      <PageHeader
        title="Agents"
        description="Manage your team, track performance, and assign listings."
      >
        <Button
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
        >
          <Plus /> Add Agent
        </Button>
      </PageHeader>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {agents.map((agent) => (
          <Card key={agent.id} className="overflow-hidden">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative h-14 w-14 overflow-hidden rounded-full">
                    <Image
                      src={agent.photo}
                      alt={agent.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                      unoptimized={agent.photo.startsWith("blob:")}
                    />
                  </div>
                  <div>
                    <p className="font-semibold">{agent.name}</p>
                    <p className="text-sm text-accent">{agent.position}</p>
                    <div className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                      <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                      {agent.rating.toFixed(1)}
                    </div>
                  </div>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      onClick={() => {
                        setEditing(agent);
                        setOpen(true);
                      }}
                    >
                      <Pencil /> Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => {
                        updateAgent(agent.id, { active: !agent.active });
                        toast.success(
                          agent.active ? "Agent deactivated" : "Agent activated",
                          { description: agent.name },
                        );
                      }}
                    >
                      {agent.active ? <UserX /> : <UserCheck />}
                      {agent.active ? "Deactivate" : "Activate"}
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      className="text-destructive"
                      onClick={() => setToDelete(agent)}
                    >
                      <Trash2 /> Remove
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="mt-3">
                <Badge variant={agent.active ? "success" : "outline"}>
                  {agent.active ? "Active" : "Inactive"}
                </Badge>
              </div>

              <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
                {agent.bio}
              </p>

              <div className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4" /> {agent.email}
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4" /> {agent.phone}
                </p>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-4 text-center">
                <Metric
                  icon={Building}
                  label="Listings"
                  value={assignedCount(agent.id)}
                />
                <Metric icon={Star} label="Sales" value={agent.sales} />
                <Metric
                  icon={DollarSign}
                  label="Revenue"
                  value={formatCurrency(agent.revenue, true)}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <AgentFormDialog open={open} onOpenChange={setOpen} agent={editing} />

      <ConfirmDialog
        open={!!toDelete}
        onOpenChange={(o) => !o && setToDelete(null)}
        title="Remove agent?"
        description={`${toDelete?.name} will be removed from your team. This cannot be undone.`}
        destructive
        confirmLabel="Remove"
        onConfirm={() => {
          if (toDelete) {
            deleteAgent(toDelete.id);
            toast.success("Agent removed", { description: toDelete.name });
            setToDelete(null);
          }
        }}
      />
    </div>
  );
}

function Metric({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
}) {
  return (
    <div>
      <Icon className="mx-auto h-4 w-4 text-muted-foreground" />
      <p className="mt-1 text-sm font-semibold">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
