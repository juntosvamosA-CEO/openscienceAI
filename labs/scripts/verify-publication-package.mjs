#!/usr/bin/env node
/**
 * Fail-closed publication package validator (Phase 12.1).
 */
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validatePublicationPackage } from './lib/publication-validation.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const result = validatePublicationPackage(root);

if (!result.ok) {
  for (const err of result.errors) console.error(`FAIL: ${err}`);
  console.error('Publication package validation failed.');
  process.exit(1);
}

console.log('Publication package validation passed (fail-closed; CLEARED-only inventory).');
console.log(
  `Artifacts: ${result.stats.artifacts}; CLEARED=${result.stats.CLEARED}; PENDING=${result.stats.PENDING}; REWRITE_REQUIRED=${result.stats.REWRITE_REQUIRED}; EXCLUDED=${result.stats.EXCLUDED}; THIRD_PARTY=${result.stats.THIRD_PARTY}; inventoryFiles=${result.stats.inventoryFiles}; overlaps=${result.stats.overlaps}`,
);
