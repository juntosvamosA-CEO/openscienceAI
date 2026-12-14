# Publication Risk Register — Phase 11 / 11.1

> **Phase 12 status update:** Decision tracking for publication risks continues in [`docs/publication/phase-12/09-publication-risk-register.md`](../../publication/phase-12/09-publication-risk-register.md). This Phase 11 file remains the audit-era baseline.

**Severity:** P0 must-fix before public · P1 high · P2 medium · P3 low  
**Rule:** Do **not** declare READY while unresolved **P0** remain.

---

## P0 — Publication blockers (owner decisions)

| ID | Artifact | Evidence | Risk | Recommended correction | Decision-maker | Acceptance criterion | Status |
|----|----------|----------|------|------------------------|----------------|----------------------|--------|
| P0-IP-001 | Immersion / consulting narratives | [14-material-rights-register.md](14-material-rights-register.md) | Publishing EMP/CON content without rights decision | Clear, withhold, or independently rewrite | Portfolio owner | Written go/no-go per class | **OPEN** |
| P0-IP-002 | Reference code + synthetic data | [15-proposed-licensing-architecture.md](15-proposed-licensing-architecture.md) | Public reuse without license / rights clarity | Authorize Apache-2.0 / CC-BY-4.0 / CC0-1.0 (or alternate) then apply | Portfolio owner | SPDX present + owner ack | **OPEN** |
| P0-CONF-001 | Git/GitHub author & org metadata | [16-public-repository-strategy.md](16-public-repository-strategy.md) | Public flip of *this* history exposes linkage | Fresh neutral public repo + allowlist export | Portfolio owner | Documented hosting plan | **OPEN** |

---

## P1

| ID | Artifact | Evidence | Risk | Recommended correction | Decision-maker | Acceptance | Status |
|----|----------|----------|------|------------------------|----------------|------------|--------|
| P1-EVID-001 | FOPS-009 / taxonomy | Reclassification log | Claim inflation | Qualify claims; align GOV-005 | Maintainer | Updated JSON | **RESOLVED** (Phase 11.1) |
| P1-DOC-001 | FoodOps naming | [13-foodops-naming-proposal.md](13-foodops-naming-proposal.md) | Trademark/working-title risk | Approve public name | Owner | Naming decision recorded | **OPEN** (proposal ready) |
| P1-FID-001 | SRC-* originals absent | [12-historical-fidelity-review.md](12-historical-fidelity-review.md) | Cannot certify line-level fidelity | Accept sanitized derivatives as portfolio truth | Owner | Acceptance note | **OPEN** (may accept) |

---

## P2

| ID | Artifact | Evidence | Risk | Correction | Status |
|----|----------|----------|------|------------|--------|
| P2-CONF-001 | Phase 5 file:// paths | Confidentiality audit | Username leakage | Relative links | **FIXED** |
| P2-NAV-001 | README Hub nav | Docs audit | Incomplete GitHub navigation | Hub blueprint + exports | **FIXED** |
| P2-EVID-IDX | WH/EO/master indexes | Evidence audit | Misleading human indexes | Regenerated | **FIXED** |
| P2-NARR-001 | “Immutable audit” prose | Evidence audit | Overclaim | Qualified narratives + evidence | **RESOLVED** (Phase 11.1) |
| P2-PDF-001 | Enterprise PDF vs MD | Docs audit | Export lag | Regen enterprise PDFs | **RESOLVED** (Phase 11.1 export) |
| P2-CHK-001 | Publication checklist | securityData | Premature verified flags | Gated items set false | **FIXED** |

---

## P3

| ID | Finding | Status |
|----|---------|--------|
| P3-HUB-EMAIL | `@trade.example` | **FIXED** |
| P3-PDF-META | Generic PDF titles / untagged | OPEN (non-blocking) |
| P3-LINT | Oxlint purity warnings | OPEN (non-blocking) |
| P3-VENDOR-LINKS | Full live vendor URL crawl | OPEN (spot-check / README path check in 11.1) |

---

## Counts (unresolved after Phase 11.1 technical work)

| Severity | Open | Notes |
|----------|------|-------|
| **P0** | **3** | Owner legal/licensing/hosting only |
| **P1** | **2** | Naming + fidelity acceptance |
| **P2** | **0** technical | PDF status depends on regen verification |
| **P3** | **3** | Non-blocking |
