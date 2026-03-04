"use client";

import { Card } from "@/components/ui/card";
import { UsageMeter } from "@/components/billing/usage-meter";
import { PlanCard } from "@/components/billing/plan-card";
import { useCampaigns } from "@/hooks/use-campaigns";
import { useActions } from "@/hooks/use-actions";

export default function BillingPage() {
  const { data: campaigns } = useCampaigns();
  const { data: actionsData } = useActions();

  const totalTokensUsed =
    campaigns?.reduce((sum, c) => sum + c.tokens_used, 0) ?? 0;
  const totalBudget =
    campaigns?.reduce((sum, c) => sum + c.monthly_token_budget, 0) ?? 3_000_000;

  const actionsCompleted =
    actionsData?.actions.filter((a) => a.state === "COMPLETED").length ?? 0;
  const dmsSent =
    actionsData?.actions.filter(
      (a) =>
        a.action_type === "linkedin_message" &&
        (a.state === "COMPLETED" || a.state === "EXECUTED")
    ).length ?? 0;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">
          Usage & Billing
        </h1>
        <p className="mt-0.5 text-[13px] text-muted-foreground">
          Monitor resource consumption and manage your plan
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="border-border/50 p-5 space-y-5 lg:col-span-2">
          <h3 className="text-[13px] font-semibold">Current Period Usage</h3>
          <UsageMeter
            label="LLM Tokens"
            current={totalTokensUsed}
            limit={totalBudget}
          />
          <UsageMeter
            label="Actions Executed"
            current={actionsCompleted}
            limit={500}
          />
          <UsageMeter
            label="DMs Sent"
            current={dmsSent}
            limit={500}
          />
          <UsageMeter
            label="Active Campaigns"
            current={campaigns?.filter((c) => !["CLOSED_WON", "CLOSED_LOST", "FAILED"].includes(c.state)).length ?? 0}
            limit={50}
          />
        </Card>

        <PlanCard />
      </div>
    </div>
  );
}
