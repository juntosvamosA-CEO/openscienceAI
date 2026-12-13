/**
 * AI-Native Enterprise Operations — synthetic domain types.
 * Reconstructs a July 2026 independent strategic blueprint for ICT outsourcing /
 * managed-services AI operations. Not an approved corporate strategy or live deployment.
 * Provider owns the operational intelligence layer; clients retain systems of record.
 */

/** Historical authority model from the July 2026 blueprint. */
export type AuthorityLevel = 1 | 2 | 3 | 4;

export type EnterpriseRole =
  | 'agent'
  | 'supervisor'
  | 'qa_analyst'
  | 'ops_manager'
  | 'client_viewer'
  | 'integration_admin'
  | 'platform_admin'
  | 'viewer';

export type KnowledgeStatus = 'draft' | 'approved' | 'retired';
export type InteractionChannel = 'voice' | 'chat' | 'email';
export type InteractionStatus =
  | 'queued'
  | 'assigned'
  | 'active'
  | 'held'
  | 'transferred'
  | 'abandoned'
  | 'completed'
  | 'escalated';

export type TicketStatus =
  | 'new'
  | 'classified'
  | 'assigned'
  | 'in_progress'
  | 'resolved'
  | 'reopened'
  | 'escalated'
  | 'closed';

export type TicketPriority = 'low' | 'medium' | 'high' | 'critical';
export type ApprovalStatus = 'pending' | 'approved' | 'rejected' | 'consumed' | 'expired' | 'revoked';
export type IntegrationEventStatus =
  | 'pending'
  | 'delivered'
  | 'failed'
  | 'retrying'
  | 'dead_letter'
  | 'replayed';
export type SyncProjectionStatus = 'pending' | 'synced' | 'failed' | 'stale';

export interface Tenant {
  id: string;
  code: string;
  name: string;
  region: string;
  isolationLabel: string;
}

export interface Client {
  id: string;
  tenantId: string;
  code: string;
  displayName: string;
  industry: string;
}

export interface Contract {
  id: string;
  tenantId: string;
  clientId: string;
  code: string;
  serviceScopes: string[];
  startDate: string;
  endDate: string;
  currency: 'EUR';
  monthlyFeeCents: number;
  costAllocationKey: string;
}

export interface SlaPolicy {
  id: string;
  tenantId: string;
  contractId: string;
  name: string;
  firstResponseMinutes: number;
  resolveMinutes: number;
  abandonmentMaxPct: number;
  qaCoverageMinPct: number;
}

export interface Queue {
  id: string;
  tenantId: string;
  code: string;
  name: string;
  language: string;
  channel: InteractionChannel;
  skillTags: string[];
  staffingTarget: number;
}

export interface AgentUser {
  id: string;
  tenantIds: string[];
  displayCode: string;
  role: EnterpriseRole;
  skills: string[];
  active: boolean;
}

export interface Interaction {
  id: string;
  tenantId: string;
  queueId: string;
  channel: InteractionChannel;
  status: InteractionStatus;
  assignedAgentId?: string;
  startedAt: string;
  assignedAt?: string;
  endedAt?: string;
  handleTimeSec?: number;
  acwSec?: number;
  abandoned: boolean;
  transferred: boolean;
  escalated: boolean;
  firstContactResolved?: boolean;
  subject: string;
  language: string;
  relatedTicketId?: string;
}

export interface Ticket {
  id: string;
  tenantId: string;
  clientId: string;
  interactionId?: string;
  subject: string;
  category: string;
  priority: TicketPriority;
  status: TicketStatus;
  assigneeId?: string;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  reopenCount: number;
  contactCount: number;
  classificationConfidence?: number;
  syncStatus: SyncProjectionStatus;
  externalSystemRef?: string;
  audit: Array<{ at: string; actorRole: EnterpriseRole; action: string; detail: string }>;
}

export interface Incident {
  id: string;
  tenantId: string;
  code: string;
  title: string;
  severity: TicketPriority;
  status: 'open' | 'investigating' | 'mitigated' | 'closed';
  relatedTicketIds: string[];
  openedAt: string;
  closedAt?: string;
  summary: string;
}

export interface KnowledgeArticle {
  id: string;
  tenantId: string;
  title: string;
  language: string;
  productScope: string;
  ownerId: string;
  status: KnowledgeStatus;
  currentVersionId: string;
  reviewDueAt: string;
  tags: string[];
}

export interface KnowledgeVersion {
  id: string;
  articleId: string;
  tenantId: string;
  version: number;
  body: string;
  effectiveFrom: string;
  effectiveTo?: string;
  approvedAt?: string;
  sourceAttribution: string;
  status: KnowledgeStatus;
}

export interface KnowledgeFeedback {
  id: string;
  tenantId: string;
  articleId: string;
  versionId: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
  at: string;
  agentId: string;
}

export interface QaRubric {
  id: string;
  tenantId: string;
  name: string;
  criteria: Array<{ code: string; weight: number; description: string }>;
}

export interface QaAssessment {
  id: string;
  tenantId: string;
  interactionId: string;
  rubricId: string;
  scores: Record<string, number>;
  overallScore: number;
  policyFlags: string[];
  coachingSuggestion?: string;
  reviewerId: string;
  at: string;
  limitations: string;
}

export interface AgentDefinition {
  id: string;
  code: string;
  name: string;
  purpose: string;
  ownerRole: EnterpriseRole;
  allowedTenantIds: string[] | '*';
  permittedDataSources: string[];
  permittedTools: string[];
  autonomyLevel: AuthorityLevel;
  outputSchema: string;
  evaluationCriteria: string[];
  failureBehavior: string;
  escalationPolicy: string;
  rollbackPolicy: string;
  modelOrRuleVersion: string;
  /** Deterministic rule-based simulation — not a live LLM. */
  implementationKind: 'deterministic_rules' | 'lexical_retrieval';
}

