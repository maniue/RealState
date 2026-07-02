"use client";

import * as React from "react";
import Link from "next/link";
import {
  Activity,
  Building,
  CheckCircle2,
  DollarSign,
  Home,
  MessageSquare,
  Plus,
  TrendingUp,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import {
  CategoryDonut,
  RevenueAreaChart,
  SalesBarChart,
} from "@/components/dashboard/charts";
import { useData } from "@/components/dashboard/data-store";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { monthlySales } from "@/lib/mock-data";
import { formatCurrency, timeAgo } from "@/lib/format";
import { inquiryStatusVariant } from "@/lib/status";

export default function DashboardOverview() {
  const { properties, inquiries, agents } = useData();

  const stats = React.useMemo(() => {
    const active = properties.filter(
      (p) => p.published && (p.status === "For Sale" || p.status === "Pending"),
    ).length;
    const sold = properties.filter((p) => p.status === "Sold").length;
    const pending = inquiries.filter(
      (i) => i.status === "New" || i.status === "Contacted",
    ).length;
    const last = monthlySales[monthlySales.length - 1];
    return {
      total: properties.length,
      active,
      sold,
      pending,
      revenue: last.revenue,
      sales: last.sales,
    };
  }, [properties, inquiries]);

  const categoryData = React.useMemo(() => {
    const map = new Map<string, number>();
    properties.forEach((p) => map.set(p.type, (map.get(p.type) ?? 0) + 1));
    return Array.from(map, ([name, value]) => ({ name, value }));
  }, [properties]);

  const activities = React.useMemo(() => {
    const inq = inquiries.slice(0, 4).map((i) => ({
      id: i.id,
      icon: MessageSquare,
      text: `${i.clientName} inquired about a property`,
      meta: i.status,
      date: i.createdAt,
    }));
    const props = properties.slice(0, 3).map((p) => ({
      id: p.id,
      icon: Home,
      text: `Listing "${p.title}" is ${p.status}`,
      meta: p.city,
      date: p.createdAt,
    }));
    return [...inq, ...props]
      .sort((a, b) => +new Date(b.date) - +new Date(a.date))
      .slice(0, 6);
  }, [inquiries, properties]);

  return (
    <div>
      <PageHeader
        title="Welcome back, Alex"
        description="Here's what's happening across your portfolio today."
      >
        <Button asChild>
          <Link href="/dashboard/properties/new">
            <Plus /> New Property
          </Link>
        </Button>
      </PageHeader>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard
          label="Total Properties"
          value={stats.total}
          icon={Building}
          delta={8}
          delay={0}
        />
        <StatCard
          label="Active Listings"
          value={stats.active}
          icon={Home}
          accent="accent"
          delta={5}
          delay={0.05}
        />
        <StatCard
          label="Sold Properties"
          value={stats.sold}
          icon={CheckCircle2}
          accent="info"
          delta={12}
          delay={0.1}
        />
        <StatCard
          label="Pending Requests"
          value={stats.pending}
          icon={MessageSquare}
          accent="warning"
          delta={-3}
          delay={0.15}
        />
        <StatCard
          label="Monthly Revenue"
          value={formatCurrency(stats.revenue, true)}
          icon={DollarSign}
          accent="accent"
          delta={15}
          delay={0.2}
        />
        <StatCard
          label="Monthly Sales"
          value={stats.sales}
          icon={TrendingUp}
          delta={9}
          delay={0.25}
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-display text-lg">Sales per month</CardTitle>
          </CardHeader>
          <CardContent>
            <SalesBarChart data={monthlySales} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-display text-lg">Revenue trend</CardTitle>
          </CardHeader>
          <CardContent>
            <RevenueAreaChart data={monthlySales} />
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Card>
          <CardHeader>
            <CardTitle className="font-display text-lg">
              Listings by category
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CategoryDonut data={categoryData} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-display text-lg">
              <Activity className="h-5 w-5 text-accent" /> Recent activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="relative space-y-5 border-l border-border pl-6">
              {activities.map((a) => (
                <li key={a.id} className="relative">
                  <span className="absolute -left-[31px] grid h-6 w-6 place-items-center rounded-full border border-border bg-card">
                    <a.icon className="h-3 w-3 text-accent" />
                  </span>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm">{a.text}</p>
                    <Badge
                      variant={
                        inquiryStatusVariant[
                          a.meta as keyof typeof inquiryStatusVariant
                        ] ?? "secondary"
                      }
                    >
                      {a.meta}
                    </Badge>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {timeAgo(a.date)}
                  </p>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>

      <p className="mt-6 text-center text-xs text-muted-foreground">
        {agents.length} agents · {properties.length} properties ·{" "}
        {inquiries.length} leads in your workspace
      </p>
    </div>
  );
}
