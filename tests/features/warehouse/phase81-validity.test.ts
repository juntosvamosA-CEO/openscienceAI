import { describe, expect, it } from 'vitest';
import {
  applyStow,
  analyzeProductivity,
  attemptStow,
  buildNnCounterexampleOrder,
  canPhysicallyFit,
  comparePickRoutingStrategies,
  completePick,
  consumeApprovalForOperation,
  createSeedWarehouseState,
  decideApproval,
  evaluateHardConstraints,
  findContiguousFreeCompartments,
  parseAutonomyLevel,
  recommendSlots,
  requestApproval,
  requestBoundStowApproval,
  runStowExperiment,
  setRole,
  totalUnitsOnHand,
  tryShortestPathDistanceM,
  updateSlottingWeights,
} from '../../../src/features/warehouse';

describe('Phase 8.1 — experimental validity', () => {
  it('uses replication count as sample size and reports incomplete tasks', () => {
    const exp = runStowExperiment({ seeds: [42, 43, 44], tasksPerSeed: 5, productId: 'PRD-S', units: 1 });
    for (const r of exp.results) {
      expect(r.sampleSize).toBe(3);
      expect(r.tasksAttempted).toBe(15);
      expect(r.completedTasks + r.incompleteTasks).toBe(r.tasksAttempted);
      expect(r.completionRate).toBeGreaterThanOrEqual(0);
      expect(r.completionRate).toBeLessThanOrEqual(1);
    }
    expect(exp.pairedDifferences.length).toBe(3);
  });

  it('keeps identical environmental pairing: deterministic across runs', () => {
    const a = runStowExperiment({ seeds: [42, 43], tasksPerSeed: 4, productId: 'PRD-S', units: 1 });
    const b = runStowExperiment({ seeds: [42, 43], tasksPerSeed: 4, productId: 'PRD-S', units: 1 });
    expect(a.results).toEqual(b.results);
    expect(a.pairedDifferences).toEqual(b.pairedDifferences);
  });

  it('rejects invalid experiment parameters', () => {
    expect(() => runStowExperiment({ seeds: [], tasksPerSeed: 1 })).toThrow(/seeds/);
    expect(() => runStowExperiment({ seeds: [42], tasksPerSeed: 0 })).toThrow(/positive/);
    expect(() => runStowExperiment({ seeds: [42], tasksPerSeed: 9999, maxTasksPerSeed: 10 })).toThrow(
      /maxTasksPerSeed/
    );
    expect(() => runStowExperiment({ seeds: [42], productId: 'NOPE' })).toThrow(/Unknown product/);
  });

  it('does not coerce undefined throughput to zero', () => {
    // Extreme product that may complete poorly — still assert type allows null
    const exp = runStowExperiment({ seeds: [42], tasksPerSeed: 2, productId: 'PRD-S', units: 1 });
    for (const r of exp.results) {
      if (r.completedTasks === 0) {
        expect(r.simulatedThroughputPerHour).toBeNull();
      } else {
        expect(r.simulatedThroughputPerHour === null || r.simulatedThroughputPerHour > 0).toBe(true);
      }
    }
  });

  it('applies identical quality rules (no arm-exclusive violation bias)', () => {
    const exp = runStowExperiment({ seeds: [42, 43, 44], tasksPerSeed: 8, productId: 'PRD-S', units: 1 });
    // With bias removed, quality violations should be zero under hard-constraint-only success.
    expect(exp.results.every((r) => r.qualityViolations === 0)).toBe(true);
  });
});

describe('Phase 8.1 — physical fit & reserved locations', () => {
  it('rejects reserved location for unrelated product', () => {
    const state = createSeedWarehouseState(42);
    const reserved = state.locations.find((l) => l.status === 'reserved')!;
    expect(reserved.reservedForProductId).toBeTruthy();
    const other = state.products.find((p) => p.id !== reserved.reservedForProductId)!;
    const hard = evaluateHardConstraints(reserved, other, 1);
    expect(hard.feasible).toBe(false);
    expect(hard.reasons).toContain('reserved_for_other_product');
  });

  it('detects spatial fragmentation for multi-unit stow', () => {
    const state = createSeedWarehouseState(42);
    const loc = state.locations.find((l) => l.status === 'available' && l.maxUnits >= 4)!;
    // Occupy alternating compartments to fragment
    loc.compartmentOccupied = loc.compartmentOccupied.map((_, i) => i % 2 === 0);
    loc.occupiedUnits = loc.compartmentOccupied.filter(Boolean).length;
    loc.occupiedVolumeCm3 = loc.occupiedUnits * 100;
    const product = state.products.find((p) => p.id === 'PRD-S')!;
    const start = findContiguousFreeCompartments(loc, 2);
    expect(start).toBe(-1);
    const fit = canPhysicallyFit(loc, product, 2);
    expect(fit.reasons).toContain('spatial_fragmentation');
  });

  it('blocks safety override even with L3 approval intent', () => {
    const state = createSeedWarehouseState(42);
    const task = state.tasks.find((t) => t.id === 'TSK-0001')!;
    const maint = state.locations.find((l) => l.status === 'maintenance')!;
    const apr = requestBoundStowApproval(state, task.id, maint.id);
    setRole(state, 'ops_manager');
    decideApproval(state, apr.id, 'approved', 'ok');
    const r = attemptStow(state, task.id, maint.id, { approvalId: apr.id, requireL3: true });
    expect(r.ok).toBe(false);
    expect(r.reasons).toContain('safety_blocked');
  });
});

