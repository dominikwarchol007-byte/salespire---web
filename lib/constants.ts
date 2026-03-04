import type { CampaignState, ActionState } from "./types";

export const CAMPAIGN_STATE_CONFIG: Record<
  CampaignState,
  { label: string; color: string; bgColor: string; dotColor: string }
> = {
  CREATED: {
    label: "Created",
    color: "text-zinc-400",
    bgColor: "bg-zinc-400/10",
    dotColor: "bg-zinc-400",
  },
  ACTIVE: {
    label: "Active",
    color: "text-blue-400",
    bgColor: "bg-blue-400/10",
    dotColor: "bg-blue-400",
  },
  PLANNING: {
    label: "Planning",
    color: "text-violet-400",
    bgColor: "bg-violet-400/10",
    dotColor: "bg-violet-400",
  },
  ACTION_PENDING: {
    label: "Action Pending",
    color: "text-amber-400",
    bgColor: "bg-amber-400/10",
    dotColor: "bg-amber-400",
  },
  WAITING_FOR_REPLY: {
    label: "Awaiting Reply",
    color: "text-cyan-400",
    bgColor: "bg-cyan-400/10",
    dotColor: "bg-cyan-400",
  },
  REFLECTING: {
    label: "Reflecting",
    color: "text-indigo-400",
    bgColor: "bg-indigo-400/10",
    dotColor: "bg-indigo-400",
  },
  CLOSED_WON: {
    label: "Won",
    color: "text-emerald-400",
    bgColor: "bg-emerald-400/10",
    dotColor: "bg-emerald-400",
  },
  CLOSED_LOST: {
    label: "Lost",
    color: "text-rose-400",
    bgColor: "bg-rose-400/10",
    dotColor: "bg-rose-400",
  },
  PAUSED: {
    label: "Paused",
    color: "text-yellow-400",
    bgColor: "bg-yellow-400/10",
    dotColor: "bg-yellow-400",
  },
  FAILED: {
    label: "Failed",
    color: "text-red-400",
    bgColor: "bg-red-400/10",
    dotColor: "bg-red-400",
  },
};

export const ACTION_STATE_CONFIG: Record<
  ActionState,
  { label: string; color: string }
> = {
  CREATED: { label: "Created", color: "text-zinc-400" },
  VALIDATED: { label: "Validated", color: "text-blue-400" },
  SCHEDULED: { label: "Scheduled", color: "text-amber-400" },
  EXECUTING: { label: "Executing", color: "text-violet-400" },
  EXECUTED: { label: "Executed", color: "text-emerald-400" },
  AWAITING_REPLY: { label: "Awaiting Reply", color: "text-cyan-400" },
  COMPLETED: { label: "Completed", color: "text-emerald-400" },
  FAILED_RETRYABLE: { label: "Retrying", color: "text-amber-400" },
  FAILED_FINAL: { label: "Failed", color: "text-red-400" },
  BLOCKED_BY_GUARDRAIL: { label: "Blocked", color: "text-rose-400" },
};

export const AGENT_STATUS_MAP: Partial<
  Record<CampaignState, { label: string; mode: "thinking" | "acting" | "idle" | "failed" | "done" }>
> = {
  PLANNING: { label: "Thinking", mode: "thinking" },
  REFLECTING: { label: "Reflecting", mode: "thinking" },
  ACTION_PENDING: { label: "Ready to act", mode: "acting" },
  WAITING_FOR_REPLY: { label: "Waiting", mode: "idle" },
  ACTIVE: { label: "Active", mode: "idle" },
  CREATED: { label: "Initializing", mode: "idle" },
  CLOSED_WON: { label: "Won", mode: "done" },
  CLOSED_LOST: { label: "Closed", mode: "done" },
  PAUSED: { label: "Paused", mode: "idle" },
  FAILED: { label: "Error", mode: "failed" },
};

export const TERMINAL_STATES: CampaignState[] = [
  "CLOSED_WON",
  "CLOSED_LOST",
  "PAUSED",
  "FAILED",
];

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export const USE_MOCKS = process.env.NEXT_PUBLIC_USE_MOCKS === "true";
