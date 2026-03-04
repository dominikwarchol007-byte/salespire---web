"use client";

import { ArrowLeft, Pause, Play, Zap } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CampaignStateBadge } from "@/components/shared/state-badge";
import { ProbabilityBadge } from "@/components/shared/probability-badge";
import { HealthScoreRing } from "@/components/shared/health-score-ring";
import { AgentStatusIndicator } from "@/components/shared/agent-status-indicator";
import { useTransitionCampaign, useTriggerPlanning } from "@/hooks/use-campaigns";
import type { CampaignWithAccount } from "@/lib/types";
import { TERMINAL_STATES } from "@/lib/constants";

export function CampaignHeader({ campaign }: { campaign: CampaignWithAccount }) {
  const transition = useTransitionCampaign();
  const planning = useTriggerPlanning();

  const isPaused = campaign.state === "PAUSED";
  const isTerminal = TERMINAL_STATES.includes(campaign.state);
  const confidence = campaign.latest_strategy?.decision_json.confidence ?? 0;

  return (
    <div className="space-y-4">
      <Link
        href="/campaigns"
        className="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Campaigns
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-semibold tracking-tight">
              {campaign.account?.company ?? "Campaign"}
            </h1>
            <HealthScoreRing score={campaign.health_score} size={32} />
          </div>
          <div className="flex items-center gap-3">
            <CampaignStateBadge state={campaign.state} />
            <AgentStatusIndicator state={campaign.state} />
            {confidence > 0 && <ProbabilityBadge value={confidence} />}
          </div>
          <p className="text-[13px] text-muted-foreground">
            {campaign.account?.contact_name} &middot;{" "}
            {campaign.account?.platform} &middot; v{campaign.campaign_model_version}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {!isTerminal && (
            <>
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5 text-[12px]"
                onClick={() =>
                  transition.mutate({
                    id: campaign.id,
                    state: isPaused ? "ACTIVE" : "PAUSED",
                  })
                }
              >
                {isPaused ? (
                  <Play className="h-3.5 w-3.5" />
                ) : (
                  <Pause className="h-3.5 w-3.5" />
                )}
                {isPaused ? "Resume" : "Pause"}
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5 text-[12px]"
                onClick={() => planning.mutate(campaign.id)}
                disabled={planning.isPending}
              >
                <Zap className="h-3.5 w-3.5" />
                Plan Now
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
