"use client";

import { useQuery } from "@tanstack/react-query";
import { mockStrategies } from "@/lib/mock-data";
import type { StrategyDecision } from "@/lib/types";

export function useStrategies(campaignId: string) {
  return useQuery({
    queryKey: ["strategies", campaignId],
    queryFn: async (): Promise<StrategyDecision[]> => {
      return mockStrategies.filter((s) => s.campaign_id === campaignId);
    },
    staleTime: 60_000,
    enabled: !!campaignId,
  });
}
