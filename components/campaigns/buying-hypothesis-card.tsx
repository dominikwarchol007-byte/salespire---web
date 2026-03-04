"use client";

import { Brain, Target, AlertTriangle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { ConfidenceMeter } from "@/components/shared/confidence-meter";
import type { StrategyDecision } from "@/lib/types";

export function BuyingHypothesisCard({
  strategy,
}: {
  strategy?: StrategyDecision;
}) {
  if (!strategy) {
    return (
      <Card className="border-border/50 p-5">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Brain className="h-4 w-4" />
          <span className="text-[13px]">No strategy computed yet</span>
        </div>
      </Card>
    );
  }

  const d = strategy.decision_json;

  return (
    <Card className="border-border/50 p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Brain className="h-4 w-4 text-violet-400" />
          <h3 className="text-[13px] font-semibold">Buying Hypothesis</h3>
        </div>
        <span className="text-[10px] text-muted-foreground">
          {strategy.strategy_template_version}
        </span>
      </div>

      <ConfidenceMeter value={d.confidence} label="Strategic Confidence" />

      <div className="space-y-3">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground mb-1">
            <Target className="h-3 w-3" />
            Observation
          </div>
          <p className="text-[13px] leading-relaxed">{d.observation_summary}</p>
        </div>

        <div>
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground mb-1">
            <AlertTriangle className="h-3 w-3" />
            Strategy
          </div>
          <p className="text-[13px] leading-relaxed">{d.strategy}</p>
        </div>

        {d.actions.length > 0 && (
          <div className="space-y-2 pt-1">
            <span className="text-[11px] font-medium text-muted-foreground">
              Planned Actions
            </span>
            {d.actions.map((action, i) => (
              <div
                key={i}
                className="rounded-lg border border-border/50 bg-muted/30 px-3 py-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-medium">
                    {action.action_type.replace("_", " ")}
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    Priority {action.priority}
                  </span>
                </div>
                <p className="mt-1 text-[12px] text-muted-foreground leading-relaxed">
                  {action.reasoning}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}
