"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CampaignCard } from "@/components/campaigns/campaign-card";
import { CampaignGridSkeleton } from "@/components/shared/loading-skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { useCampaigns } from "@/hooks/use-campaigns";
import type { CampaignState } from "@/lib/types";
import { CAMPAIGN_STATE_CONFIG } from "@/lib/constants";

const FILTER_STATES: (CampaignState | "ALL")[] = [
  "ALL",
  "ACTIVE",
  "PLANNING",
  "ACTION_PENDING",
  "WAITING_FOR_REPLY",
  "CLOSED_WON",
  "PAUSED",
  "FAILED",
];

export default function CampaignsPage() {
  const [filter, setFilter] = useState<CampaignState | "ALL">("ALL");
  const { data: campaigns, isLoading } = useCampaigns(
    filter === "ALL" ? undefined : filter
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">
            Revenue Pursuits
          </h1>
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            Active campaigns managed by your AI sales agent
          </p>
        </div>
        <Button size="sm" className="gap-1.5 text-[13px]">
          <Plus className="h-3.5 w-3.5" />
          New Campaign
        </Button>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {FILTER_STATES.map((state) => (
          <button
            key={state}
            onClick={() => setFilter(state)}
            className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-[12px] font-medium transition-colors ${
              filter === state
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:bg-accent/50"
            }`}
          >
            {state === "ALL"
              ? "All"
              : CAMPAIGN_STATE_CONFIG[state]?.label ?? state}
          </button>
        ))}
      </div>

      {isLoading ? (
        <CampaignGridSkeleton />
      ) : !campaigns || campaigns.length === 0 ? (
        <EmptyState
          title="No campaigns found"
          description="Create your first campaign to start autonomous outreach."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((campaign, i) => (
            <CampaignCard key={campaign.id} campaign={campaign} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
