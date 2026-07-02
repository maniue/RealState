import type { Metadata } from "next";
import { RoleProvider } from "@/components/dashboard/role-provider";
import { DataStoreProvider } from "@/components/dashboard/data-store";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Estate admin dashboard — manage properties, agents, and leads.",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RoleProvider>
      <DataStoreProvider>
        <DashboardShell>{children}</DashboardShell>
      </DataStoreProvider>
    </RoleProvider>
  );
}
