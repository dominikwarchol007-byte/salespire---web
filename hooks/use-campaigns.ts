"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { USE_MOCKS } from "@/lib/constants";
import {
  getCampaigns,
  getCampaign,
  transitionCampaign,
  triggerPlanning,
} from "@/lib/api/campaigns";
import { getActions } from "@/lib/api/actions";
import { getAccounts } from "@/lib/api/accounts";
import {
  mockCampaigns,
  mockAccounts,
  mockActions,
  mockStrategies,
  getMockCampaignsWithAccounts,
} from "@/lib/mock-data";
import type { CampaignState, CampaignWithAccount } from "@/lib/types";

export function useCampaigns(state?: CampaignState) {
  return useQuery({
    queryKey: ["campaigns", state],
    queryFn: async (): Promise<CampaignWithAccount[]> => {
      if (USE_MOCKS) {
        let result = getMockCampaignsWithAccounts();
        if (state) result = result.filter((c) => c.state === state);
        return result;
      }
      const [campaignRes, accountRes, actionRes] = await Promise.all([
        getCampaigns({ state }),
        getAccounts(),
        getActions(),
      ]);
      return campaignRes.campaigns.map((c) => ({
        ...c,
        account: accountRes.accounts.find((a) => a.id === c.account_id),
        next_action: actionRes.actions.find(
          (a) => a.campaign_id === c.id && a.state === "SCHEDULED"
        ),
      }));
    },
    refetchInterval: 30_000,
  });
}

export function useCampaign(id: string) {
  return useQuery({
    queryKey: ["campaign", id],
    queryFn: async () => {
      if (USE_MOCKS) {
        const c = mockCampaigns.find((c) => c.id === id);
        if (!c) throw new Error("Not found");
        return {
          ...c,
          account: mockAccounts.find((a) => a.id === c.account_id),
          latest_strategy: mockStrategies.find((s) => s.campaign_id === c.id),
          next_action: mockActions.find(
            (a) => a.campaign_id === c.id && a.state === "SCHEDULED"
          ),
        } as CampaignWithAccount;
      }
      const campaign = await getCampaign(id);
      const [accountRes, actionRes] = await Promise.all([
        getAccounts(),
        getActions({ campaign_id: id }),
      ]);
      return {
        ...campaign,
        account: accountRes.accounts.find((a) => a.id === campaign.account_id),
        next_action: actionRes.actions.find((a) => a.state === "SCHEDULED"),
      } as CampaignWithAccount;
    },
  });
}

export function useTransitionCampaign() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, state }: { id: string; state: CampaignState }) =>
      transitionCampaign(id, state),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["campaigns"] });
      qc.invalidateQueries({ queryKey: ["campaign"] });
    },
  });
}

export function useTriggerPlanning() {
  return useMutation({
    mutationFn: (id: string) => triggerPlanning(id),
  });
}
