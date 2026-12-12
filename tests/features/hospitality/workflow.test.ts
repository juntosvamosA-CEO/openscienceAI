import { describe, it, expect } from 'vitest';
import { generateSyntheticHospitalityData } from '../../../src/features/hospitality/fixtures/syntheticData';
import { runDailyClosingReconciliation } from '../../../src/features/hospitality/engines/reconciliationEngine';
import { initializeWorkflow, executeSimulatedHumanApproval } from '../../../src/features/hospitality/engines/workflowEngine';

describe('Governed Workflow & Audit Trail Engine', () => {
  it('initializes 6 sequential audit trail stages ending in Human Review', () => {
    const dataset = generateSyntheticHospitalityData('balanced', 42);
    const rec = runDailyClosingReconciliation(dataset);
    const workflow = initializeWorkflow(dataset, rec);

    expect(workflow.auditTrail.length).toBe(6);
    expect(workflow.currentStage).toBe('Management Human Review');
    expect(workflow.isCompleted).toBe(false);
    expect(workflow.canApprove).toBe(true);
    expect(workflow.auditTrail[0].stage).toBe('Data Ingestion');
    expect(workflow.auditTrail[5].stage).toBe('Management Human Review');
  });

  it('generates valid 64-character SHA-256 chained hashes across all audit entries', () => {
    const dataset = generateSyntheticHospitalityData('balanced', 42);
    const rec = runDailyClosingReconciliation(dataset);
    const workflow = initializeWorkflow(dataset, rec);

    for (const entry of workflow.auditTrail) {
      expect(entry.hash).toMatch(/^[a-f0-9]{64}$/);
    }
  });

  it('completes the workflow state upon simulated human sign-off without side effects', () => {
    const dataset = generateSyntheticHospitalityData('balanced', 42);
    const rec = runDailyClosingReconciliation(dataset);
    const initialWorkflow = initializeWorkflow(dataset, rec);

    const approvedWorkflow = executeSimulatedHumanApproval(initialWorkflow, 'Duty Manager Jane Doe (Simulated)');

    expect(approvedWorkflow.isCompleted).toBe(true);
    expect(approvedWorkflow.isHumanApproved).toBe(true);
    expect(approvedWorkflow.canApprove).toBe(false);
    expect(approvedWorkflow.stageProgressPercent).toBe(100);
    expect(approvedWorkflow.currentStage).toBe('Simulated Close & Sign-Off');
    expect(approvedWorkflow.auditTrail.length).toBe(7);
    expect(approvedWorkflow.auditTrail[6].hash).toMatch(/^[a-f0-9]{64}$/);
  });

  it('prevents double approval and throws error if approval is executed twice', () => {
    const dataset = generateSyntheticHospitalityData('balanced', 42);
    const rec = runDailyClosingReconciliation(dataset);
    const initialWorkflow = initializeWorkflow(dataset, rec);

    const approvedWorkflow = executeSimulatedHumanApproval(initialWorkflow, 'Duty Manager Jane Doe (Simulated)');
    expect(() => {
      executeSimulatedHumanApproval(approvedWorkflow, 'Second Signer');
    }).toThrowError(/Cannot execute approval: Workflow is already signed off/);
  });

  it('sanitizes potential HTML or injection payloads in manager signature', () => {
    const dataset = generateSyntheticHospitalityData('balanced', 42);
    const rec = runDailyClosingReconciliation(dataset);
    const initialWorkflow = initializeWorkflow(dataset, rec);

    const approvedWorkflow = executeSimulatedHumanApproval(
      initialWorkflow,
      '<script>alert("xss")</script>Duty Manager Smith'
    );
    const lastEntry = approvedWorkflow.auditTrail[approvedWorkflow.auditTrail.length - 1];
    expect(lastEntry.message).not.toContain('<script>');
    expect(lastEntry.message).not.toContain('</script>');
    expect(lastEntry.message).toContain('Duty Manager Smith');
  });
});
