"use client";

import { Card } from "@/components/ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const DATA = [
  { hour: "6am", rate: 12 },
  { hour: "8am", rate: 28 },
  { hour: "9am", rate: 45 },
  { hour: "10am", rate: 52 },
  { hour: "11am", rate: 48 },
  { hour: "12pm", rate: 35 },
  { hour: "1pm", rate: 32 },
  { hour: "2pm", rate: 55 },
  { hour: "3pm", rate: 62 },
  { hour: "4pm", rate: 41 },
  { hour: "5pm", rate: 28 },
  { hour: "6pm", rate: 15 },
];

export function TimingCurve() {
  return (
    <Card className="border-border/50 p-5">
      <h3 className="text-[13px] font-semibold mb-4">
        Optimal Send Times
      </h3>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={DATA} margin={{ left: -20, right: 12 }}>
          <XAxis
            dataKey="hour"
            tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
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
            formatter={(value) => [`${value}%`, "Response Rate"]}
          />
          <Line
            type="monotone"
            dataKey="rate"
            stroke="hsl(160 60% 50%)"
            strokeWidth={2}
            dot={{ r: 3, fill: "hsl(160 60% 50%)" }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
