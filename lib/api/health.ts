import api from "../api";
import type { SystemHealth, CampaignHealthSummary } from "../types";

export async function getSystemHealth(): Promise<SystemHealth> {
  const { data } = await api.get("/health");
  return data;
}

export async function getCampaignHealth(): Promise<CampaignHealthSummary> {
  const { data } = await api.get("/health/campaigns");
  return data;
}
