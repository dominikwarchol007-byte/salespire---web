import api from "../api";
import type { Account, AccountListResponse } from "../types";

export async function getAccounts(params?: {
  offset?: number;
  limit?: number;
}): Promise<AccountListResponse> {
  const { data } = await api.get("/accounts", { params });
  return data;
}

export async function getAccount(id: string): Promise<Account> {
  const { data } = await api.get(`/accounts/${id}`);
  return data;
}