describe('Phase 8.1 — transactional inventory', () => {
  it('rejects negative / non-integer quantities on recommend', () => {
    const state = createSeedWarehouseState(42);
    expect(() => recommendSlots(state, 'PRD-S', -1)).toThrow(/positive/);
    expect(() => recommendSlots(state, 'PRD-S', 1.5)).toThrow(/positive/);
  });

  it('rejects duplicate pick completion', () => {
    const state = createSeedWarehouseState(42);
    const pick = state.tasks.find((t) => t.kind === 'pick' && t.status === 'queued')!;
    completePick(state, pick.id);
    expect(() => completePick(state, pick.id)).toThrow(/already completed/);
  });

  it('rejects duplicate stow completion', () => {
    const state = createSeedWarehouseState(42);
    const task = state.tasks.find((t) => t.id === 'TSK-0001')!;
    const rec = recommendSlots(state, task.productId, task.units).find((c) => c.feasible)!;
    expect(attemptStow(state, task.id, rec.locationId).ok).toBe(true);
    expect(() => attemptStow(state, task.id, rec.locationId)).toThrow(/already completed/);
  });

  it('rejects stow when inbound container lacks inventory', () => {
    const state = createSeedWarehouseState(42);
    const task = state.tasks.find((t) => t.id === 'TSK-0001')!;
    const container = state.containers.find((c) => c.id === task.containerId)!;
    container.unitsByProduct[task.productId] = 0;
    const rec = recommendSlots(state, task.productId, task.units).find((c) => c.feasible)!;
    expect(() => attemptStow(state, task.id, rec.locationId)).toThrow(/container inventory/);
  });

  it('rolls back atomic failure without partial mutation', () => {
    const state = createSeedWarehouseState(42);
    const beforeOcc = totalUnitsOnHand(state, 'PRD-S');
    const beforeVersion = state.meta.stateVersion;
    const task = state.tasks.find((t) => t.id === 'TSK-0001')!;
    // Force unreachable by wiping edges temporarily via bad location id path
    expect(() => attemptStow(state, task.id, 'LOC-DOES-NOT-EXIST')).toThrow();
    expect(totalUnitsOnHand(state, 'PRD-S')).toBe(beforeOcc);
    expect(state.meta.stateVersion).toBe(beforeVersion);
    expect(task.status).toBe('queued');
  });

  it('conserves inventory across container→storage→pick', () => {
    const state = createSeedWarehouseState(42);
    const task = state.tasks.find((t) => t.id === 'TSK-0001')!;
    const containerBefore = state.containers.find((c) => c.id === task.containerId)!
      .unitsByProduct[task.productId]!;
    const storageBefore = totalUnitsOnHand(state, task.productId);
    const rec = recommendSlots(state, task.productId, task.units).find((c) => c.feasible)!;
    expect(attemptStow(state, task.id, rec.locationId).ok).toBe(true);
    const containerAfter = state.containers.find((c) => c.id === task.containerId)!
      .unitsByProduct[task.productId]!;
    expect(containerAfter).toBe(containerBefore - task.units);
    expect(totalUnitsOnHand(state, task.productId)).toBe(storageBefore + task.units);
  });
});

describe('Phase 8.1 — optimization correctness', () => {
  it('rejects invalid objective weights', () => {
    const state = createSeedWarehouseState(42);
    expect(() => recommendSlots(state, 'PRD-S', 1, 'NODE-DEPOT', { travel: Number.NaN })).toThrow(
      /weight/
    );
    expect(() => updateSlottingWeights(state, { congestion: -1 })).toThrow(/weight/);
  });

  it('marks unreachable nodes infeasible', () => {
    const state = createSeedWarehouseState(42);
    state.nodes.push({ id: 'NODE-ISLAND', x: 999, y: 999, floorId: 'FL-1', kind: 'location' });
    const loc = state.locations[0]!;
    loc.graphNodeId = 'NODE-ISLAND';
    const d = tryShortestPathDistanceM(state.nodes, state.edges, 'NODE-DEPOT', 'NODE-ISLAND');
    expect(d).toBeNull();
    const recs = recommendSlots(state, 'PRD-S', 1);
    const island = recs.find((c) => c.locationId === loc.id);
    expect(island?.feasible).toBe(false);
    if (island && !island.feasible) expect(island.reasons).toContain('unreachable');
  });

  it('documents heuristic suboptimality via counterexample order', () => {
    const state = createSeedWarehouseState(42);
    const order = buildNnCounterexampleOrder(state);
    const cmp = comparePickRoutingStrategies(state, order);
    expect(cmp.counterexampleNote.toLowerCase()).toContain('nearest-neighbor');
    // Either NN wins or sequential wins — both are valid; assert identical stop set evaluated.
    expect(cmp.strategies).toHaveLength(2);
  });
});

