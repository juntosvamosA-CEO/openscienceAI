/**
 * Currency utilities operating on integer cents to avoid IEEE-754 floating-point inaccuracies.
 * E.g., 0.1 + 0.2 === 0.30000000000000004 in standard floating point,
 * whereas 10 cents + 20 cents === 30 cents deterministically.
 */

export function toCents(amount: number): number {
  if (!Number.isFinite(amount)) return 0;
  return Math.round(amount * 100);
}

export function safeToCents(val: unknown): number {
  if (typeof val === 'number') {
    return toCents(val);
  }
  if (typeof val === 'string') {
    // Strip currency symbols and whitespace
    const cleaned = val.replace(/[^0-9.-]/g, '');
    const num = parseFloat(cleaned);
    return Number.isFinite(num) ? toCents(num) : 0;
  }
  return 0;
}

export function fromCents(cents: number): number {
  if (!Number.isFinite(cents)) return 0;
  return cents / 100;
}

export function formatCents(cents: number, currency: string = 'EUR'): string {
  const amount = fromCents(cents);
  return new Intl.NumberFormat('en-IE', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function calculateDifferenceCents(sourceCents: number, targetCents: number): number {
  return sourceCents - targetCents;
}

export function sumCents(centsList: number[]): number {
  return centsList.reduce((acc, curr) => acc + curr, 0);
}
