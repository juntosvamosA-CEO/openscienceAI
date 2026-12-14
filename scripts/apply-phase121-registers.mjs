#!/usr/bin/env node
/**
 * Retired. Phase 12.1 register mutation must not run again.
 *
 * This utility rewrote publication-rights, licensing, and candidate registers
 * from scripts/lib/phase121-registers.mjs. Those values are the Phase 12.1
 * snapshot, including the pre-authorization release boundary. Re-applying them
 * would overwrite current owner decisions and inventory policy.
 *
 * The historical snapshot remains in scripts/lib/phase121-registers.mjs for
 * inspection. The authoritative records are the JSON files under
 * docs/publication/phase-12/.
 */
console.error(
  'apply-phase121-registers.mjs is retired. It no longer writes governance records. Edit docs/publication/phase-12/ directly and regenerate the inventory with npm run generate:publication-inventory.',
);
process.exit(1);
