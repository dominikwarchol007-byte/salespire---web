"use client";

import { Card } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const DATA = [
  { objection: "Pricing", resolved: 72, total: 100 },
  { objection: "Timing", resolved: 85, total: 100 },
  { objection: "Competition", resolved: 58, total: 100 },
  { objection: "Authority", resolved: 64, total: 100 },
  { objection: "Need", resolved: 91, total: 100 },
  { objection: "Technical", resolved: 47, total: 100 },
];

export function ObjectionChart() {
  return (
    <Card className="border-border/50 p-5">
      <h3 className="text-[13px] font-semibold mb-4">
        Objection Resolution Rates
      </h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={DATA} layout="vertical" margin={{ left: 0, right: 12 }}>
          <XAxis type="number" domain={[0, 100]} hide />
          <YAxis
            dataKey="objection"
            type="category"
            width={80}
            tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              background: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
              fontSize: "12px",
            }}
            formatter={(value) => [`${value}%`, "Resolved"]}
          />
          <Bar
            dataKey="resolved"
            fill="hsl(220 70% 55%)"
            radius={[0, 4, 4, 0]}
            barSize={16}
          />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
