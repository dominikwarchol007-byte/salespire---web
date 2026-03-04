"use client";

import { useQuery } from "@tanstack/react-query";
import { USE_MOCKS } from "@/lib/constants";
import { getMemories } from "@/lib/api/memory";
import { mockMemories } from "@/lib/mock-data";
import type { MemoryLayer } from "@/lib/types";

export function useMemories(accountId: string, layer?: MemoryLayer) {
  return useQuery({
    queryKey: ["memories", accountId, layer],
    queryFn: async () => {
      if (USE_MOCKS) {
        let filtered = mockMemories.filter((m) => m.account_id === accountId);
        if (layer) filtered = filtered.filter((m) => m.layer === layer);
        return { memories: filtered, total: filtered.length };
      }
      return getMemories({ account_id: accountId, layer });
    },
    staleTime: 60_000,
    enabled: !!accountId,
  });
}
