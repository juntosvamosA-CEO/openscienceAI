import { describe, expect, it } from 'vitest';
import {
  applyPick,
  applyStow,
  assertGlobalInventoryConsistent,
  attemptStow,
  canPhysicallyFit,
  createSeedWarehouseState,
  evaluateHardConstraints,
  exportSnapshot,
  importSnapshot,
  recommendSlots,
  runStowExperiment,
  shortestPathDistanceM,
  totalUnitsOnHand,
  analyzeProductivity,
  computeOperationalIndicators,
  requestApproval,
  decideApproval,
  assertHumanApprovalBoundary,
  searchKnowledge,
  setRole,
} from '../../../src/features/warehouse';

describe('Warehouse physical fit & capacity invariants', () => {
  it('rejects dimension mismatch even when remaining volume appears sufficient', () => {
    const state = createSeedWarehouseState(42);
    const product = state.products.find((p) => p.id === 'PRD-LONG')!;
    const tight = state.locations.find((l) => l.maxLengthMm < product.dimensions.lengthMm && l.status === 'available');
    expect(tight).toBeTruthy();
    const remaining = tight!.capacityVolumeCm3 - tight!.occupiedVolumeCm3;
    expect(remaining).toBeGreaterThanOrEqual(product.unitVolumeCm3);
    const fit = canPhysicallyFit(tight!, product, 1);
    expect(fit.ok).toBe(false);
    expect(fit.reasons).toContain('dimension_mismatch');
  });

  it('hard constraints block unsafe / restricted / unavailable locations', () => {
    const state = createSeedWarehouseState(42);
    const product = state.products.find((p) => p.id === 'PRD-F')!;
    const maint = state.locations.find((l) => l.status === 'maintenance')!;
    const hard = evaluateHardConstraints(maint, product, 1);
    expect(hard.feasible).toBe(false);
    expect(hard.reasons).toContain('safety_blocked');
  });
});

describe('Inventory conservation', () => {
  it('conserves units across stow and pick', () => {
    const state = createSeedWarehouseState(42);
    const product = state.products.find((p) => p.id === 'PRD-S')!;
    const before = totalUnitsOnHand(state, product.id);
    const recs = recommendSlots(state, product.id, 1).filter((c) => c.feasible);
    expect(recs.length).toBeGreaterThan(0);
    applyStow(state, recs[0].locationId, product, 1);
    expect(totalUnitsOnHand(state, product.id)).toBe(before + 1);
    applyPick(state, recs[0].locationId, product.id, 1);
    expect(totalUnitsOnHand(state, product.id)).toBe(before);
    assertGlobalInventoryConsistent(state);
  });
});

describe('Deterministic simulation', () => {
  it('produces identical experiment results for the same seeds', () => {
    const a = runStowExperiment({ seeds: [42, 43], tasksPerSeed: 5, productId: 'PRD-S', units: 1 });
    const b = runStowExperiment({ seeds: [42, 43], tasksPerSeed: 5, productId: 'PRD-S', units: 1 });
    expect(a.results).toEqual(b.results);
  });

  it('keeps experimental arms fair (same replication sample size)', () => {
    const exp = runStowExperiment({ seeds: [42, 43], tasksPerSeed: 6, productId: 'PRD-S', units: 1 });
    const sizes = new Set(exp.results.map((r) => r.sampleSize));
    expect(sizes.size).toBe(1);
    expect([...sizes][0]).toBe(2); // n = replications, not tasks
  });
});

describe('Invalid data rejection', () => {
  it('rejects non-positive units in recommendSlots', () => {
    const state = createSeedWarehouseState(42);
    expect(() => recommendSlots(state, 'PRD-S', 0)).toThrow(/positive/);
  });

  it('rejects unknown product', () => {
    const state = createSeedWarehouseState(42);
    expect(() => recommendSlots(state, 'NOPE', 1)).toThrow(/Unknown product/);
  });
});

describe('Route calculations', () => {
  it('computes finite depot-to-location distances', () => {
    const state = createSeedWarehouseState(42);
    const loc = state.locations[0];
    const d = shortestPathDistanceM(state.nodes, state.edges, 'NODE-DEPOT', loc.graphNodeId);
    expect(d).toBeGreaterThan(0);
    expect(Number.isFinite(d)).toBe(true);
  });
});

