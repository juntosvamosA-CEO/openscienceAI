import { SeedableRandom } from '../../../lib/seedableRandom';
import { resetWarehouseIdSequence } from '../domain/ids';
import type {
  Aisle,
  GraphEdge,
  GraphNode,
  KnowledgeDoc,
  OccupancyRecord,
  Product,
  SlottingWeights,
  StorageLocation,
  WarehouseState,
  Zone,
} from '../domain/types';

export const WAREHOUSE_SCHEMA_VERSION = '1.0.0';
export const WAREHOUSE_DEFAULT_SEED = 42;

const DEFAULT_WEIGHTS: SlottingWeights = {
  travel: 1,
  failedSearch: 1.2,
  congestion: 0.8,
  futurePick: 0.9,
  balancing: 0.5,
};

const KNOWLEDGE: KnowledgeDoc[] = [
  {
    id: 'SOP-STOW-001',
    title: 'Stow — Feasible Location Check',
    tags: ['stow', 'safety', 'quality'],
    body: 'Confirm dimensional fit and remaining capacity before placing an item. Do not force oversized items into tight locations. Scan to confirm after placement.',
    sourceAttribution: 'Synthetic approved SOP (reference library)',
    approved: true,
  },
  {
    id: 'SOP-PICK-001',
    title: 'Pick — Scanner-Guided Sequence',
    tags: ['pick', 'scanner'],
    body: 'Follow the scanner-assigned next location. Record exceptions via problem-solver escalation when the location is empty or blocked.',
    sourceAttribution: 'Synthetic approved SOP (reference library)',
    approved: true,
  },
  {
    id: 'SOP-EXC-001',
    title: 'Exception Escalation',
    tags: ['exception', 'escalation'],
    body: 'Classify the exception, assign ownership, preserve audit history, and do not clear inventory discrepancies without a count confirmation.',
    sourceAttribution: 'Synthetic approved SOP (reference library)',
    approved: true,
  },
  {
    id: 'SOP-RAI-001',
    title: 'Responsible AI Boundaries',
    tags: ['governance', 'privacy'],
    body: 'Context-adjusted productivity supports process diagnosis only. It must not automate employment discipline, ranking for punishment, or individual performance sanctions.',
    sourceAttribution: 'Synthetic responsible-AI policy (reference library)',
    approved: true,
  },
  {
    id: 'SOP-DRAFT-099',
    title: 'Unapproved Draft — Do Not Use',
    tags: ['draft'],
    body: 'This draft must never be returned by the knowledge assistant.',
    sourceAttribution: 'Internal draft',
    approved: false,
  },
];

function volumeCm3(l: number, w: number, h: number): number {
  return Math.round((l * w * h) / 1000); // mm³ → cm³
}

/**
 * Builds a reproducible synthetic warehouse that deliberately does NOT
 * reproduce any real facility layout. Seed 42 is the default research seed.
 */
