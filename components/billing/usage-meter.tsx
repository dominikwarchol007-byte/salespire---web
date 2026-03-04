"use client";

import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export function UsageMeter({
  label,
  current,
  limit,
  unit = "",
}: {
  label: string;
  current: number;
  limit: number;
  unit?: string;
}) {
  const pct = Math.min((current / limit) * 100, 100);
  const isHigh = pct > 80;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-medium">{label}</span>
        <span
          className={cn(
            "text-[12px] tabular-nums",
            isHigh ? "text-amber-400" : "text-muted-foreground"
          )}
        >
          {formatNumber(current)}{unit} / {formatNumber(limit)}{unit}
        </span>
      </div>
      <Progress value={pct} className="h-2" />
    </div>
  );
}

function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}
