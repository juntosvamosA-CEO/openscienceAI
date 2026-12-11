import type { SyntheticDataset } from './syntheticData';
import type { LateArrivalException } from '../../types/hospitality';

export interface LateArrivalSummary {
  simulatedCurrentTime: string; // e.g. "21:30"
  totalArrivalsToday: number;
  completedCheckIns: number;
  cancellations: number;
  pendingArrivals: number;
  criticalPendingCount: number;
  exceptions: LateArrivalException[];
}

/**
 * Deterministic business logic for late arrival triage.
 * Cutoff threshold: 20:00 (8:00 PM).
 * Handles midnight rollovers (e.g., 01:30 AM after evening ETA).
 */
export function evaluateLateArrivals(
  dataset: SyntheticDataset,
  simulatedTime: string = '21:30'
): LateArrivalSummary {
  const [currentHour = 21, currentMinute = 30] = simulatedTime.split(':').map(Number);
  const currentTimeMinutes = currentHour * 60 + currentMinute;
  const isPostCutoff = currentTimeMinutes >= 1200 || currentTimeMinutes < 360; // 20:00 to 06:00

  const todayArrivals = (dataset.reservations || []).filter(
    (res) => res.arrivalDate === dataset.businessDate
  );

  const completedCheckIns = todayArrivals.filter((r) => r.status === 'CheckedIn').length;
  const cancellations = todayArrivals.filter((r) => r.status === 'Cancelled' || r.status === 'NoShow').length;
  const pending = todayArrivals.filter((r) => r.status === 'Confirmed');

  const exceptions: LateArrivalException[] = [];

  for (const res of pending) {
    const [etaHour = 18, etaMin = 0] = (res.estimatedArrivalTime || '18:00').split(':').map(Number);
    const etaMinutes = etaHour * 60 + etaMin;

    // Handle midnight wrap-around: e.g. currentTime is 01:30 (90 min), ETA was 22:30 (1350 min)
    let delayMinutes = currentTimeMinutes - etaMinutes;
    if (delayMinutes < -720) {
      delayMinutes += 1440; // Add 24 hours
    }
    const delayHours = Math.max(0, parseFloat((delayMinutes / 60).toFixed(1)));

    const isGuaranteedPayment = (res.paymentSettledCents || 0) > 0 || res.channel === 'Corporate Portal';
    
    let depositStatus: LateArrivalException['depositStatus'] = 'Non-Guaranteed';
    if (res.channel === 'Corporate Portal') {
      depositStatus = 'Direct Bill';
    } else if (isGuaranteedPayment || (res.totalStayCents || 0) > 15000) {
      depositStatus = 'Guaranteed by Card';
    }

    let urgency: LateArrivalException['urgency'] = 'Low';
    let recommendedAction: LateArrivalException['recommendedAction'] = 'Assigned to Night Porter';

    if (!isPostCutoff) {
      // Pre-cutoff period (e.g. 14:00 afternoon)
      urgency = 'Low';
      recommendedAction = 'Assigned to Night Porter';
    } else if (delayHours >= 2.0 && depositStatus === 'Non-Guaranteed') {
      urgency = 'Critical';
      recommendedAction = 'Release after Midnight';
    } else if (delayHours >= 1.0 && depositStatus === 'Guaranteed by Card') {
      urgency = 'Medium';
      recommendedAction = 'Hold Room & Pre-authorize';
    } else if (depositStatus === 'Direct Bill') {
      urgency = 'Low';
      recommendedAction = 'Hold Room & Pre-authorize';
    } else {
      urgency = 'Medium';
      recommendedAction = 'Attempt Contact';
    }

    exceptions.push({
      reservationId: res.id,
      guestPseudonym: res.guestPseudonym,
      roomNumber: res.roomNumber,
      expectedTime: res.estimatedArrivalTime,
      currentDelayHours: delayHours,
      isGuaranteedPayment,
      depositStatus,
      recommendedAction,
      urgency,
    });
  }

  // Sort exceptions by urgency (Critical > Medium > Low) and then by delay
  const urgencyWeight = { Critical: 3, Medium: 2, Low: 1 };
  exceptions.sort((a, b) => {
    const weightDiff = urgencyWeight[b.urgency] - urgencyWeight[a.urgency];
    if (weightDiff !== 0) return weightDiff;
    return b.currentDelayHours - a.currentDelayHours;
  });

  return {
    simulatedCurrentTime: simulatedTime,
    totalArrivalsToday: todayArrivals.length,
    completedCheckIns,
    cancellations,
    pendingArrivals: pending.length,
    criticalPendingCount: exceptions.filter((e) => e.urgency === 'Critical').length,
    exceptions,
  };
}
