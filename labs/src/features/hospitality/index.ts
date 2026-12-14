/**
 * Hospitality Operations Intelligence — public feature surface.
 * Prefer importing from this barrel rather than deep relative paths.
 */

export { HospitalityWorkbench } from './components/HospitalityWorkbench';
export { MetricCard } from './components/MetricCard';

export { generateSyntheticHospitalityData } from './fixtures/syntheticData';
export type { ScenarioType, SyntheticDataset } from './fixtures/syntheticData';

export { runDailyClosingReconciliation } from './engines/reconciliationEngine';
export { generateBreakfastPlan } from './engines/breakfastEngine';
export { evaluateLateArrivals } from './engines/lateArrivalEngine';
export {
  initializeWorkflow,
  executeSimulatedHumanApproval,
} from './engines/workflowEngine';
export type { WorkflowState } from './engines/workflowEngine';
export {
  computeManagementMetrics,
  HOSPITALITY_METRIC_DEFINITIONS,
} from './engines/kpiEngine';
export type { CalculatedManagementMetrics } from './engines/kpiEngine';

export type * from './types';

export { FoodOpsWorkbench } from './foodops';
