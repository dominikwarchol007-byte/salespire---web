"use client";

import { cn } from "@/lib/utils";
import { CAMPAIGN_STATE_CONFIG, ACTION_STATE_CONFIG } from "@/lib/constants";
import type { CampaignState, ActionState } from "@/lib/types";

export function CampaignStateBadge({ state }: { state: CampaignState }) {
  const config = CAMPAIGN_STATE_CONFIG[state];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium",
        config.bgColor,
        config.color
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", config.dotColor)} />
      {config.label}
    </span>
  );
}

export function ActionStateBadge({ state }: { state: ActionState }) {
  const config = ACTION_STATE_CONFIG[state];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-medium bg-muted",
        config.color
      )}
    >
      {config.label}
    </span>
  );
}
