import api from "../api";
import type { MemoryListResponse, MemoryLayer, PlanningContextResponse } from "../types";

export async function getMemories(params: {
  account_id: string;
  layer?: MemoryLayer;
  offset?: number;
  limit?: number;
}): Promise<MemoryListResponse> {
  const { data } = await api.get("/memory", { params });
  return data;
}

export async function getPlanningContext(params: {
  account_id: string;
  max_tokens?: number;
}): Promise<PlanningContextResponse> {
  const { data } = await api.get("/memory/planning-context", { params });
  return data;
}
