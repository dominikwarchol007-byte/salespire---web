import api from "../api";
import type { Action, ActionListResponse, ActionState } from "../types";

export async function getActions(params?: {
  campaign_id?: string;
  state?: ActionState;
  offset?: number;
  limit?: number;
}): Promise<ActionListResponse> {
  const { data } = await api.get("/actions", { params });
  return data;
}

export async function getAction(id: string): Promise<Action> {
  const { data } = await api.get(`/actions/${id}`);
  return data;
}

export async function executeAction(id: string): Promise<void> {
  await api.post(`/actions/${id}/execute`);
}
