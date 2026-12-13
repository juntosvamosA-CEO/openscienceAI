# DMAIC Plan — FoodOps 365

> **Document ID:** FOPS-DOC-RES-003 · **Version:** 1.1 · **Date:** 2026-12-13  
> **Execution mode:** Methodology-aligned practice (retrospective structure over immersion) + Formally Executed lab controls

---

## Define

Problem: F&B recording fragmentation and exception lag. Scope: F01–F14 reference modules. Out of scope: live tenant, guest invoicing, parking, housekeeping.

## Measure

| Measure | Lab | Field |
|---------|-----|-------|
| Invariant violations | Vitest counts | Pending |
| E2E PO→receive→exception path | Playwright | Pending on property |
| Exception aging | Synthetic queues | Pending |
| Breakfast suggestion vs covers | Synthetic | Pending waste study |

## Analyze

Root themes: missing atomicity, weak ownership, stale planning inputs, integration lag. Tools: SIPOC, as-is/to-be, exception state machine ([`../processes/`](../processes/)).

## Improve

Reference implementation of governed recording loops; Microsoft TARGET mapping for production path ([`../implementation/microsoft-mapping.md`](../implementation/microsoft-mapping.md)).

## Control

Pilot gates ([`../validation/pilot-gates.md`](../validation/pilot-gates.md)), UAT pack, evidence classification discipline (GOV-006). Production control plan remains Pending.
