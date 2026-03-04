"use client";

import { cn } from "@/lib/utils";
import { AgentStatusIndicator } from "@/components/shared/agent-status-indicator";
import type { CampaignWithAccount } from "@/lib/types";

export function ConversationList({
  campaigns,
  selectedId,
  onSelect,
}: {
  campaigns: CampaignWithAccount[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  if (campaigns.length === 0) {
    return (
      <div className="flex h-full items-center justify-center p-8 text-center text-[13px] text-muted-foreground">
        No conversations awaiting review
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {campaigns.map((c) => {
        const isSelected = c.id === selectedId;
        const lastMessage = c.next_action?.payload_json?.message as string | undefined;
        const timeSince = c.state_changed_at
          ? formatTimeSince(c.state_changed_at)
          : "";

        return (
          <button
            key={c.id}
            onClick={() => onSelect(c.id)}
            className={cn(
              "flex flex-col gap-1 border-b border-border/30 px-4 py-3.5 text-left transition-colors",
              isSelected
                ? "bg-accent"
                : "hover:bg-accent/50"
            )}
          >
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-medium truncate">
                {c.account?.company ?? "Unknown"}
              </span>
              <span className="text-[10px] text-muted-foreground shrink-0">
                {timeSince}
              </span>
            </div>
            <span className="text-[12px] text-muted-foreground truncate">
              {c.account?.contact_name}
            </span>
            {lastMessage && (
              <p className="text-[12px] text-muted-foreground line-clamp-1 mt-0.5">
                {String(lastMessage)}
              </p>
            )}
            <div className="mt-1">
              <AgentStatusIndicator state={c.state} />
            </div>
          </button>
        );
      })}
    </div>
  );
}

function formatTimeSince(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const hours = Math.floor(diff / 3600000);
  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}
