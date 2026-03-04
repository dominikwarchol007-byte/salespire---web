"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export function ConfidenceMeter({
  value,
  label = "Confidence",
  size = "default",
}: {
  value: number;
  label?: string;
  size?: "sm" | "default";
}) {
  const pct = Math.round(value * 100);
  const barColor =
    pct >= 70
      ? "bg-emerald-400"
      : pct >= 40
        ? "bg-blue-400"
        : "bg-amber-400";

  return (
    <div className={cn("flex flex-col gap-1.5", size === "sm" ? "w-24" : "w-full")}>
      <div className="flex items-center justify-between">
        <span className="text-[11px] text-muted-foreground">{label}</span>
        <span className="text-[11px] font-semibold tabular-nums">{pct}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <motion.div
          className={cn("h-full rounded-full", barColor)}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
