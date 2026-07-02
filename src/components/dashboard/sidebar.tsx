"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Building2,
  ChevronLeft,
  LayoutDashboard,
  Home,
  Users,
  MessageSquare,
  BarChart3,
  Settings,
  ArrowLeft,
} from "lucide-react";
import { useRole, type Permission } from "@/components/dashboard/role-provider";
import { SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  href: string;
  icon: React.ElementType;
  permission?: Permission;
};

const nav: NavItem[] = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  {
    label: "Properties",
    href: "/dashboard/properties",
    icon: Home,
    permission: "manage:properties",
  },
  {
    label: "Agents",
    href: "/dashboard/agents",
    icon: Users,
    permission: "manage:agents",
  },
  {
    label: "Inquiries",
    href: "/dashboard/inquiries",
    icon: MessageSquare,
    permission: "manage:inquiries",
  },
  {
    label: "Analytics",
    href: "/dashboard/analytics",
    icon: BarChart3,
    permission: "view:analytics",
  },
  {
    label: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
    permission: "manage:settings",
  },
];

export function Sidebar({
  collapsed,
  onToggle,
  mobile = false,
}: {
  collapsed: boolean;
  onToggle: () => void;
  mobile?: boolean;
}) {
  const pathname = usePathname();
  const { can } = useRole();

  const items = nav.filter((i) => !i.permission || can(i.permission));

  return (
    <div
      className={cn(
        "flex h-full flex-col bg-sidebar text-sidebar-foreground",
        mobile ? "w-72" : collapsed ? "w-[76px]" : "w-64",
        "transition-[width] duration-300",
      )}
    >
      <div className="flex h-16 items-center gap-2.5 px-5">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
          <Building2 className="h-5 w-5" />
        </span>
        {(!collapsed || mobile) && (
          <div className="overflow-hidden">
            <p className="font-display text-lg font-semibold leading-none">
              {SITE.name}
            </p>
            <p className="text-xs text-sidebar-muted">Admin Console</p>
          </div>
        )}
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {items.map((item) => {
          const active =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-sidebar-accent text-white"
                  : "text-sidebar-muted hover:bg-sidebar-accent/60 hover:text-white",
              )}
            >
              {active && (
                <motion.span
                  layoutId="sidebar-active"
                  className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-accent"
                />
              )}
              <item.icon className="h-5 w-5 shrink-0" />
              {(!collapsed || mobile) && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-sidebar-muted transition-colors hover:bg-sidebar-accent/60 hover:text-white"
        >
          <ArrowLeft className="h-5 w-5 shrink-0" />
          {(!collapsed || mobile) && <span>Back to site</span>}
        </Link>
        {!mobile && (
          <button
            onClick={onToggle}
            className="mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-sidebar-muted transition-colors hover:bg-sidebar-accent/60 hover:text-white"
          >
            <ChevronLeft
              className={cn(
                "h-5 w-5 shrink-0 transition-transform",
                collapsed && "rotate-180",
              )}
            />
            {!collapsed && <span>Collapse</span>}
          </button>
        )}
      </div>
    </div>
  );
}
