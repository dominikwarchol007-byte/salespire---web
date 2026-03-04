"use client";

import { TrendingUp, TrendingDown } from "lucide-react";
import { Card } from "@/components/ui/card";

const STRATEGIES = [
  { name: "Multi-thread engagement", winRate: 0.42, campaigns: 14, trend: "up" as const },
  { name: "Direct executive pitch", winRate: 0.31, campaigns: 22, trend: "down" as const },
  { name: "Value-first nurture", winRate: 0.38, campaigns: 18, trend: "up" as const },
  { name: "Social proof approach", winRate: 0.29, campaigns: 8, trend: "up" as const },
];

export function WinRateCard() {
  const overallWinRate = 0.34;

  return (
    <Card className="border-border/50 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[13px] font-semibold">Strategy Win Rates</h3>
        <span className="text-lg font-bold tabular-nums text-emerald-400">
          {Math.round(overallWinRate * 100)}%
        </span>
      </div>

      <div className="space-y-3">
        {STRATEGIES.map((s) => (
          <div
            key={s.name}
            className="flex items-center justify-between rounded-lg bg-muted/30 px-3 py-2"
          >
            <div className="min-w-0">
              <span className="text-[12px] font-medium">{s.name}</span>
              <span className="ml-2 text-[10px] text-muted-foreground">
                n={s.campaigns}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {s.trend === "up" ? (
                <TrendingUp className="h-3 w-3 text-emerald-400" />
              ) : (
                <TrendingDown className="h-3 w-3 text-rose-400" />
              )}
              <span className="text-[12px] font-semibold tabular-nums">
                {Math.round(s.winRate * 100)}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
