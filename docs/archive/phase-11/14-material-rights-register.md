# Material-Level Publication Rights Register — Phase 11.1

**Disclaimer:** Compliance analysis for portfolio governance. **Not a legal opinion.** Repository ownership ≠ copyright ownership. Anonymization ≠ publication rights.

**Maps to:** P0-IP-001, P0-IP-002

---

## Classification key

| Code | Meaning |
|------|---------|
| **IA** | Independently authored; eligible for owner clearance |
| **GPK** | General professional knowledge |
| **3P** | Third-party material needing permission/attribution |
| **EMP** | Employment-derived; further review required |
| **CON** | Consulting-derived; further review required |
| **EXCL** | Restricted / exclude from publication |

---

## Artifact classes (portfolio-wide)

| Artifact class | Paths (representative) | Class | Notes |
|----------------|------------------------|-------|-------|
| Reference software (engines, workbenches, tests, scripts) | `src/`, `tests/`, `e2e/`, `scripts/` | **IA** (pending owner clearance) | Independently developed in this repo; still needs owner license decision |
| Governance / methodology docs | `docs/governance/`, `docs/methodology/`, ADRs | **IA** | Portfolio-authored |
| Synthetic datasets / generators | fixtures, Hub `data/synthetic/`, SEED=42 | **IA** (data) | Prefer CC0 if cleared; no real client extracts |
| Vendor TARGET mappings / citations | architecture docs linking Google/Microsoft/etc. | **3P** + **GPK** | Cite; do not relicense vendor docs |
| Immersion narratives (hospitality/warehouse) | case-study READMEs, discovery reports | **EMP** | Withhold or reconstruct until clearance |
| FoodOps planning reconstructions | SRC-FOPS-001…003 derivatives | **EMP** / uncertain | Sanitized ≠ cleared |
| Enterprise July 2026 blueprint reconstruction | `research/strategic-blueprint.md` et al. | **EMP** / uncertain | Explicitly not corporate-approved; rights still open |
| Hub Client Helix consulting design | Hub documents, architecture | **CON** | No SOW/authorization letter in repo |
| Internal audit / restricted findings | `docs/archive/phase-11/restricted/` | **EXCL** | Local-only sensitive companion |
| Historical Git author/org metadata | `.git` / GitHub | **EXCL** from public flip of *this* history | Drive P0-CONF-001 hosting strategy |
| Unrelated proprietary project references | (none imported by policy) | **EXCL** | AGENTS.md §2.2 |

---

## Per case study — high-risk surfaces

| Case study | High-risk material | Class | Proposed treatment if rights unproven |
|------------|--------------------|-------|----------------------------------------|
| Hospitality | Closing immersion narrative; FoodOps SRC derivatives | EMP | Withhold narrative pack **or** independently rewrite discovery abstract |
| FoodOps | Presentation/playbook/PM reconstructions | EMP | Publish only independently rewritten abstracts + reference code |
| Warehouse | Field immersion / trainer-reported productivity context | EMP / User-Reported | Keep anti-claims; withhold identifiable immersion detail |
| Enterprise | Strategic blueprint reconstruction | EMP / uncertain | Label TARGET architecture as independent research; withhold “historical proposal” text if contested |
| Hub | Client Helix consulting spine | CON | Withhold client-facing design narrative; keep synthetic reference logic |

---

## Owner decisions (required)

1. **Clear / withhold / rewrite** each EMP/CON narrative class above.  
2. Confirm **IA** reference code + synthetic data may be published under chosen licenses.  
3. Confirm **3P** citation posture for vendor TARGET docs.

Until decisions are recorded, **publication remains blocked** (P0-IP-001 / P0-IP-002).
