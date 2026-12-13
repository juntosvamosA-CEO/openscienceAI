/**
 * Synthetic adapters — interfaces mirroring proposed PMS/POS/document/notification channels.
 * No real network calls. Not vendor payloads.
 */

export interface PmsCoverAggregateRequest {
  propertyId: string;
  businessDate: string;
  service: 'breakfast';
}

export interface SyntheticPmsAdapter {
  fetchBreakfastCovers(req: PmsCoverAggregateRequest): {
    adultCovers: number;
    childCovers: number;
    source: 'pms_aggregate';
    generatedAtUtc: string;
  };
}

export interface SyntheticPosAdapter {
  listShiftEvents(businessDate: string): Array<Record<string, unknown>>;
}

export function createSyntheticPmsAdapter(seed = 42): SyntheticPmsAdapter {
  return {
    fetchBreakfastCovers(req) {
      // Deterministic synthetic aggregate — not a live PMS response
      const base = 30 + (seed % 17);
      return {
        adultCovers: base,
        childCovers: Math.floor(base / 4),
        source: 'pms_aggregate',
        generatedAtUtc: `${req.businessDate}T06:00:00.000Z`,
      };
    },
  };
}

export function createSyntheticPosAdapter(): SyntheticPosAdapter {
  return {
    listShiftEvents(businessDate) {
      return [
        {
          type: 'item_booked',
          externalId: `POS-${businessDate}-001`,
          posItemExternalId: 'POS-EXT-BF-01',
        },
      ];
    },
  };
}

export const ADAPTER_DISCLAIMER =
  'Synthetic reference adapters only. Not live PMS/POS/SharePoint/Teams connectors.';
