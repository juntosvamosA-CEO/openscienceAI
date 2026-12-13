/**
 * AI-Augmented Warehouse Operations — synthetic domain types.
 * Independent field-based engineering concept (August 2026 immersion).
 * Not an official corporate project or live WMS/WES/WCS integration.
 */

export type WarehouseRole =
  | 'operator'
  | 'team_leader'
  | 'problem_solver'
  | 'control_room'
  | 'ops_manager'
  | 'platform_admin'
  | 'viewer';

export type AutonomyLevel = 'L0' | 'L1' | 'L2' | 'L3' | 'L4' | 'L5';

export type StorageRestriction =
  | 'none'
  | 'fragile'
  | 'hazmat_proxy'
  | 'oversized'
  | 'high_velocity';

export type LocationStatus = 'available' | 'blocked' | 'maintenance' | 'reserved';

export type TaskKind = 'stow' | 'pick';

export type TaskStatus = 'queued' | 'active' | 'completed' | 'failed' | 'cancelled';

export type ExceptionSeverity = 'low' | 'medium' | 'high' | 'critical';

export type ExceptionState =
  | 'open'
  | 'assigned'
  | 'investigating'
  | 'resolved'
  | 'closed'
  | 'escalated';

export interface DimensionsMm {
  lengthMm: number;
  widthMm: number;
  heightMm: number;
}

export interface Floor {
  id: string;
  code: string;
  name: string;
  elevationIndex: number;
}

export interface Zone {
  id: string;
  floorId: string;
  code: string;
  name: string;
  kind: 'stow' | 'pick' | 'inbound' | 'outbound' | 'mixed';
}

export interface Aisle {
  id: string;
  zoneId: string;
  code: string;
  index: number;
}

export interface StorageLocation {
  id: string;
  aisleId: string;
  code: string;
  bay: number;
  level: number;
  capacityVolumeCm3: number;
  /** Occupied volume (cm³). Volume alone does not prove physical fit. */
  occupiedVolumeCm3: number;
  occupiedUnits: number;
  maxUnits: number;
  maxLengthMm: number;
  maxWidthMm: number;
  maxHeightMm: number;
  allowedRestrictions: StorageRestriction[];
  status: LocationStatus;
  congestionScore: number; // 0–100 synthetic
  graphNodeId: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  dimensions: DimensionsMm;
  unitVolumeCm3: number;
  weightGrams: number;
  restriction: StorageRestriction;
  expectedPickFrequency: number; // picks per synthetic shift
}

export interface OccupancyRecord {
  locationId: string;
  productId: string;
  units: number;
}

export interface GraphNode {
  id: string;
  x: number;
  y: number;
  floorId: string;
  kind: 'location' | 'depot' | 'junction';
}

export interface GraphEdge {
  from: string;
  to: string;
  /** Travel cost in meters (undirected in practice; store once). */
  distanceM: number;
}

export interface InboundContainer {
  id: string;
  code: string;
  productIds: string[];
  unitsByProduct: Record<string, number>;
  status: 'docked' | 'in_progress' | 'completed';
}

export interface WarehouseTask {
  id: string;
  kind: TaskKind;
  status: TaskStatus;
  productId: string;
  units: number;
  containerId?: string;
  assignedLocationId?: string;
  operatorId: string; // anonymous synthetic id
  createdAt: string;
  startedAt?: string;
  completedAt?: string;
  travelDistanceM: number;
  failedAttempts: number;
  searchDurationSec: number;
  qualityViolation: boolean;
}

export interface FailedStorageAttempt {
  id: string;
  taskId: string;
  locationId: string;
  reason:
    | 'no_capacity'
    | 'dimension_mismatch'
    | 'restriction'
    | 'unavailable'
    | 'safety';
  at: string;
}

export interface CongestionEvent {
  id: string;
  zoneId: string;
  severity: number;
  startedAt: string;
  endedAt?: string;
  description: string;
}

