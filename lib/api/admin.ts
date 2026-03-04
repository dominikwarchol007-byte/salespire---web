import api from "../api";
import type { Campaign } from "../types";

export async function getDLQ(params?: { offset?: number; limit?: number }) {
  const { data } = await api.get("/admin/dlq", { params });
  return data;
}

export async function overrideCampaign(
  campaignId: string,
  targetState: string,
  reason: string
): Promise<Campaign> {
  const { data } = await api.post(`/admin/campaigns/${campaignId}/override`, {
    target_state: targetState,
    reason,
  });
  return data;
}

export async function exportCampaigns() {
  const { data } = await api.get("/admin/export/campaigns");
  return data;
}
