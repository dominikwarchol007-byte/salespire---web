"use client";

import { cn } from "@/lib/utils";
import { AGENT_STATUS_MAP } from "@/lib/constants";
import type { CampaignState } from "@/lib/types";

const MODE_STYLES = {
  thinking: "bg-violet-400 animate-pulse",
  acting: "bg-amber-400 animate-pulse",
  idle: "bg-blue-400",
  failed: "bg-red-400",
  done: "bg-emerald-400",
};

export function AgentStatusIndicator({ state }: { state: CampaignState }) {
  const status = AGENT_STATUS_MAP[state] ?? { label: state, mode: "idle" as const };
  return (
    <div className="flex items-center gap-2">
      <span className={cn("h-2 w-2 rounded-full", MODE_STYLES[status.mode])} />
      <span className="text-[11px] text-muted-foreground">{status.label}</span>
    </div>
  );
}
