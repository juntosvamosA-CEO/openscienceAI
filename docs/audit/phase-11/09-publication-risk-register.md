# Publication Risk Register — Phase 11

**Severity:** P0 must-fix before public · P1 high · P2 medium · P3 low  
**Rule:** Do **not** declare READY while unresolved **P0** remain.

---

## P0 — Publication blockers

| ID | Artifact | Evidence | Risk | Recommended correction | Decision-maker | Acceptance criterion | Status |
|----|----------|----------|------|------------------------|----------------|----------------------|--------|
| P0-IP-001 | Immersion narratives (Hospitality/Warehouse/Hub/Enterprise) | IP register; no clearance docs in tree | Publishing employment/consulting-derived content without rights decision | Record owner authorization or withhold narratives | Portfolio owner | Written go/no-go | **OPEN** |
| P0-IP-002 | Reference code + synthetic data | No LICENSE; private repo | Public reuse without license / rights clarity | Choose and apply license **after** authorization | Portfolio owner | SPDX license present + owner ack | **OPEN** |
| P0-CONF-001 | Git/GitHub author & org metadata | H-P2-001…003 | Public flip exposes personal/org linkage | Fresh neutral public repo **or** explicit acceptance of metadata | Portfolio owner | Documented hosting plan | **OPEN** |

---

## P1

| ID | Artifact | Evidence | Risk | Recommended correction | Decision-maker | Acceptance | Status |
|----|----------|----------|------|------------------------|----------------|------------|--------|
| P1-EVID-001 | FOPS-009 / taxonomy `testedInCi` | Evidence audit | Mild claim inflation / ambiguous categories | Qualify claims or extend tests; clarify taxonomy | Owner + maintainer | Updated JSON **after** explicit decision | **OPEN** |
| P1-DOC-001 | FoodOps naming | foodops README | Trademark/working-title risk | Approve public name | Owner | Naming decision recorded | **OPEN** |
| P1-FID-001 | SRC-* originals absent | Provenance audits | Cannot certify line-level fidelity to originals | Accept sanitized derivatives as portfolio truth | Owner | Acceptance note | **OPEN** (may accept) |

---

## P2

| ID | Artifact | Evidence | Risk | Correction | Status |
|----|----------|----------|------|------------|--------|
| P2-CONF-001 | Phase 5 file:// paths | Confidentiality audit | Username leakage | Relative links | **FIXED** |
| P2-NAV-001 | README Hub nav | Docs audit | Incomplete GitHub navigation | Hub blueprint + exports | **FIXED** |
| P2-EVID-IDX | WH/EO/master indexes | Evidence audit | Misleading human indexes | Regenerated / completed | **FIXED** |
| P2-NARR-001 | “Immutable audit” prose | Evidence audit | Overclaim | Qualify narratives | **OPEN** |
| P2-PDF-001 | Enterprise PDF vs MD R3 | Docs audit | Export lag | Regen enterprise PDFs when convenient | **OPEN** |
| P2-CHK-001 | Publication checklist | securityData | Premature verified flags | Gated items set false | **FIXED** |

---

## P3

| ID | Finding | Status |
|----|---------|--------|
| P3-HUB-EMAIL | `@trade.example` | **FIXED** |
| P3-PDF-META | Generic PDF titles / untagged | OPEN (non-blocking) |
| P3-LINT | Oxlint purity warnings | OPEN (non-blocking) |
| P3-VENDOR-LINKS | Full live vendor URL crawl | OPEN (spot-check only) |

---

## Counts (unresolved)

| Severity | Open |
|----------|------|
| **P0** | **3** |
| **P1** | **3** |
| **P2** | **2** (narrative + PDF regen) |
| **P3** | **3** |
