import api from "../api";

export async function getAuditEvents(params?: {
  campaign_id?: string;
  action_type?: string;
  offset?: number;
  limit?: number;
}) {
  const { data } = await api.get("/audit", { params });
  return data;
}
