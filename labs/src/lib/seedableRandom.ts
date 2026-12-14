/**
 * Mulberry32 32-bit PRNG (Pseudo-Random Number Generator)
 * Guarantees 100% reproducible synthetic datasets across browser sessions and environments.
 * Aligns with NASA Open Science 101 principles for research reproducibility and FAIR data.
 */

export class SeedableRandom {
  private state: number;

  constructor(seed: number = 42) {
    this.state = seed >>> 0;
  }

  /**
   * Generates a floating point number in [0, 1)
   */
  next(): number {
    let t = (this.state += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  /**
   * Generates an integer in [min, max] inclusive
   */
  nextInt(min: number, max: number): number {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }

  /**
   * Picks a random element from an array
   */
  pick<T>(items: readonly T[]): T {
    const idx = Math.floor(this.next() * items.length);
    return items[idx];
  }

  /**
   * Returns a boolean with a given probability of true (default 0.5)
   */
  boolean(chance: number = 0.5): boolean {
    return this.next() < chance;
  }

  /**
   * In-place Fisher–Yates shuffle (deterministic for a given seed stream).
   * Prefer this over Array.sort with random comparators (which are not valid CRN).
   */
  shuffle<T>(items: T[]): T[] {
    for (let i = items.length - 1; i > 0; i--) {
      const j = this.nextInt(0, i);
      const tmp = items[i]!;
      items[i] = items[j]!;
      items[j] = tmp;
    }
    return items;
  }

  /** Clone with independent stream starting at the same state. */
  fork(): SeedableRandom {
    return new SeedableRandom(this.state);
  }
}

export const defaultPRNG = new SeedableRandom(42);
