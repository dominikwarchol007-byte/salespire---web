"use client";

import { useQuery } from "@tanstack/react-query";
import { USE_MOCKS } from "@/lib/constants";
import { getSystemHealth, getCampaignHealth } from "@/lib/api/health";

export function useSystemHealth() {
  return useQuery({
    queryKey: ["system-health"],
    queryFn: async () => {
      if (USE_MOCKS) {
        return {
          status: "healthy",
          database: "connected",
          timestamp: new Date().toISOString(),
          version: "4.0.0",
        };
      }
      return getSystemHealth();
    },
    refetchInterval: 60_000,
  });
}

export function useCampaignHealth() {
  return useQuery({
    queryKey: ["campaign-health"],
    queryFn: async () => {
      if (USE_MOCKS) {
        return {
          active_campaigns: 4,
          average_health_score: 76,
          state_distribution: {
            PLANNING: 1,
            WAITING_FOR_REPLY: 1,
            ACTIVE: 1,
            CLOSED_WON: 1,
            ACTION_PENDING: 1,
            FAILED: 1,
          },
        };
      }
      return getCampaignHealth();
    },
  });
}