export function createSeedWarehouseState(seed = WAREHOUSE_DEFAULT_SEED): WarehouseState {
  resetWarehouseIdSequence(1);
  const rng = new SeedableRandom(seed);

  const floors = [
    { id: 'FL-1', code: 'F1', name: 'Synthetic Floor 1', elevationIndex: 0 },
    { id: 'FL-2', code: 'F2', name: 'Synthetic Floor 2', elevationIndex: 1 },
  ];

  const zones: Zone[] = [
    { id: 'ZN-IN', floorId: 'FL-1', code: 'INB', name: 'Inbound Buffer', kind: 'inbound' },
    { id: 'ZN-A', floorId: 'FL-1', code: 'A', name: 'Stow Zone Alpha', kind: 'stow' },
    { id: 'ZN-B', floorId: 'FL-1', code: 'B', name: 'Stow Zone Beta', kind: 'mixed' },
    { id: 'ZN-C', floorId: 'FL-2', code: 'C', name: 'Pick Zone Charlie', kind: 'pick' },
    { id: 'ZN-OUT', floorId: 'FL-2', code: 'OUT', name: 'Outbound Staging', kind: 'outbound' },
  ];

  const aisles: Aisle[] = [];
  for (const z of ['ZN-A', 'ZN-B', 'ZN-C']) {
    for (let i = 1; i <= 3; i++) {
      aisles.push({
        id: `AIS-${z.slice(3)}-${i}`,
        zoneId: z,
        code: `${z.slice(3)}${i}`,
        index: i,
      });
    }
  }

  const nodes: GraphNode[] = [
    { id: 'NODE-DEPOT', x: 0, y: 0, floorId: 'FL-1', kind: 'depot' },
    { id: 'NODE-J1', x: 20, y: 0, floorId: 'FL-1', kind: 'junction' },
    { id: 'NODE-J2', x: 20, y: 40, floorId: 'FL-1', kind: 'junction' },
    { id: 'NODE-J3', x: 20, y: 0, floorId: 'FL-2', kind: 'junction' },
  ];
  const edges: GraphEdge[] = [
    { from: 'NODE-DEPOT', to: 'NODE-J1', distanceM: 20 },
    { from: 'NODE-J1', to: 'NODE-J2', distanceM: 40 },
    { from: 'NODE-J1', to: 'NODE-J3', distanceM: 15 }, // vertical transfer proxy
  ];

  const locations: StorageLocation[] = [];
  let locIdx = 0;
  for (const aisle of aisles) {
    const zone = zones.find((z) => z.id === aisle.zoneId)!;
    for (let bay = 1; bay <= 4; bay++) {
      for (let level = 1; level <= 2; level++) {
        locIdx += 1;
        const nodeId = `NODE-L${locIdx}`;
        const x = 30 + aisle.index * 12 + bay * 2;
        const y = level * 5 + (zone.floorId === 'FL-2' ? 50 : 10);
        nodes.push({ id: nodeId, x, y, floorId: zone.floorId, kind: 'location' });
        const junction = zone.floorId === 'FL-2' ? 'NODE-J3' : 'NODE-J2';
        edges.push({
          from: junction,
          to: nodeId,
          distanceM: Math.round(Math.hypot(x - 20, y - (zone.floorId === 'FL-2' ? 0 : 40)) * 10) / 10,
        });

        const tight = locIdx % 7 === 0;
        const maxUnits = tight ? 4 : 12;
        locations.push({
          id: `LOC-${String(locIdx).padStart(3, '0')}`,
          aisleId: aisle.id,
          code: `${aisle.code}-${bay}-${level}`,
          bay,
          level,
          capacityVolumeCm3: tight ? 8000 : 25000,
          occupiedVolumeCm3: 0,
          occupiedUnits: 0,
          maxUnits,
          compartmentOccupied: Array.from({ length: maxUnits }, () => false),
          maxLengthMm: tight ? 250 : 600,
          maxWidthMm: tight ? 200 : 400,
          maxHeightMm: tight ? 150 : 350,
          allowedRestrictions:
            locIdx % 11 === 0
              ? ['none', 'fragile']
              : locIdx % 13 === 0
                ? ['none', 'oversized']
                : ['none', 'fragile', 'high_velocity', 'oversized'],
          status: locIdx % 19 === 0 ? 'maintenance' : locIdx % 23 === 0 ? 'reserved' : 'available',
          reservedForProductId: locIdx % 23 === 0 ? 'PRD-HV' : undefined,
          congestionScore: rng.nextInt(0, 80),
          graphNodeId: nodeId,
        });
      }
    }
  }

  const products: Product[] = [
    {
      id: 'PRD-S',
      sku: 'SYN-S-001',
      name: 'Compact apparel unit',
      dimensions: { lengthMm: 200, widthMm: 150, heightMm: 40 },
      unitVolumeCm3: volumeCm3(200, 150, 40),
      weightGrams: 350,
      restriction: 'none',
      expectedPickFrequency: 12,
    },
    {
      id: 'PRD-M',
      sku: 'SYN-M-002',
      name: 'Medium carton',
      dimensions: { lengthMm: 400, widthMm: 300, heightMm: 200 },
      unitVolumeCm3: volumeCm3(400, 300, 200),
      weightGrams: 1200,
      restriction: 'none',
      expectedPickFrequency: 6,
    },
    {
      id: 'PRD-L',
      sku: 'SYN-L-003',
      name: 'Oversized footwear box',
      dimensions: { lengthMm: 550, widthMm: 380, heightMm: 220 },
      unitVolumeCm3: volumeCm3(550, 380, 220),
      weightGrams: 2100,
      restriction: 'oversized',
      expectedPickFrequency: 3,
    },
    {
      id: 'PRD-F',
      sku: 'SYN-F-004',
      name: 'Fragile accessory pack',
      dimensions: { lengthMm: 180, widthMm: 120, heightMm: 80 },
      unitVolumeCm3: volumeCm3(180, 120, 80),
      weightGrams: 280,
      restriction: 'fragile',
      expectedPickFrequency: 4,
    },
    {
      id: 'PRD-HV',
      sku: 'SYN-HV-005',
      name: 'High-velocity small item',
      dimensions: { lengthMm: 120, widthMm: 80, heightMm: 30 },
      unitVolumeCm3: volumeCm3(120, 80, 30),
      weightGrams: 90,
      restriction: 'high_velocity',
      expectedPickFrequency: 20,
    },
  ];

  // Counter-example product: volume fits many locations but dimensions exceed tight envelopes.
  products.push({
    id: 'PRD-LONG',
    sku: 'SYN-LONG-006',
    name: 'Long thin item (volume trap)',
    dimensions: { lengthMm: 520, widthMm: 40, heightMm: 40 },
    unitVolumeCm3: volumeCm3(520, 40, 40),
    weightGrams: 400,
    restriction: 'none',
    expectedPickFrequency: 2,
  });

  const occupancy: OccupancyRecord[] = [];
  // Seed partial occupancy deterministically
  for (let i = 0; i < locations.length; i++) {
    if (i % 3 !== 0) continue;
    const loc = locations[i];
    if (loc.status !== 'available') continue;
    const product = products[i % products.length];
    const units = Math.min(loc.maxUnits, rng.nextInt(1, 3));
    const vol = product.unitVolumeCm3 * units;
    if (vol > loc.capacityVolumeCm3 * 0.7) continue;
    // Skip if dimensions clearly don't fit
    const dims = [product.dimensions.lengthMm, product.dimensions.widthMm, product.dimensions.heightMm].sort(
      (a, b) => a - b
    );
    const lim = [loc.maxLengthMm, loc.maxWidthMm, loc.maxHeightMm].sort((a, b) => a - b);
    if (dims[0] > lim[0] || dims[1] > lim[1] || dims[2] > lim[2]) continue;
    loc.occupiedUnits = units;
    loc.occupiedVolumeCm3 = vol;
    loc.compartmentOccupied = Array.from({ length: loc.maxUnits }, (_, i) => i < units);
    occupancy.push({ locationId: loc.id, productId: product.id, units });
  }

  const containers: WarehouseState['containers'] = [
    {
      id: 'CTR-001',
      code: 'INB-1001',
      productIds: ['PRD-S', 'PRD-M'],
      unitsByProduct: { 'PRD-S': 8, 'PRD-M': 4 },
      status: 'docked',
    },
    {
      id: 'CTR-002',
      code: 'INB-1002',
      productIds: ['PRD-L', 'PRD-F', 'PRD-LONG'],
      unitsByProduct: { 'PRD-L': 2, 'PRD-F': 5, 'PRD-LONG': 3 },
      status: 'docked',
    },
  ];

  const tasks = [
    {
      id: 'TSK-0001',
      kind: 'stow' as const,
      status: 'queued' as const,
      productId: 'PRD-S',
      units: 2,
      containerId: 'CTR-001',
      operatorId: 'OP-ANON-01',
      createdAt: '2026-08-15T08:00:00.000Z',
      travelDistanceM: 0,
      failedAttempts: 0,
      searchDurationSec: 0,
      qualityViolation: false,
    },
    {
      id: 'TSK-0002',
      kind: 'stow' as const,
      status: 'queued' as const,
      productId: 'PRD-LONG',
      units: 1,
      containerId: 'CTR-002',
      operatorId: 'OP-ANON-02',
      createdAt: '2026-08-15T08:01:00.000Z',
      travelDistanceM: 0,
      failedAttempts: 0,
      searchDurationSec: 0,
      qualityViolation: false,
    },
    {
      id: 'TSK-0003',
      kind: 'pick' as const,
      status: 'queued' as const,
      productId: 'PRD-HV',
      units: 1,
      assignedLocationId: occupancy.find((o) => o.productId === 'PRD-HV')?.locationId,
      operatorId: 'OP-ANON-03',
      createdAt: '2026-08-15T08:02:00.000Z',
      travelDistanceM: 0,
      failedAttempts: 0,
      searchDurationSec: 0,
      qualityViolation: false,
    },
  ];

  // Ensure pick has a location: place HV if missing
  if (!tasks[2].assignedLocationId) {
    const target = locations.find((l) => l.status === 'available' && l.occupiedUnits === 0)!;
    const hv = products.find((p) => p.id === 'PRD-HV')!;
    target.occupiedUnits = 2;
    target.occupiedVolumeCm3 = hv.unitVolumeCm3 * 2;
    target.compartmentOccupied = Array.from({ length: target.maxUnits }, (_, i) => i < 2);
    occupancy.push({ locationId: target.id, productId: 'PRD-HV', units: 2 });
    tasks[2].assignedLocationId = target.id;
  }

  const state: WarehouseState = {
    meta: {
      schemaVersion: WAREHOUSE_SCHEMA_VERSION,
      seed,
      generatedAt: '2026-08-15T08:00:00.000Z',
      simulationLabel:
        'Synthetic fulfillment lab (SEED-driven). Not a reproduction of any real facility layout. Field research: August 2026 operational immersion (anonymized).',
      autonomyCap: 'L3' as const,
      stateVersion: 1,
    },
    currentRole: 'control_room' as const,
    floors,
    zones,
    aisles,
    locations,
    products,
    occupancy,
    nodes,
    edges,
    containers,
    tasks,
    failedAttempts: [],
    congestionEvents: [
      {
        id: 'CG-0001',
        zoneId: 'ZN-A',
        severity: 55,
        startedAt: '2026-08-15T07:30:00.000Z',
        description: 'Synthetic aisle congestion near inbound merge',
      },
    ],
    equipmentDelays: [
      {
        id: 'EQ-0001',
        equipmentId: 'EQ-SCAN-01',
        delaySec: 90,
        startedAt: '2026-08-15T07:45:00.000Z',
        description: 'Synthetic handheld reconnect delay',
      },
    ],
    exceptions: [
      {
        id: 'EXC-0001',
        code: 'STOW_NO_FIT',
        title: 'No feasible location found on first pass',
        severity: 'medium' as const,
        state: 'open' as const,
        ownerRole: 'problem_solver' as const,
        relatedTaskId: 'TSK-0002',
        createdAt: '2026-08-15T08:05:00.000Z',
        updatedAt: '2026-08-15T08:05:00.000Z',
        audit: [
          {
            at: '2026-08-15T08:05:00.000Z',
            actorRole: 'operator' as const,
            action: 'created',
            detail: 'Operator reported repeated failed location checks',
          },
        ],
      },
    ],
    approvals: [],
    knowledgeDocs: KNOWLEDGE,
    slottingWeights: { ...DEFAULT_WEIGHTS },
    experimentResults: [],
    auditLog: [
      {
        at: '2026-08-15T08:00:00.000Z',
        actorRole: 'platform_admin' as const,
        action: 'seed',
        detail: `Synthetic warehouse seeded with seed=${seed}`,
      },
    ],
  };

  // Avoid colliding with hardcoded seed IDs (EXC-0001, TSK-0001, …) on later nextWarehouseId calls.
  resetWarehouseIdSequence(500);
  return state;
}
