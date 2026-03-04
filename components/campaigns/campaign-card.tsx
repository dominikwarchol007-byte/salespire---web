"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { CampaignStateBadge } from "@/components/shared/state-badge";
import { ProbabilityBadge } from "@/components/shared/probability-badge";
import { AgentStatusIndicator } from "@/components/shared/agent-status-indicator";
import { HealthScoreRing } from "@/components/shared/health-score-ring";
import type { CampaignWithAccount } from "@/lib/types";

export function CampaignCard({
  campaign,
  index = 0,
}: {
  campaign: CampaignWithAccount;
  index?: number;
}) {
  const strategy = campaign.latest_strategy?.decision_json;
  const confidence = strategy?.confidence ?? 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link href={`/campaigns/${campaign.id}`}>
        <Card className="group relative overflow-hidden border-border/50 bg-card p-5 transition-all hover:border-border hover:bg-card/80">
          <div className="flex items-start justify-between">
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-[15px] font-semibold tracking-tight">
                {campaign.account?.company ?? "Unknown Account"}
              </h3>
              <p className="mt-0.5 text-[12px] text-muted-foreground">
                {campaign.account?.contact_name} &middot;{" "}
                {campaign.account?.platform}
              </p>
            </div>
            <HealthScoreRing score={campaign.health_score} />
          </div>

          <div className="mt-3 flex items-center gap-2">
            <CampaignStateBadge state={campaign.state} />
            <AgentStatusIndicator state={campaign.state} />
          </div>

          {strategy && (
            <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
              {strategy.strategy}
            </p>
          )}

          {campaign.next_action && (
            <div className="mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <ArrowRight className="h-3 w-3" />
              <span>
                Next: {campaign.next_action.action_type.replace("_", " ")}
              </span>
            </div>
          )}

          <div className="mt-4 flex items-center gap-3">
            {confidence > 0 && <ProbabilityBadge value={confidence} />}
          </div>

          <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-blue-500/0 via-blue-500/20 to-blue-500/0 opacity-0 transition-opacity group-hover:opacity-100" />
        </Card>
      </Link>
    </motion.div>
  );
}
