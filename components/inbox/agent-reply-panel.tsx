"use client";

import { useState } from "react";
import { Check, Edit3, UserX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ConfidenceBar } from "./confidence-bar";
import type { CampaignWithAccount } from "@/lib/types";

export function AgentReplyPanel({
  campaign,
}: {
  campaign: CampaignWithAccount | null;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedMessage, setEditedMessage] = useState("");

  if (!campaign) {
    return (
      <div className="flex h-full items-center justify-center text-[13px] text-muted-foreground">
        Select a conversation to review
      </div>
    );
  }

  const message = campaign.next_action?.payload_json?.message
    ? String(campaign.next_action.payload_json.message)
    : "No draft message available";

  const confidence =
    campaign.latest_strategy?.decision_json.confidence ?? 0;

  return (
    <div className="flex h-full flex-col p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-[15px] font-semibold">
            {campaign.account?.company}
          </h3>
          <p className="text-[12px] text-muted-foreground">
            Draft reply for {campaign.account?.contact_name}
          </p>
        </div>
        <span className="rounded-md bg-violet-400/10 px-2 py-0.5 text-[11px] font-medium text-violet-400">
          AI Generated
        </span>
      </div>

      <ConfidenceBar value={confidence} />

      <Card className="mt-4 flex-1 border-border/50 p-4">
        {isEditing ? (
          <textarea
            className="h-full w-full resize-none bg-transparent text-[13px] leading-relaxed focus:outline-none"
            value={editedMessage || message}
            onChange={(e) => setEditedMessage(e.target.value)}
          />
        ) : (
          <p className="text-[13px] leading-relaxed whitespace-pre-wrap">
            {message}
          </p>
        )}
      </Card>

      <div className="mt-4 flex items-center gap-2">
        <Button size="sm" className="gap-1.5 text-[12px] flex-1" variant="default">
          <Check className="h-3.5 w-3.5" />
          Approve & Send
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="gap-1.5 text-[12px]"
          onClick={() => setIsEditing(!isEditing)}
        >
          <Edit3 className="h-3.5 w-3.5" />
          {isEditing ? "Preview" : "Edit"}
        </Button>
        <Button size="sm" variant="outline" className="gap-1.5 text-[12px]">
          <UserX className="h-3.5 w-3.5" />
          Take Over
        </Button>
      </div>
    </div>
  );
}