describe('Recommendation ranking', () => {
  it('ranks only feasible candidates and provides explanations', () => {
    const state = createSeedWarehouseState(42);
    const all = recommendSlots(state, 'PRD-S', 1);
    const feasible = all.filter((c) => c.feasible);
    expect(feasible.length).toBeGreaterThan(0);
    for (let i = 1; i < feasible.length; i++) {
      expect(feasible[i].score).toBeGreaterThanOrEqual(feasible[i - 1].score);
      expect(feasible[i - 1].rank).toBe(i);
      expect(feasible[i - 1].explanation.length).toBeGreaterThan(20);
    }
  });
});

describe('Undefined KPI denominators', () => {
  it('returns null indicators when denominators unavailable', () => {
    const state = createSeedWarehouseState(42);
    // Fresh seed: no completed tasks → mean search null; may have open exceptions
    const ind = computeOperationalIndicators(state);
    expect(ind.meanSearchDurationSec).toBeNull();
  });

  it('productivity analysis remains process-diagnostic', () => {
    const state = createSeedWarehouseState(42);
    const task = state.tasks.find((t) => t.operatorId === 'OP-ANON-01')!;
    const loc = recommendSlots(state, task.productId, task.units).find((c) => c.feasible)!.locationId;
    attemptStow(state, task.id, loc);
    const p = analyzeProductivity(state, 'OP-ANON-01', 180);
    expect(p.disclaimer.toLowerCase()).toContain('employment');
    expect(p.expectedRatePerHour).not.toBeNull();
    expect(p.expectedRatePerHour!).toBeGreaterThan(0);
  });
});

describe('Persistence', () => {
  it('round-trips snapshots with schema validation', () => {
    const state = createSeedWarehouseState(42);
    const json = exportSnapshot(state);
    const restored = importSnapshot(json);
    expect(restored.meta.seed).toBe(42);
    expect(restored.locations.length).toBe(state.locations.length);
    assertGlobalInventoryConsistent(restored);
  });

  it('rejects invalid schema', () => {
    expect(() => importSnapshot(JSON.stringify({ schemaVersion: '0.0.0', state: {} }))).toThrow(
      /Unsupported warehouse snapshot schema/
    );
  });
});

describe('Human approval boundaries', () => {
  it('blocks L4 and requires bound L3 approval before execution gate', () => {
    const state = createSeedWarehouseState(42);
    expect(() => requestApproval(state, 'auto_assign', 'x', 'L4')).toThrow(/L4/);
    expect(() => requestApproval(state, 'rebalance', 'synthetic', 'L3')).toThrow(/bound operation/);
    const task = state.tasks.find((t) => t.id === 'TSK-0001')!;
    const loc = recommendSlots(state, task.productId, task.units).find((c) => c.feasible)!.locationId;
    const apr = requestApproval(state, 'stow_assign', 'synthetic', 'L3', {
      taskId: task.id,
      productId: task.productId,
      units: task.units,
      destinationLocationId: loc,
      actionType: 'stow_assign',
      requestingRole: state.currentRole,
      stateVersion: state.meta.stateVersion,
    });
    expect(apr.status).toBe('pending');
    expect(() => assertHumanApprovalBoundary(state, apr.id)).toThrow(/human approval/);
    setRole(state, 'ops_manager');
    decideApproval(state, apr.id, 'approved', 'ok');
    assertHumanApprovalBoundary(state, apr.id);
  });
});

describe('Knowledge assistant', () => {
  it('returns only approved SOPs with attribution', () => {
    const state = createSeedWarehouseState(42);
    const hits = searchKnowledge(state, 'stow safety');
    expect(hits.length).toBeGreaterThan(0);
    expect(hits.every((h) => h.doc.approved)).toBe(true);
    expect(hits.every((h) => h.sourceAttribution.length > 0)).toBe(true);
    expect(hits.some((h) => h.doc.id === 'SOP-DRAFT-099')).toBe(false);
  });
});

describe('Stow command outcomes', () => {
  it('records failed attempts then completes on feasible location', () => {
    const state = createSeedWarehouseState(42);
    const task = state.tasks.find((t) => t.id === 'TSK-0002')!;
    const product = state.products.find((p) => p.id === task.productId)!;
    const bad = state.locations.find((l) => !evaluateHardConstraints(l, product, task.units).feasible)!;
    const fail = attemptStow(state, task.id, bad.id);
    expect(fail.ok).toBe(false);
    expect(state.failedAttempts.length).toBeGreaterThan(0);
    const good = recommendSlots(state, task.productId, task.units).find((c) => c.feasible);
    expect(good).toBeTruthy();
    const ok = attemptStow(state, task.id, good!.locationId);
    expect(ok.ok).toBe(true);
    expect(task.status).toBe('completed');
  });
});
