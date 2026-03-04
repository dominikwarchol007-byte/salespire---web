"use client";

import { useQuery } from "@tanstack/react-query";
import { USE_MOCKS } from "@/lib/constants";
import { getActions } from "@/lib/api/actions";
import { mockActions } from "@/lib/mock-data";

export function useActions(campaignId?: string) {
  return useQuery({
    queryKey: ["actions", campaignId],
    queryFn: async () => {
      if (USE_MOCKS) {
        const filtered = campaignId
          ? mockActions.filter((a) => a.campaign_id === campaignId)
          : mockActions;
        return { actions: filtered, total: filtered.length };
      }
      return getActions({ campaign_id: campaignId });
    },
  });
}
