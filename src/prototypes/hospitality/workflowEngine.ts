import { sha256Sync } from '../../lib/sha256';
import type { SyntheticDataset } from './syntheticData';
import type { DailyClosingReconciliationResult, WorkflowAuditEntry, WorkflowStage } from '../../types/hospitality';

export interface WorkflowState {
  currentStage: WorkflowStage;
  stageProgressPercent: number;
  auditTrail: WorkflowAuditEntry[];
  isCompleted: boolean;
  isHumanApproved: boolean;
  canApprove: boolean;
  approvalDisclaimer: string;
}

export function initializeWorkflow(dataset: SyntheticDataset, reconciliation: DailyClosingReconciliationResult): WorkflowState {
  const stagesData: Array<{
    id: string;
    stage: WorkflowStage;
    timestamp: string;
    actor: WorkflowAuditEntry['actor'];
    status: WorkflowAuditEntry['status'];
    message: string;
  }> = [
    {
      id: 'AUD-001',
      stage: 'Data Ingestion',
      timestamp: '2026-10-24T23:01:14Z',
      actor: 'Integration Pipeline',
      status: 'Completed',
      message: `Ingested ${(dataset.reservations || []).length} PMS reservation records and ${(dataset.posTransactions || []).length} POS vouchers.`,
    },
    {
      id: 'AUD-002',
      stage: 'Schema Validation',
      timestamp: '2026-10-24T23:01:22Z',
      actor: 'Validation Engine',
      status: 'Completed',
      message: 'Validated ISO date formats, currency integer constraints, and pseudonym schemas. 100% compliant.',
    },
    {
      id: 'AUD-003',
      stage: 'Financial Reconciliation',
      timestamp: '2026-10-24T23:01:35Z',
      actor: 'Reconciliation Worker',
      status: reconciliation.isBalanced ? 'Completed' : 'Alert',
      message: reconciliation.isBalanced
        ? 'Reconciliation engine balanced PMS, POS, and Terminal clearing accounts with €0.00 difference.'
        : `Reconciliation flagged discrepancy: Net difference of €${(Math.abs(reconciliation.netDifferenceCents) / 100).toFixed(2)}. ${reconciliation.auditNotes}`,
    },
    {
      id: 'AUD-004',
      stage: 'Exception Escalation',
      timestamp: '2026-10-24T23:01:48Z',
      actor: 'Validation Engine',
      status: reconciliation.isBalanced ? 'Completed' : 'Alert',
      message: reconciliation.isBalanced
        ? 'Zero exceptions escalated. Proceeded to report generation.'
        : `Root cause attributed: ${reconciliation.discrepancySource}. Escalation record generated for Duty Manager.`,
    },
    {
      id: 'AUD-005',
      stage: 'Operational Report Gen',
      timestamp: '2026-10-24T23:02:00Z',
      actor: 'Integration Pipeline',
      status: 'Completed',
      message: 'Compiled Daily Closing Dossier, Breakfast Production Manifest, and Late Arrival Log for human sign-off.',
    },
    {
      id: 'AUD-006',
      stage: 'Management Human Review',
      timestamp: '2026-10-24T23:02:15Z',
      actor: 'Duty Manager (Human)',
      status: 'Pending Human Sign-off',
      message: 'Awaiting verified human duty manager sign-off. AI assistance layer provided contextual summary only.',
    },
  ];

  // Cryptographically chain hashes using SHA-256
  let prevHash = '0000000000000000000000000000000000000000000000000000000000000000'; // Genesis hash
  const auditTrail: WorkflowAuditEntry[] = [];

  for (const item of stagesData) {
    const rawContent = `${prevHash}:${item.id}:${item.stage}:${item.actor}:${item.status}:${item.message}:${item.timestamp}`;
    const hash = sha256Sync(rawContent);
    auditTrail.push({
      ...item,
      hash,
    });
    prevHash = hash;
  }

  return {
    currentStage: 'Management Human Review',
    stageProgressPercent: 85,
    auditTrail,
    isCompleted: false,
    isHumanApproved: false,
    canApprove: true,
    approvalDisclaimer: 'Simulated approval environment. No external APIs, SMS, emails, or banking transactions are dispatched.',
  };
}

export function executeSimulatedHumanApproval(
  currentState: WorkflowState,
  managerName: string = 'Duty Manager (Simulated)'
): WorkflowState {
  if (!currentState.canApprove || currentState.isHumanApproved) {
    throw new Error('Cannot execute approval: Workflow is already signed off or not in an approvable stage.');
  }

  // Sanitize manager name input
  const sanitizedManager = managerName.replace(/[<>]/g, '').trim() || 'Duty Manager (Simulated)';
  const lastEntry = currentState.auditTrail[currentState.auditTrail.length - 1];
  const prevHash = lastEntry ? lastEntry.hash : '0000000000000000000000000000000000000000000000000000000000000000';

  const timestamp = new Date().toISOString();
  const id = `AUD-00${currentState.auditTrail.length + 1}`;
  const stage: WorkflowStage = 'Simulated Close & Sign-Off';
  const actor = 'Duty Manager (Human)';
  const status = 'Completed';
  const message = `Manager Sign-Off granted by ${sanitizedManager}. Daily operational book locked and archived in immutable simulation log.`;

  const rawContent = `${prevHash}:${id}:${stage}:${actor}:${status}:${message}:${timestamp}`;
  const hash = sha256Sync(rawContent);

  const finalEntry: WorkflowAuditEntry = {
    id,
    stage,
    timestamp,
    actor,
    status,
    message,
    hash,
  };

  return {
    ...currentState,
    currentStage: 'Simulated Close & Sign-Off',
    stageProgressPercent: 100,
    auditTrail: [...currentState.auditTrail, finalEntry],
    isCompleted: true,
    isHumanApproved: true,
    canApprove: false,
    approvalDisclaimer: 'Audit completed. Simulation state is locked.',
  };
}
