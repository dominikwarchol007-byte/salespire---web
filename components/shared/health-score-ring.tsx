"use client";

import { cn } from "@/lib/utils";

export function HealthScoreRing({
  score,
  size = 36,
}: {
  score: number | null;
  size?: number;
}) {
  if (score === null) {
    return (
      <div
        className="flex items-center justify-center rounded-full bg-muted text-[10px] text-muted-foreground"
        style={{ width: size, height: size }}
      >
        —
      </div>
    );
  }

  const radius = (size - 6) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;
  const color =
    score >= 75
      ? "stroke-emerald-400"
      : score >= 50
        ? "stroke-blue-400"
        : score >= 25
          ? "stroke-amber-400"
          : "stroke-red-400";

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={3}
          className="stroke-muted"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={3}
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
          strokeLinecap="round"
          className={cn("transition-all duration-700", color)}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[10px] font-semibold tabular-nums">
        {score}
      </span>
    </div>
  );
}
