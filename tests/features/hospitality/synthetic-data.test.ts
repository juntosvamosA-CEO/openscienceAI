import { describe, it, expect } from 'vitest';
import { generateSyntheticHospitalityData } from '../../../src/features/hospitality/fixtures/syntheticData';
import { SeedableRandom } from '../../../src/lib/seedableRandom';

describe('Synthetic Dataset Determinism (FAIR / Open Science)', () => {
  it('guarantees identical outputs for identical random seeds', () => {
    const data1 = generateSyntheticHospitalityData('balanced', 42);
    const data2 = generateSyntheticHospitalityData('balanced', 42);

    expect(data1.reservations.length).toBe(data2.reservations.length);
    expect(data1.reservations[0].id).toBe(data2.reservations[0].id);
    expect(data1.reservations[0].totalStayCents).toBe(data2.reservations[0].totalStayCents);
    expect(data1.posTransactions.length).toBe(data2.posTransactions.length);
    expect(data1.posTransactions[5].amountCents).toBe(data2.posTransactions[5].amountCents);
  });

  it('Mulberry32 PRNG produces deterministic sequences', () => {
    const rng1 = new SeedableRandom(12345);
    const rng2 = new SeedableRandom(12345);

    const seq1 = [rng1.next(), rng1.nextInt(1, 100), rng1.boolean()];
    const seq2 = [rng2.next(), rng2.nextInt(1, 100), rng2.boolean()];

    expect(seq1).toEqual(seq2);
  });
});
