"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ConversationList } from "@/components/inbox/conversation-list";
import { AgentReplyPanel } from "@/components/inbox/agent-reply-panel";
import { useCampaigns } from "@/hooks/use-campaigns";
export default function InboxPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { data: allCampaigns } = useCampaigns();

  const reviewable =
    allCampaigns?.filter(
      (c) =>
        c.state === "WAITING_FOR_REPLY" ||
        c.state === "ACTION_PENDING"
    ) ?? [];

  const selected =
    reviewable.find((c) => c.id === selectedId) ?? null;

  return (
    <div className="mx-auto max-w-7xl space-y-4">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">
          Supervision Inbox
        </h1>
        <p className="mt-0.5 text-[13px] text-muted-foreground">
          Review and approve agent-generated communications
        </p>
      </div>

      <div className="grid h-[calc(100vh-180px)] grid-cols-1 gap-4 lg:grid-cols-5">
        <Card className="border-border/50 lg:col-span-2 overflow-hidden">
          <div className="border-b border-border/50 px-4 py-3">
            <span className="text-[12px] font-medium text-muted-foreground">
              {reviewable.length} awaiting review
            </span>
          </div>
          <ScrollArea className="h-full">
            <ConversationList
              campaigns={reviewable}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
          </ScrollArea>
        </Card>

        <Card className="border-border/50 lg:col-span-3 overflow-hidden">
          <AgentReplyPanel campaign={selected} />
        </Card>
      </div>
    </div>
  );
}
