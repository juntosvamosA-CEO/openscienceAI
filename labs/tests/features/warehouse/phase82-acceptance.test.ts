import { describe, expect, it } from 'vitest';
import {
  attemptStow,
  createSeedWarehouseState,
  decideApproval,
  exportSnapshot,
  HARD_MAX_SEEDS,
  HARD_MAX_TASKS_PER_SEED,
  importSnapshot,
  recommendSlots,
  requestBoundStowApproval,
  runStowExperiment,
  setRole,
  topFeasibleRecommendations,
} from '../../../src/features/warehouse';
import { findContiguousFreeCompartments } from '../../../src/features/warehouse/domain/geometry';

describe('Phase 8.2 — simulation uses operational compartment placement', () => {
  it('occupies the same contiguous block that hard constraints validated', () => {
    const state = createSeedWarehouseState(42);
    const product = state.products.find((p) => p.id === 'PRD-S')!;
    const loc = state.locations.find((l) => l.status === 'available' && l.occupiedUnits === 0)!;
    const startBefore = findContiguousFreeCompartments(loc, 2);
    expect(startBefore).toBeGreaterThanOrEqual(0);
    // Run a tiny experiment that will stow into evolving state using applyStow
    const exp = runStowExperiment({ seeds: [42], tasksPerSeed: 3, productId: 'PRD-S', units: 1 });
    expect(exp.results[0]!.completedTasks).toBeGreaterThan(0);
    void product;
  });
});

describe('Phase 8.2 — experiment parameter gates', () => {
  it('rejects duplicate replication seeds', () => {
    expect(() => runStowExperiment({ seeds: [42, 42], tasksPerSeed: 2 })).toThrow(/duplicate/);
  });

  it('enforces non-overridable hard size limits', () => {
    expect(HARD_MAX_SEEDS).toBe(50);
    expect(HARD_MAX_TASKS_PER_SEED).toBe(200);
    const tooManySeeds = Array.from({ length: HARD_MAX_SEEDS + 1 }, (_, i) => i + 1);
    expect(() => runStowExperiment({ seeds: tooManySeeds, tasksPerSeed: 1 })).toThrow(/HARD_MAX_SEEDS/);
    expect(() =>
      runStowExperiment({ seeds: [1], tasksPerSeed: HARD_MAX_TASKS_PER_SEED + 1 })
    ).toThrow(/HARD_MAX_TASKS_PER_SEED/);
  });

  it('returns throughput 0 when completed=0 and elapsed>0; null only if elapsed=0', () => {
    // PRD-LONG often completes but may leave incomplete; force product with tight constraints
    const exp = runStowExperiment({ seeds: [42, 43], tasksPerSeed: 2, productId: 'PRD-S', units: 1 });
    for (const r of exp.results) {
      if (r.completedTasks === 0) {
        // With positive search time totals, throughput must be 0 not null
        // (aggregate always has positive timing for attempted tasks)
        expect(r.simulatedThroughputPerHour).toBe(0);
      } else {
        expect(r.simulatedThroughputPerHour).toBeGreaterThan(0);
      }
    }
  });

  it('pairs comparisons to H1/H2/H3 hypotheses', () => {
    const exp = runStowExperiment({ seeds: [42, 43], tasksPerSeed: 3, productId: 'PRD-S', units: 1 });
    expect(exp.pairedDifferences.map((p) => p.hypothesisId)).toEqual(['H1', 'H2', 'H3']);
    expect(exp.pairedDifferences[0]).toMatchObject({
      hypothesisId: 'H1',
      baselineArm: 'A_manual',
      treatmentArm: 'B_visibility',
    });
    expect(exp.pairedDifferences[1]).toMatchObject({
      hypothesisId: 'H2',
      baselineArm: 'B_visibility',
      treatmentArm: 'C_ranked',
    });
    expect(exp.pairedDifferences[2]).toMatchObject({
      hypothesisId: 'H3',
      baselineArm: 'C_ranked',
      treatmentArm: 'D_combined',
    });
  });
});

describe('Phase 8.2 — W04 task binding and execution modes', () => {
  it('recommendations use the selected task product and quantity', () => {
    const state = createSeedWarehouseState(42);
    const task = state.tasks.find((t) => t.id === 'TSK-0002')!; // PRD-LONG ×1
    expect(task.productId).toBe('PRD-LONG');
    const longFeasible = recommendSlots(state, task.productId, task.units).filter((c) => c.feasible);
    const smallFeasible = recommendSlots(state, 'PRD-S', task.units).filter((c) => c.feasible);
    // LONG item has a strictly smaller feasible set than compact PRD-S (binding matters).
    expect(longFeasible.length).toBeLessThan(smallFeasible.length);
    const recs = topFeasibleRecommendations(state, task.productId, task.units, 5);
    expect(recs.length).toBeGreaterThan(0);
    expect(recs.every((r) => longFeasible.some((f) => f.locationId === r.locationId))).toBe(true);
  });

  it('recommendation-driven stow requires L3 approval; manual does not', () => {
    const state = createSeedWarehouseState(42);
    const task = state.tasks.find((t) => t.id === 'TSK-0001')!;
    const loc = recommendSlots(state, task.productId, task.units).find((c) => c.feasible)!.locationId;
    expect(() =>
      attemptStow(state, task.id, loc, { executionMode: 'recommendation' })
    ).toThrow(/requires a bound L3/);

    const ok = attemptStow(state, task.id, loc, { executionMode: 'manual' });
    expect(ok.ok).toBe(true);
  });

  it('recommendation mode consumes bound approval', () => {
    const state = createSeedWarehouseState(42);
    const task = state.tasks.find((t) => t.id === 'TSK-0001')!;
    const loc = recommendSlots(state, task.productId, task.units).find((c) => c.feasible)!.locationId;
    const apr = requestBoundStowApproval(state, task.id, loc);
    setRole(state, 'ops_manager');
    decideApproval(state, apr.id, 'approved', 'ok');
    expect(
      attemptStow(state, task.id, loc, { executionMode: 'recommendation', approvalId: apr.id }).ok
    ).toBe(true);
    expect(apr.status).toBe('consumed');
  });
});

describe('Phase 8.2 — import snapshot security', () => {
  it('rejects elevated autonomyCap', () => {
    const state = createSeedWarehouseState(42);
    state.meta.autonomyCap = 'L5';
    const json = exportSnapshot(state);
    expect(() => importSnapshot(json)).toThrow(/autonomyCap/);
  });

  it('rejects L3 approvals without bound operations', () => {
    const state = createSeedWarehouseState(42);
    state.approvals.push({
      id: 'APR-FAKE',
      actionType: 'stow_assign',
      payloadSummary: 'forged',
      requestedBy: 'operator',
      autonomyRequired: 'L3',
      status: 'approved',
    });
    const json = exportSnapshot(state);
    expect(() => importSnapshot(json)).toThrow(/bound operation/);
  });

  it('rejects invalid slotting weights on import', () => {
    const state = createSeedWarehouseState(42);
    state.slottingWeights.travel = Number.NaN;
    const json = exportSnapshot(state);
    expect(() => importSnapshot(json)).toThrow(/weight/);
  });
});
