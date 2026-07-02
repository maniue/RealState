"use client";

import * as React from "react";
import Image from "next/image";
import {
  DollarSign,
  Eye,
  Target,
  TrendingUp,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import {
  AgentSalesChart,
  ConversionRadial,
  LeadSourcePie,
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
import { Progress } from "@/components/ui/progress";
import { monthlySales } from "@/lib/mock-data";
import { formatCurrency, formatNumber } from "@/lib/format";

export default function AnalyticsPage() {
  const { properties, agents, inquiries } = useData();

  const totalRevenue = React.useMemo(
    () => agents.reduce((sum, a) => sum + a.revenue, 0),
    [agents],
  );
  const lastMonth = monthlySales[monthlySales.length - 1];

  const conversion = React.useMemo(() => {
    const closed = inquiries.filter((i) => i.status === "Closed").length;
    return inquiries.length
      ? Math.round((closed / inquiries.length) * 100)
      : 0;
  }, [inquiries]);

  const agentSales = React.useMemo(
    () =>
      [...agents]
        .sort((a, b) => b.sales - a.sales)
        .map((a) => ({ name: a.name.split(" ")[0], sales: a.sales, revenue: a.revenue })),
    [agents],
  );

  const topAgents = React.useMemo(
    () => [...agents].sort((a, b) => b.revenue - a.revenue).slice(0, 4),
    [agents],
  );

  const mostViewed = React.useMemo(
    () => [...properties].sort((a, b) => b.views - a.views).slice(0, 5),
    [properties],
  );

  const leadSources = React.useMemo(() => {
    const map = new Map<string, number>();
    inquiries.forEach((i) => map.set(i.source, (map.get(i.source) ?? 0) + 1));
    return Array.from(map, ([name, value]) => ({ name, value }));
  }, [inquiries]);

  const maxViews = Math.max(...mostViewed.map((p) => p.views), 1);

  return (
    <div>
      <PageHeader
        title="Sales & Revenue Analytics"
        description="A complete view of performance across your business."
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          label="Total Revenue"
          value={formatCurrency(totalRevenue, true)}
          icon={DollarSign}
          accent="accent"
          delta={18}
        />
        <StatCard
          label="Monthly Revenue"
          value={formatCurrency(lastMonth.revenue, true)}
          icon={TrendingUp}
          delta={15}
          delay={0.05}
        />
        <StatCard
          label="Conversion Rate"
          value={`${conversion}%`}
          icon={Target}
          accent="info"
          delta={4}
          delay={0.1}
        />
        <StatCard
          label="Total Views"
          value={formatNumber(
            properties.reduce((s, p) => s + p.views, 0),
            true,
          )}
          icon={Eye}
          accent="warning"
          delta={11}
          delay={0.15}
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-display text-lg">Sales by month</CardTitle>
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
        <Card>
          <CardHeader>
            <CardTitle className="font-display text-lg">Sales by agent</CardTitle>
          </CardHeader>
          <CardContent>
            <AgentSalesChart data={agentSales} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-display text-lg">Lead sources</CardTitle>
          </CardHeader>
          <CardContent>
            <LeadSourcePie data={leadSources} />
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="font-display text-lg">
              Conversion rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ConversionRadial value={conversion} />
            <p className="mt-2 text-center text-sm text-muted-foreground">
              {inquiries.filter((i) => i.status === "Closed").length} closed of{" "}
              {inquiries.length} leads
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-display text-lg">
              Top performing agents
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {topAgents.map((a, i) => (
              <div key={a.id} className="flex items-center gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  {i + 1}
                </span>
                <div className="relative h-9 w-9 overflow-hidden rounded-full">
                  <Image
                    src={a.photo}
                    alt={a.name}
                    fill
                    sizes="36px"
                    className="object-cover"
                    unoptimized={a.photo.startsWith("blob:")}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{a.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {a.sales} sales
                  </p>
                </div>
                <span className="text-sm font-semibold">
                  {formatCurrency(a.revenue, true)}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-display text-lg">
              Most viewed properties
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {mostViewed.map((p) => (
              <div key={p.id}>
                <div className="flex items-center justify-between text-sm">
                  <span className="line-clamp-1 font-medium">{p.title}</span>
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Eye className="h-3.5 w-3.5" />
                    {formatNumber(p.views)}
                  </span>
                </div>
                <Progress
                  className="mt-1.5"
                  value={(p.views / maxViews) * 100}
                />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="font-display text-lg">
            Property performance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {properties.slice(0, 6).map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between rounded-xl border border-border p-3"
              >
                <div className="min-w-0">
                  <p className="line-clamp-1 text-sm font-medium">{p.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatCurrency(p.price, true)}
                  </p>
                </div>
                <Badge variant="secondary">{formatNumber(p.views)} views</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
