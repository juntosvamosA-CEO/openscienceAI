import { describe, it, expect } from 'vitest';
import { generateSyntheticHospitalityData } from '../../../src/features/hospitality/fixtures/syntheticData';
import { evaluateLateArrivals } from '../../../src/features/hospitality/engines/lateArrivalEngine';
import type { SyntheticReservation } from '../../../src/features/hospitality/types';

describe('Late Arrival Detection & Exception Escalation', () => {
  it('identifies overdue arrivals past simulated cutoff time', () => {
    const dataset = generateSyntheticHospitalityData('late_arrival_surge', 42);
    const summary = evaluateLateArrivals(dataset, '22:30');

    expect(summary.pendingArrivals).toBeGreaterThan(0);
    expect(summary.exceptions.length).toBe(summary.pendingArrivals);
    expect(summary.simulatedCurrentTime).toBe('22:30');
  });

  it('correctly attributes urgency based on guarantee status and delay', () => {
    const dataset = generateSyntheticHospitalityData('late_arrival_surge', 42);
    const summary = evaluateLateArrivals(dataset, '23:45');

    if (summary.criticalPendingCount > 0) {
      expect(summary.exceptions[0].urgency).toBe('Critical');
      expect(summary.exceptions[0].recommendedAction).toBe('Release after Midnight');
    }
  });

  it('contains zero real guest personal identifying data', () => {
    const dataset = generateSyntheticHospitalityData('late_arrival_surge', 42);
    const summary = evaluateLateArrivals(dataset, '21:30');

    for (const exp of summary.exceptions) {
      expect(exp.guestPseudonym).toMatch(/^Guest [A-Z]-\d+$/);
      expect(exp.reservationId).toMatch(/^RES-\d{4}-\d+$/);
    }
  });

  it('handles midnight rollover correctly when current time is early morning', () => {
    const dataset = generateSyntheticHospitalityData('balanced', 42);
    const eveningRes: SyntheticReservation = {
      ...dataset.reservations[0],
      id: 'RES-MIDNIGHT-TEST',
      status: 'Confirmed',
      arrivalDate: dataset.businessDate,
      estimatedArrivalTime: '22:30',
      paymentSettledCents: 0,
      totalStayCents: 10000,
      channel: 'Walk-In',
    };
    dataset.reservations.push(eveningRes);

    // Current time is 01:30 AM (next morning)
    const summary = evaluateLateArrivals(dataset, '01:30');
    const exception = summary.exceptions.find((e) => e.reservationId === 'RES-MIDNIGHT-TEST');

    expect(exception).toBeDefined();
    // 22:30 to 01:30 is 3.0 hours delay
    expect(exception?.currentDelayHours).toBe(3.0);
    expect(exception?.urgency).toBe('Critical');
    expect(exception?.recommendedAction).toBe('Release after Midnight');
  });

  it('treats afternoon pre-cutoff time gracefully without critical false alarms', () => {
    const dataset = generateSyntheticHospitalityData('late_arrival_surge', 42);
    // At 14:00 (2:00 PM), arrivals are not yet overdue for night audit
    const summary = evaluateLateArrivals(dataset, '14:00');
    expect(summary.criticalPendingCount).toBe(0);
    for (const exc of summary.exceptions) {
      expect(exc.urgency).toBe('Low');
    }
  });
});
