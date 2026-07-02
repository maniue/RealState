"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  icon: Icon,
  delta,
  delay = 0,
  accent = "primary",
}: {
  label: string;
  value: string | number;
  icon: React.ElementType;
  delta?: number;
  delay?: number;
  accent?: "primary" | "accent" | "warning" | "info";
}) {
  const up = (delta ?? 0) >= 0;
  const accentMap = {
    primary: "bg-primary/10 text-primary",
    accent: "bg-accent/10 text-accent",
    warning: "bg-warning/10 text-warning",
    info: "bg-info/10 text-info",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <Card className="p-5 transition-shadow duration-300 hover:shadow-glow">
        <div className="flex items-center justify-between">
          <span
            className={cn(
              "grid h-11 w-11 place-items-center rounded-xl",
              accentMap[accent],
            )}
          >
            <Icon className="h-5 w-5" />
          </span>
          {delta !== undefined && (
            <span
              className={cn(
                "flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-medium",
                up
                  ? "bg-success/15 text-success"
                  : "bg-destructive/15 text-destructive",
              )}
            >
              {up ? (
                <ArrowUpRight className="h-3.5 w-3.5" />
              ) : (
                <ArrowDownRight className="h-3.5 w-3.5" />
              )}
              {Math.abs(delta)}%
            </span>
          )}
        </div>
        <p className="mt-4 font-display text-2xl font-semibold tracking-tight">
          {value}
        </p>
        <p className="mt-0.5 text-sm text-muted-foreground">{label}</p>
      </Card>
    </motion.div>
  );
}