export interface EquipmentDelayEvent {
  id: string;
  equipmentId: string;
  delaySec: number;
  startedAt: string;
  description: string;
}

export interface OperationalException {
  id: string;
  code: string;
  title: string;
  severity: ExceptionSeverity;
  state: ExceptionState;
  ownerRole: WarehouseRole;
  assigneeId?: string;
  relatedTaskId?: string;
  relatedLocationId?: string;
  createdAt: string;
  updatedAt: string;
  resolutionNotes?: string;
  audit: Array<{ at: string; actorRole: WarehouseRole; action: string; detail: string }>;
}

export interface ApprovalRecord {
  id: string;
  actionType: string;
  payloadSummary: string;
  requestedBy: WarehouseRole;
  autonomyRequired: AutonomyLevel;
  status: 'pending' | 'approved' | 'rejected';
  decidedBy?: WarehouseRole;
  decidedAt?: string;
  reason?: string;
}

export interface KnowledgeDoc {
  id: string;
  title: string;
  tags: string[];
  body: string;
  sourceAttribution: string;
  approved: boolean;
}

export interface ExperimentArmResult {
  arm: 'A_manual' | 'B_visibility' | 'C_ranked' | 'D_combined';
  seed: number;
  sampleSize: number;
  searchDurationSecMean: number;
  searchDurationSecMedian: number;
  failedAttemptsMean: number;
  travelDistanceMMean: number;
  completedTasks: number;
  qualityViolations: number;
  simulatedThroughputPerHour: number;
  variabilityStdDevSearch: number;
}

export interface SlottingWeights {
  travel: number;
  failedSearch: number;
  congestion: number;
  futurePick: number;
  balancing: number;
}

export interface SlottingRecommendation {
  locationId: string;
  feasible: true;
  score: number;
  rank: number;
  explanation: string;
  components: {
    travelCost: number;
    failedSearchRisk: number;
    congestionCost: number;
    futurePickCost: number;
    balancingCost: number;
  };
}

export interface InfeasibleLocation {
  locationId: string;
  feasible: false;
  reasons: string[];
}

export type SlottingCandidate = SlottingRecommendation | InfeasibleLocation;

export interface ProductivityContext {
  operatorId: string;
  observedRatePerHour: number;
  expectedRatePerHour: number;
  variance: number;
  drivers: Array<{ factor: string; contribution: number; note: string }>;
  disclaimer: string;
}

export interface CapacityForecastPoint {
  horizonHours: number;
  projectedOccupancyPct: number;
  projectedBacklogTasks: number;
  assumptions: string[];
}

export interface BiSensitivityScenario {
  id: string;
  label: string;
  searchTimeReductionPct: number;
  failedAttemptReductionPct: number;
  laborHourValueMinor: number; // cents
  qualityCostAvoidedMinor: number;
  implementationCostMinor: number;
  estimatedNetBenefitMinor: number | null;
  notes: string;
}

export interface WarehouseMeta {
  schemaVersion: string;
  seed: number;
  generatedAt: string;
  simulationLabel: string;
  autonomyCap: AutonomyLevel;
}

export interface WarehouseState {
  meta: WarehouseMeta;
  currentRole: WarehouseRole;
  floors: Floor[];
  zones: Zone[];
  aisles: Aisle[];
  locations: StorageLocation[];
  products: Product[];
  occupancy: OccupancyRecord[];
  nodes: GraphNode[];
  edges: GraphEdge[];
  containers: InboundContainer[];
  tasks: WarehouseTask[];
  failedAttempts: FailedStorageAttempt[];
  congestionEvents: CongestionEvent[];
  equipmentDelays: EquipmentDelayEvent[];
  exceptions: OperationalException[];
  approvals: ApprovalRecord[];
  knowledgeDocs: KnowledgeDoc[];
  slottingWeights: SlottingWeights;
  experimentResults: ExperimentArmResult[];
  auditLog: Array<{ at: string; actorRole: WarehouseRole; action: string; detail: string }>;
}
