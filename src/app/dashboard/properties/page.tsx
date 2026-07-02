"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { PropertiesTable } from "@/components/dashboard/properties-table";
import { Button } from "@/components/ui/button";

export default function PropertiesPage() {
  return (
    <div>
      <PageHeader
        title="Properties"
        description="Create, edit, publish, and manage your entire portfolio."
      >
        <Button asChild>
          <Link href="/dashboard/properties/new">
            <Plus /> New Property
          </Link>
        </Button>
      </PageHeader>
      <PropertiesTable />
    </div>
  );
}