export interface ToolDefinition {
  id: string;
  name: string;
  description: string;
  sensitiveWrite: boolean;
  requiredAuthority: AuthorityLevel;
  allowedRoles: EnterpriseRole[];
  rateLimitPerMinute: number;
  inputSchema: Record<string, 'string' | 'number' | 'boolean'>;
}

export interface BoundToolOperation {
  tenantId: string;
  toolName: string;
  targetId: string;
  payloadHash: string;
  requestingIdentity: string;
  requestingRole: EnterpriseRole;
  stateVersion: number;
  actionType: string;
}

export interface ApprovalRecord {
  id: string;
  tenantId: string;
  actionType: string;
  payloadSummary: string;
  requestedBy: EnterpriseRole;
  requestingIdentity: string;
  authorityRequired: AuthorityLevel;
  status: ApprovalStatus;
  operation?: BoundToolOperation;
  decidedBy?: EnterpriseRole;
  decidedAt?: string;
  expiresAt?: string;
  consumedAt?: string;
  reason?: string;
}

export interface ActionReceipt {
  id: string;
  tenantId: string;
  toolName: string;
  idempotencyKey: string;
  approvalId?: string;
  requestingIdentity: string;
  /** success = local tool completed; delivery_failed = attempt ran but external SoR sync did not succeed */
  status: 'success' | 'blocked' | 'failed' | 'duplicate' | 'delivery_failed' | 'accepted';
  at: string;
  detail: string;
  payloadHash: string;
}

export interface IntegrationAdapter {
  id: string;
  tenantId: string;
  systemKind: 'crm' | 'itsm' | 'erp' | 'other';
  name: string;
  healthy: boolean;
  lastSyncAt?: string;
}

export interface IntegrationEvent {
  id: string;
  tenantId: string;
  adapterId: string;
  direction: 'inbound' | 'outbound';
  kind: string;
  payloadSummary: string;
  status: IntegrationEventStatus;
  attempts: number;
  createdAt: string;
  lastAttemptAt?: string;
  deadLetterReason?: string;
  relatedTicketId?: string;
}

/** Separate authoritative external-system projection — not silent success on failure. */
export interface ExternalSystemProjection {
  id: string;
  tenantId: string;
  systemKind: 'crm' | 'itsm';
  localTicketId: string;
  externalId?: string;
  status: SyncProjectionStatus;
  lastError?: string;
  updatedAt: string;
}

export interface AuditEvent {
  id: string;
  tenantId?: string;
  at: string;
  actorRole: EnterpriseRole;
  actorIdentity: string;
  action: string;
  detail: string;
}

export interface CostRecord {
  id: string;
  tenantId: string;
  contractId: string;
  period: string;
  category: 'labor' | 'platform' | 'integration' | 'ai_inference' | 'qa';
  amountCents: number;
  contactsInPeriod: number;
  notes: string;
}

export interface MetricDefinition {
  code: string;
  name: string;
  formula: string;
  denominator: string;
  eligibility: string;
  observationWindow: string;
  exclusions: string;
  limitations: string;
  unit: string;
}

export interface EvaluationScenarioResult {
  id: string;
  scenario: string;
  category: string;
  passed: boolean;
  detail: string;
  sampleSize: number;
  at: string;
}

export interface RcaReport {
  id: string;
  tenantId: string;
  incidentId: string;
  timeline: Array<{ at: string; event: string; evidenceRef: string }>;
  correlatedSymptoms: string[];
  candidateExplanations: string[];
  humanValidated: boolean;
  causationDisclaimer: string;
  createdAt: string;
}

export interface EnterpriseMeta {
  schemaVersion: string;
  seed: number;
  stateVersion: number;
  simulationLabel: string;
  authorityCap: AuthorityLevel;
  clockIso: string;
}

export interface EnterpriseState {
  meta: EnterpriseMeta;
  currentRole: EnterpriseRole;
  currentTenantId: string;
  currentIdentity: string;
  tenants: Tenant[];
  clients: Client[];
  contracts: Contract[];
  slaPolicies: SlaPolicy[];
  queues: Queue[];
  agents: AgentUser[];
  interactions: Interaction[];
  tickets: Ticket[];
  incidents: Incident[];
  knowledgeArticles: KnowledgeArticle[];
  knowledgeVersions: KnowledgeVersion[];
  knowledgeFeedback: KnowledgeFeedback[];
  qaRubrics: QaRubric[];
  qaAssessments: QaAssessment[];
  agentDefinitions: AgentDefinition[];
  tools: ToolDefinition[];
  approvals: ApprovalRecord[];
  actionReceipts: ActionReceipt[];
  integrationAdapters: IntegrationAdapter[];
  integrationEvents: IntegrationEvent[];
  externalProjections: ExternalSystemProjection[];
  auditEvents: AuditEvent[];
  costRecords: CostRecord[];
  metricDefinitions: MetricDefinition[];
  evaluationResults: EvaluationScenarioResult[];
  rcaReports: RcaReport[];
  /** Per-tool invocation counters for rate limiting (minute bucket). */
  toolRateBuckets: Record<string, { minuteKey: string; count: number }>;
}

export const AUTHORITY_LABELS: Record<AuthorityLevel, string> = {
  1: 'Assist',
  2: 'Recommend',
  3: 'Prepare',
  4: 'Execute with approval',
};