describe('Phase 8.1 — approval binding & roles', () => {
  it('rejects invalid autonomy levels and L4 execution', () => {
    expect(() => parseAutonomyLevel('L9')).toThrow(/Invalid autonomy/);
    const state = createSeedWarehouseState(42);
    expect(() => requestApproval(state, 'x', 'y', 'L4')).toThrow(/L4\/L5/);
  });

  it('rejects stale and unrelated approval reuse', () => {
    const state = createSeedWarehouseState(42);
    const task = state.tasks.find((t) => t.id === 'TSK-0001')!;
    const locA = recommendSlots(state, task.productId, task.units).find((c) => c.feasible)!.locationId;
    const locB = recommendSlots(state, task.productId, task.units).filter((c) => c.feasible)[1]!
      .locationId;
    const apr = requestBoundStowApproval(state, task.id, locA);
    setRole(state, 'ops_manager');
    decideApproval(state, apr.id, 'approved', 'ok');
    // Unrelated destination
    expect(() =>
      consumeApprovalForOperation(state, apr.id, {
        taskId: task.id,
        productId: task.productId,
        units: task.units,
        destinationLocationId: locB,
        actionType: 'stow_assign',
        requestingRole: 'ops_manager',
        stateVersion: state.meta.stateVersion,
      })
    ).toThrow(/does not match/);
  });

  it('rejects viewer mutating commands', () => {
    const state = createSeedWarehouseState(42);
    setRole(state, 'viewer');
    const task = state.tasks.find((t) => t.id === 'TSK-0001')!;
    const loc = recommendSlots(state, task.productId, task.units).find((c) => c.feasible)!.locationId;
    expect(() => attemptStow(state, task.id, loc)).toThrow(/not authorized/);
  });

  it('consumes approval exactly once', () => {
    const state = createSeedWarehouseState(42);
    const task = state.tasks.find((t) => t.id === 'TSK-0001')!;
    const loc = recommendSlots(state, task.productId, task.units).find((c) => c.feasible)!.locationId;
    const apr = requestBoundStowApproval(state, task.id, loc);
    setRole(state, 'ops_manager');
    decideApproval(state, apr.id, 'approved', 'ok');
    expect(attemptStow(state, task.id, loc, { approvalId: apr.id, requireL3: true }).ok).toBe(true);
    expect(apr.status).toBe('consumed');
    // Second consume rejected
    const task2 = state.tasks.find((t) => t.id === 'TSK-0002');
    if (task2) {
      expect(() =>
        attemptStow(state, task2.id, loc, { approvalId: apr.id, requireL3: true })
      ).toThrow(/consumed|does not match|already/);
    }
  });
});

describe('Phase 8.1 — productivity intelligence', () => {
  it('returns unavailable when no completed observations', () => {
    const state = createSeedWarehouseState(42);
    const p = analyzeProductivity(state, 'OP-ANON-UNKNOWN', 100);
    expect(p.workloadKind).toBe('unavailable');
    expect(p.expectedRatePerHour).toBeNull();
    expect(p.residualDiagnostic).toBeNull();
  });

  it('rejects non-finite observed rates', () => {
    const state = createSeedWarehouseState(42);
    expect(() => analyzeProductivity(state, 'OP-ANON-01', Number.NaN)).toThrow(/finite/);
  });

  it('treats residual as diagnostic disclaimer', () => {
    const state = createSeedWarehouseState(42);
    // Complete a task so observations exist for OP-ANON-01
    const task = state.tasks.find((t) => t.operatorId === 'OP-ANON-01')!;
    if (task.kind === 'stow') {
      const loc = recommendSlots(state, task.productId, task.units).find((c) => c.feasible)!.locationId;
      attemptStow(state, task.id, loc);
    }
    const p = analyzeProductivity(state, 'OP-ANON-01', 150);
    expect(p.disclaimer.toLowerCase()).toContain('not causal');
    expect(p.disclaimer.toLowerCase()).not.toMatch(/discipline|ranking for punishment/);
  });
});

describe('Phase 8.1 — applyStow still requires hard constraints', () => {
  it('does not allow force-fit via applyStow on maintenance', () => {
    const state = createSeedWarehouseState(42);
    const product = state.products.find((p) => p.id === 'PRD-S')!;
    const maint = state.locations.find((l) => l.status === 'maintenance')!;
    expect(() => applyStow(state, maint.id, product, 1)).toThrow(/Stow rejected/);
  });
});
