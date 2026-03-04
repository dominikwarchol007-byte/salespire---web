"use client";

import { useCampaign } from "@/hooks/use-campaigns";
import { useActions } from "@/hooks/use-actions";
import { useStrategies } from "@/hooks/use-strategies";
import { CampaignHeader } from "@/components/campaigns/campaign-header";
import { BuyingHypothesisCard } from "@/components/campaigns/buying-hypothesis-card";
import { StrategyTimeline } from "@/components/campaigns/strategy-timeline";
import { MemoryPanel } from "@/components/campaigns/memory-panel";
import { ReflectionSummaryCard } from "@/components/campaigns/reflection-summary-card";
import { DetailSkeleton } from "@/components/shared/loading-skeleton";

export default function CampaignDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = params;
  const { data: campaign, isLoading: campaignLoading } = useCampaign(id);
  const { data: actionsData } = useActions(id);
  const { data: strategies } = useStrategies(id);

  if (campaignLoading || !campaign) {
    return <DetailSkeleton />;
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <CampaignHeader campaign={campaign} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <BuyingHypothesisCard strategy={campaign.latest_strategy} />
          <StrategyTimeline actions={actionsData?.actions ?? []} />
        </div>

        <div className="space-y-6">
          {strategies && strategies.length > 0 && (
            <ReflectionSummaryCard strategies={strategies} />
          )}
          {campaign.account_id && (
            <MemoryPanel accountId={campaign.account_id} />
          )}
        </div>
      </div>
    </div>
  );
}
