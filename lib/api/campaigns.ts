import api from "../api";
import type { Campaign, CampaignListResponse, CampaignState } from "../types";

export async function getCampaigns(params?: {
  state?: CampaignState;
  offset?: number;
  limit?: number;
}): Promise<CampaignListResponse> {
  const { data } = await api.get("/campaigns", { params });
  return data;
}

export async function getCampaign(id: string): Promise<Campaign> {
  const { data } = await api.get(`/campaigns/${id}`);
  return data;
}

export async function transitionCampaign(
  id: string,
  targetState: CampaignState
): Promise<Campaign> {
  const { data } = await api.post(`/campaigns/${id}/transition`, {
    target_state: targetState,
  });
  return data;
}

export async function triggerPlanning(id: string): Promise<void> {
  await api.post(`/campaigns/${id}/plan`);
}

export async function updateCampaign(
  id: string,
  body: Partial<{
    monthly_token_budget: number;
    planning_prompt_version: string;
    messaging_prompt_version: string;
  }>
): Promise<Campaign> {
  const { data } = await api.patch(`/campaigns/${id}`, body);
  return data;
}
