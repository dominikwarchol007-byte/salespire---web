"use client";

import { cn } from "@/lib/utils";

export function ProbabilityBadge({ value }: { value: number }) {
  const pct = Math.round(value * 100);
  const color =
    pct >= 70
      ? "text-emerald-400 bg-emerald-400/10"
      : pct >= 40
        ? "text-blue-400 bg-blue-400/10"
        : "text-amber-400 bg-amber-400/10";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold tabular-nums",
        color
      )}
    >
      P(close) {pct}%
    </span>
  );
}
