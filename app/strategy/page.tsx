"use client";

import { PersonaMatrix } from "@/components/strategy/persona-matrix";
import { ObjectionChart } from "@/components/strategy/objection-chart";
import { TimingCurve } from "@/components/strategy/timing-curve";
import { WinRateCard } from "@/components/strategy/win-rate-card";

export default function StrategyPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">
          Learning Intelligence
        </h1>
        <p className="mt-0.5 text-[13px] text-muted-foreground">
          How your AI agent is learning and adapting across all campaigns
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <PersonaMatrix />
        <WinRateCard />
        <ObjectionChart />
        <TimingCurve />
      </div>
    </div>
  );
}
