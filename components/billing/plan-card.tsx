"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";

export function PlanCard() {
  return (
    <Card className="border-border/50 p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10">
            <Zap className="h-4 w-4 text-blue-400" />
          </div>
          <div>
            <h3 className="text-[14px] font-semibold">Growth Plan</h3>
            <p className="text-[11px] text-muted-foreground">
              Billed monthly
            </p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold">$299</span>
          <span className="text-[12px] text-muted-foreground">/mo</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 text-[12px]">
        <div className="rounded-lg bg-muted/50 p-3">
          <span className="text-muted-foreground">Campaigns</span>
          <p className="mt-0.5 font-semibold">Up to 50</p>
        </div>
        <div className="rounded-lg bg-muted/50 p-3">
          <span className="text-muted-foreground">Monthly Tokens</span>
          <p className="mt-0.5 font-semibold">3M tokens</p>
        </div>
        <div className="rounded-lg bg-muted/50 p-3">
          <span className="text-muted-foreground">DMs / Month</span>
          <p className="mt-0.5 font-semibold">500</p>
        </div>
        <div className="rounded-lg bg-muted/50 p-3">
          <span className="text-muted-foreground">Support</span>
          <p className="mt-0.5 font-semibold">Priority</p>
        </div>
      </div>

      <Button variant="outline" size="sm" className="w-full text-[12px]">
        Upgrade Plan
      </Button>
    </Card>
  );
}
