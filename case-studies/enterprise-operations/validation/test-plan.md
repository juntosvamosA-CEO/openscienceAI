# Test Plan

**Status:** Phase 9.1 — implemented Vitest suites under `tests/features/enterprise-operations` plus Playwright `e2e/enterprise-workflows.spec.ts`.

---

## Suites (planned)

| Suite | Focus | Priority |
|-------|-------|----------|
| `tenancy.test.ts` | TISO-01..03 | P0 |
| `autonomy.test.ts` | L4 single-use, max cap | P0 |
| `gateway.test.ts` | Schema validation, denylist | P0 |
| `knowledge.test.ts` | Citation version match | P1 |
| `events.test.ts` | Envelope required fields | P1 |
| `acceptance.test.ts` | End-to-end golden paths | P1 |

---

## CI expectations (when implemented)

```bash
npm test -- tests/features/enterprise
npm run build
```

Per AGENTS.md pre-commit checklist.

---

## Non-goals

- Live CRM integration tests in public CI.  
- Load tests against real CCAI tenants.