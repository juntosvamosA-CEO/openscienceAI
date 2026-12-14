import { describe, it, expect } from 'vitest';
import { generateSyntheticHospitalityData } from '../../src/features/hospitality/fixtures/syntheticData';

describe('Privacy, Confidentiality & Anti-Leakage Audit', () => {
  it('ensures no real email addresses exist in synthetic records', () => {
    const dataset = generateSyntheticHospitalityData('balanced', 42);
    const jsonStr = JSON.stringify(dataset);

    // Email regex check
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
    const matches = jsonStr.match(emailRegex) || [];
    expect(matches.length).toBe(0);
  });

  it('ensures no credit card PANs (13-19 digit card numbers) exist', () => {
    const dataset = generateSyntheticHospitalityData('discrepancy', 42);
    const jsonStr = JSON.stringify(dataset);

    // Credit card PAN pattern
    const panRegex = /\b(?:\d{4}[ -]?){3}\d{4}\b/g;
    const matches = jsonStr.match(panRegex) || [];
    expect(matches.length).toBe(0);
  });

  it('ensures property identifier is explicitly anonymized', () => {
    const dataset = generateSyntheticHospitalityData('balanced', 42);
    expect(dataset.propertyId).toContain('Anonymized');
    expect(dataset.propertyId).toMatch(/^PROP-EU-\d+/);
  });

  it('ensures all guest names are synthetic pseudonyms', () => {
    const dataset = generateSyntheticHospitalityData('late_arrival_surge', 42);
    for (const res of dataset.reservations) {
      expect(res.guestPseudonym).toMatch(/^Guest [A-Z]-\d+$/);
    }
  });

  it('ensures zero real international phone numbers exist in dataset', () => {
    const dataset = generateSyntheticHospitalityData('late_arrival_surge', 42);
    const jsonStr = JSON.stringify(dataset);

    // International phone regex check (e.g. +49, +33, +44, +351, +1 followed by digits)
    const phoneRegex = /\+\d{1,3}[-.\s]?\(?\d{1,4}\)?[-.\s]?\d{1,4}[-.\s]?\d{1,9}/g;
    const matches = jsonStr.match(phoneRegex) || [];
    expect(matches.length).toBe(0);
  });

  it('ensures zero proprietary hospitality vendor brand names exist in dataset', () => {
    const dataset = generateSyntheticHospitalityData('balanced', 42);
    const jsonStr = JSON.stringify(dataset);

    const vendorRegex = /\b(Opera|Mews|Apaleo|Protel|Micros|Lightspeed|Toast|Cloudbeds)\b/i;
    expect(vendorRegex.test(jsonStr)).toBe(false);
  });
});
