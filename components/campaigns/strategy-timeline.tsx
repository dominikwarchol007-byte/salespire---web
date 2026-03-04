"use client";

import { motion } from "framer-motion";
import {
  MessageSquare,
  Mail,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { ActionStateBadge } from "@/components/shared/state-badge";
import type { Action } from "@/lib/types";
import { cn } from "@/lib/utils";

const ACTION_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  linkedin_message: MessageSquare,
  email: Mail,
  reddit_post: MessageSquare,
};

export function StrategyTimeline({ actions }: { actions: Action[] }) {
  const sorted = [...actions].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  if (sorted.length === 0) {
    return (
      <Card className="border-border/50 p-5">
        <p className="text-[13px] text-muted-foreground">
          No actions recorded yet
        </p>
      </Card>
    );
  }

  return (
    <Card className="border-border/50 p-5">
      <h3 className="mb-4 text-[13px] font-semibold">Strategy Timeline</h3>
      <div className="relative space-y-0">
        <div className="absolute left-[15px] top-0 h-full w-px bg-border/50" />
        {sorted.map((action, i) => {
          const Icon =
            ACTION_ICONS[action.action_type] ?? MessageSquare;
          const isCompleted = action.state === "COMPLETED" || action.state === "EXECUTED";
          const isScheduled = action.state === "SCHEDULED";

          return (
            <motion.div
              key={action.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="relative flex gap-4 pb-6 last:pb-0"
            >
              <div
                className={cn(
                  "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border",
                  isCompleted
                    ? "border-emerald-500/30 bg-emerald-500/10"
                    : isScheduled
                      ? "border-amber-500/30 bg-amber-500/10"
                      : "border-border bg-card"
                )}
              >
                <Icon
                  className={cn(
                    "h-3.5 w-3.5",
                    isCompleted
                      ? "text-emerald-400"
                      : isScheduled
                        ? "text-amber-400"
                        : "text-muted-foreground"
                  )}
                />
              </div>

              <div className="min-w-0 flex-1 pt-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-[12px] font-medium">
                    {action.action_type.replace("_", " ")}
                  </span>
                  <ActionStateBadge state={action.state} />
                </div>
                {action.payload_json?.message != null && (
                  <p className="mt-1.5 text-[12px] leading-relaxed text-muted-foreground line-clamp-2">
                    {String(action.payload_json.message as string)}
                  </p>
                )}
                <div className="mt-1.5 flex items-center gap-3 text-[10px] text-muted-foreground">
                  <span>
                    {action.executed_at
                      ? `Executed ${new Date(action.executed_at).toLocaleDateString()}`
                      : action.scheduled_at
                        ? `Scheduled ${new Date(action.scheduled_at).toLocaleDateString()}`
                        : new Date(action.created_at).toLocaleDateString()}
                  </span>
                  {action.retry_count > 0 && (
                    <span>Retries: {action.retry_count}</span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Card>
  );
}
