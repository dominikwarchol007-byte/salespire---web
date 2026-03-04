"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export function ConfidenceBar({ value }: { value: number }) {
  const pct = Math.round(value * 100);
  const color =
    pct >= 70
      ? "bg-emerald-400"
      : pct >= 40
        ? "bg-blue-400"
        : "bg-amber-400";

  return (
    <div className="flex items-center gap-3">
      <span className="text-[11px] text-muted-foreground w-24">
        Agent confidence
      </span>
      <div className="flex-1 h-2 overflow-hidden rounded-full bg-muted">
        <motion.div
          className={cn("h-full rounded-full", color)}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6 }}
        />
      </div>
      <span className="text-[12px] font-semibold tabular-nums w-10 text-right">
        {pct}%
      </span>
    </div>
  );
}
