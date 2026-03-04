export type CampaignState =
  | "CREATED"
  | "ACTIVE"
  | "PLANNING"
  | "ACTION_PENDING"
  | "WAITING_FOR_REPLY"
  | "REFLECTING"
  | "CLOSED_WON"
  | "CLOSED_LOST"
  | "PAUSED"
  | "FAILED";

export type ActionState =
  | "CREATED"
  | "VALIDATED"
  | "SCHEDULED"
  | "EXECUTING"
  | "EXECUTED"
  | "AWAITING_REPLY"
  | "COMPLETED"
  | "FAILED_RETRYABLE"
  | "FAILED_FINAL"
  | "BLOCKED_BY_GUARDRAIL";

export type MemoryLayer = "short_term" | "working" | "long_term" | "archive";
export type UserRole = "admin" | "manager" | "viewer";

export interface Campaign {
  id: string;
  tenant_id: string;
  account_id: string;
  state: CampaignState;
  campaign_model_version: string;
  planning_prompt_version: string;
  messaging_prompt_version: string;
  monthly_token_budget: number;
  tokens_used: number;
  health_score: number | null;
  trace_id: string | null;
  last_reply_at: string | null;
  state_changed_at: string;
  created_at: string;
  updated_at: string;
}

export interface CampaignListResponse {
  campaigns: Campaign[];
  total: number;
}

export interface Action {
  id: string;
  tenant_id: string;
  campaign_id: string;
  state: ActionState;
  action_type: string;
  payload_json: Record<string, unknown> | null;
  idempotency_key: string;
  scheduled_at: string | null;
  executed_at: string | null;
  retry_count: number;
  created_at: string;
  updated_at: string;
}

export interface ActionListResponse {
  actions: Action[];
  total: number;
}

export interface Account {
  id: string;
  tenant_id: string;
  company: string;
  contact_name: string;
  platform: string;
  profile_url: string | null;
  metadata_json: Record<string, unknown> | null;
  created_at: string;
  updated_at: string;
}

export interface AccountListResponse {
  accounts: Account[];
  total: number;
}

export interface Memory {
  id: string;
  tenant_id: string;
  account_id: string;
  layer: MemoryLayer;
  content_text: string;
  token_count: number;
  expires_at: string | null;
  created_at: string;
}

export interface MemoryListResponse {
  memories: Memory[];
  total: number;
}

export interface PlanningContextResponse {
  context: string;
  token_count: number;
}

export interface StrategyDecision {
  id: string;
  tenant_id: string;
  campaign_id: string;
  strategy_template_version: string;
  decision_json: {
    observation_summary: string;
    strategy: string;
    actions: Array<{
      action_type: string;
      priority: number;
      payload: Record<string, unknown>;
      reasoning: string;
    }>;
    confidence: number;
    next_check_hours: number;
  };
  created_at: string;
}

export interface StrategyListResponse {
  strategies: StrategyDecision[];
  total: number;
}

export interface AuditEvent {
  id: string;
  tenant_id: string;
  user_id: string | null;
  action_type: string;
  campaign_id: string | null;
  diff_before_after_json: Record<string, unknown> | null;
  timestamp: string;
}

export interface FailureEvent {
  id: string;
  tenant_id: string;
  campaign_id: string | null;
  task_name: string;
  error: string;
  payload_json: Record<string, unknown> | null;
  created_at: string;
}

export interface SystemHealth {
  status: string;
  database: string;
  timestamp: string;
  version: string;
}

export interface CampaignHealthSummary {
  active_campaigns: number;
  average_health_score: number | null;
  state_distribution: Record<CampaignState, number>;
}

export interface CampaignWithAccount extends Campaign {
  account?: Account;
  latest_strategy?: StrategyDecision;
  next_action?: Action;
}
