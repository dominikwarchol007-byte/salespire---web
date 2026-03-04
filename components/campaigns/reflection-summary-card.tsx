"use client";

import { Lightbulb } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { StrategyDecision } from "@/lib/types";

export function ReflectionSummaryCard({
  strategies,
}: {
  strategies: StrategyDecision[];
}) {
  if (strategies.length === 0) return null;

  const latest = strategies[0];
  const d = latest.decision_json;

  return (
    <Card className="border-border/50 p-5 space-y-3">
      <div className="flex items-center gap-2">
        <Lightbulb className="h-4 w-4 text-amber-400" />
        <h3 className="text-[13px] font-semibold">Latest Insight</h3>
      </div>
      <p className="text-[13px] leading-relaxed text-muted-foreground">
        {d.observation_summary}
      </p>
      <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
        <span>Next check in {d.next_check_hours}h</span>
        <span>&middot;</span>
        <span>{new Date(latest.created_at).toLocaleDateString()}</span>
      </div>
    </Card>
  );
}
