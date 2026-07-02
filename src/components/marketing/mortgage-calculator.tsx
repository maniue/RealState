"use client";

import * as React from "react";
import { Calculator } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { formatCurrency } from "@/lib/format";

function Row({
  label,
  value,
  suffix,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  suffix: string;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <Label className="text-muted-foreground">{label}</Label>
        <span className="font-medium">{suffix}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[var(--accent)]"
      />
    </div>
  );
}

export function MortgageCalculator({ price }: { price: number }) {
  const [down, setDown] = React.useState(20);
  const [rate, setRate] = React.useState(6.5);
  const [years, setYears] = React.useState(30);

  const loan = price * (1 - down / 100);
  const monthlyRate = rate / 100 / 12;
  const n = years * 12;
  const monthly =
    monthlyRate === 0
      ? loan / n
      : (loan * monthlyRate * Math.pow(1 + monthlyRate, n)) /
        (Math.pow(1 + monthlyRate, n) - 1);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-display text-lg">
          <Calculator className="h-5 w-5 text-accent" /> Mortgage Calculator
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <Row
          label="Down Payment"
          value={down}
          suffix={`${down}% · ${formatCurrency((price * down) / 100, true)}`}
          min={5}
          max={60}
          step={1}
          onChange={setDown}
        />
        <Row
          label="Interest Rate"
          value={rate}
          suffix={`${rate.toFixed(1)}%`}
          min={2}
          max={12}
          step={0.1}
          onChange={setRate}
        />
        <Row
          label="Loan Term"
          value={years}
          suffix={`${years} years`}
          min={10}
          max={30}
          step={5}
          onChange={setYears}
        />

        <div className="rounded-xl bg-primary p-5 text-center text-primary-foreground">
          <p className="text-xs uppercase tracking-wide opacity-80">
            Estimated Monthly Payment
          </p>
          <p className="mt-1 font-display text-3xl font-semibold">
            {formatCurrency(monthly)}
          </p>
          <p className="mt-1 text-xs opacity-70">
            Loan amount {formatCurrency(loan, true)} · principal &amp; interest
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
