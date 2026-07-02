"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  Legend,
  Pie,
  PieChart,
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatCurrency, formatNumber } from "@/lib/format";

const CHART = {
  1: "var(--chart-1)",
  2: "var(--chart-2)",
  3: "var(--chart-3)",
  4: "var(--chart-4)",
  5: "var(--chart-5)",
};

const axisProps = {
  stroke: "var(--muted-foreground)",
  fontSize: 12,
  tickLine: false,
  axisLine: false,
} as const;

function TooltipBox({
  active,
  payload,
  label,
  formatter,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color?: string }>;
  label?: string;
  formatter?: (v: number) => string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-border bg-popover px-3 py-2 text-sm shadow-soft">
      {label && <p className="mb-1 font-medium">{label}</p>}
      {payload.map((p) => (
        <p key={p.name} className="flex items-center gap-2 text-muted-foreground">
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: p.color }}
          />
          {p.name}:{" "}
          <span className="font-medium text-foreground">
            {formatter ? formatter(p.value) : formatNumber(p.value)}
          </span>
        </p>
      ))}
    </div>
  );
}

export function SalesBarChart({
  data,
}: {
  data: { month: string; sales: number }[];
}) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ left: -20, right: 8, top: 8 }}>
        <XAxis dataKey="month" {...axisProps} />
        <YAxis {...axisProps} />
        <Tooltip
          cursor={{ fill: "var(--secondary)" }}
          content={<TooltipBox />}
        />
        <Bar dataKey="sales" fill={CHART[1]} radius={[8, 8, 0, 0]} barSize={34} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function RevenueAreaChart({
  data,
}: {
  data: { month: string; revenue: number }[];
}) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data} margin={{ left: 4, right: 8, top: 8 }}>
        <defs>
          <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={CHART[2]} stopOpacity={0.4} />
            <stop offset="100%" stopColor={CHART[2]} stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="month" {...axisProps} />
        <YAxis
          {...axisProps}
          tickFormatter={(v) => formatCurrency(v, true)}
          width={56}
        />
        <Tooltip
          content={<TooltipBox formatter={(v) => formatCurrency(v)} />}
        />
        <Area
          type="monotone"
          dataKey="revenue"
          stroke={CHART[2]}
          strokeWidth={2.5}
          fill="url(#rev)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function CategoryDonut({
  data,
}: {
  data: { name: string; value: number }[];
}) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius={60}
          outerRadius={100}
          paddingAngle={3}
          stroke="var(--card)"
          strokeWidth={2}
        >
          {data.map((_, i) => (
            <Cell key={i} fill={CHART[((i % 5) + 1) as 1 | 2 | 3 | 4 | 5]} />
          ))}
        </Pie>
        <Tooltip content={<TooltipBox />} />
        <Legend
          iconType="circle"
          formatter={(v) => (
            <span className="text-sm text-muted-foreground">{v}</span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function AgentSalesChart({
  data,
}: {
  data: { name: string; sales: number; revenue: number }[];
}) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ left: 20, right: 16, top: 8 }}
      >
        <XAxis type="number" {...axisProps} />
        <YAxis
          type="category"
          dataKey="name"
          {...axisProps}
          width={110}
        />
        <Tooltip
          cursor={{ fill: "var(--secondary)" }}
          content={<TooltipBox />}
        />
        <Bar dataKey="sales" fill={CHART[1]} radius={[0, 8, 8, 0]} barSize={22} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function LeadSourcePie({
  data,
}: {
  data: { name: string; value: number }[];
}) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          outerRadius={100}
          stroke="var(--card)"
          strokeWidth={2}
          label={(props) => `${(props as { name: string }).name}`}
        >
          {data.map((_, i) => (
            <Cell key={i} fill={CHART[((i % 5) + 1) as 1 | 2 | 3 | 4 | 5]} />
          ))}
        </Pie>
        <Tooltip content={<TooltipBox />} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function ConversionRadial({ value }: { value: number }) {
  const data = [{ name: "Conversion", value }];
  return (
    <ResponsiveContainer width="100%" height={220}>
      <RadialBarChart
        innerRadius="70%"
        outerRadius="100%"
        data={data}
        startAngle={90}
        endAngle={-270}
      >
        <PolarAngleAxis
          type="number"
          domain={[0, 100]}
          angleAxisId={0}
          tick={false}
        />
        <RadialBar
          background={{ fill: "var(--secondary)" }}
          dataKey="value"
          cornerRadius={20}
          fill={CHART[2]}
        />
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="middle"
          className="fill-foreground font-display text-3xl font-semibold"
        >
          {value}%
        </text>
      </RadialBarChart>
    </ResponsiveContainer>
  );
}
