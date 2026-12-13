# FoodOps Executive Presentation



---

# Slide 1: Vision & maturity

**Status:** Sanitized executive presentation (SRC-FOPS-001). No client identity.

## Narrative
FoodOps 365 is a local synthetic reference for perform→record→detect→assign→resolve→learn. Microsoft is proposed, not deployed.

## Diagram
```mermaid
flowchart LR
  vision[Vision] --> ref[LocalReference]
  ref --> pilot[PilotGates]
  pilot --> prod[ProductionPending]
```

## Speaker notes
Distinguish reference implementation from production Microsoft deployment. Do not present adapters as live integrations.



---

# Slide 2: Operational problem

**Status:** Sanitized executive presentation (SRC-FOPS-001). No client identity.

## Narrative
Fragmented F&B recording across stock, POS, supplier documents and breakfast planning creates exception lag. Qualitative immersion informs scope; metrics remain Pending until measured.

## Diagram
```mermaid
flowchart TD
  frag[FragmentedTools] --> lag[ExceptionLag]
  lag --> risk[WeakProvenance]
```

## Speaker notes
Distinguish reference implementation from production Microsoft deployment. Do not present adapters as live integrations.



---

# Slide 3: Business objectives

**Status:** Sanitized executive presentation (SRC-FOPS-001). No client identity.

## Narrative
Correct recording, owned exceptions, three-way match discipline, breakfast suggestions with human approval — without replacing PMS/POS/accounting authority.

## Diagram
```mermaid
flowchart LR
  obj[Objectives] --> rec[RecordCorrectly]
  obj --> exc[OwnExceptions]
  obj --> match[MatchDocuments]
```

## Speaker notes
Distinguish reference implementation from production Microsoft deployment. Do not present adapters as live integrations.



---

# Slide 4: Architecture overview

**Status:** Sanitized executive presentation (SRC-FOPS-001). No client identity.

## Narrative
React workbench + pure domain commands simulate transactional semantics. Synthetic adapters stand in for PMS/POS/documents.

## Diagram
```mermaid
flowchart TB
  ui[WorkbenchF01-F14] --> cmd[DomainCommands]
  cmd --> store[LocalSnapshot]
  adapt[SyntheticAdapters] --> cmd
```

## Speaker notes
Distinguish reference implementation from production Microsoft deployment. Do not present adapters as live integrations.



---

# Slide 5: Master data & recipes

**Status:** Sanitized executive presentation (SRC-FOPS-001). No client identity.

## Narrative
Products, packs, MOQ, price history, versioned recipes and effective-dated POS mappings; deactivate instead of hard-delete.

## Diagram
```mermaid
flowchart LR
  prod[Products] --> pack[SupplierPacks]
  recipe[RecipeVersions] --> map[POSMappings]
```

## Speaker notes
Distinguish reference implementation from production Microsoft deployment. Do not present adapters as live integrations.



---

# Slide 6: Purchasing & receiving

**Status:** Sanitized executive presentation (SRC-FOPS-001). No client identity.

## Narrative
Multi-line PO with supplier selection → approve → simulate send → cumulative partial receive with mismatch exceptions.

## Diagram
```mermaid
flowchart LR
  po[MultiLinePO] --> appr[Approve]
  appr --> recv[PartialReceive]
  recv --> exc[MismatchException]
```

## Speaker notes
Distinguish reference implementation from production Microsoft deployment. Do not present adapters as live integrations.



---

# Slide 7: Invoice capture & match

**Status:** Sanitized executive presentation (SRC-FOPS-001). No client identity.

## Narrative
Select PO and receipt, edit extracted lines, three-way match, finance approve simulation — never payment.

## Diagram
```mermaid
flowchart TD
  doc[Document] --> edit[EditFields]
  edit --> match[ThreeWayMatch]
  match --> fin[FinanceApproveSim]
```

## Speaker notes
Distinguish reference implementation from production Microsoft deployment. Do not present adapters as live integrations.



---

# Slide 8: Stock & POS consumption

**Status:** Sanitized executive presentation (SRC-FOPS-001). No client identity.

## Narrative
Append-only ledger; paired transfers; theoretical consumption with cancel compensation; theoretical ≠ physical.

## Diagram
```mermaid
flowchart LR
  sale[POSSale] --> theo[TheoreticalUse]
  cancel[Cancel] --> rev[Compensation]
```

## Speaker notes
Distinguish reference implementation from production Microsoft deployment. Do not present adapters as live integrations.



---

# Slide 9: Breakfast demand

**Status:** Sanitized executive presentation (SRC-FOPS-001). No client identity.

## Narrative
Versioned standards + service date + covers → need − on-hand − inbound outstanding → pack suggestions → human draft PO.

## Diagram
```mermaid
flowchart TD
  covers[Covers] --> need[IngredientNeed]
  need --> sugg[Suggestions]
  sugg --> draft[HumanDraftPO]
```

## Speaker notes
Distinguish reference implementation from production Microsoft deployment. Do not present adapters as live integrations.



---

# Slide 10: Exceptions & control

**Status:** Sanitized executive presentation (SRC-FOPS-001). No client identity.

## Narrative
Owned exceptions with evidence, escalation and reopen; closure ratio is a proxy, not timed SLA.

## Diagram
```mermaid
stateDiagram-v2
  [*] --> OPEN
  OPEN --> ACKNOWLEDGED
  ACKNOWLEDGED --> RESOLVED
  RESOLVED --> CLOSED
```

## Speaker notes
Distinguish reference implementation from production Microsoft deployment. Do not present adapters as live integrations.



---

# Slide 11: Governance & security

**Status:** Sanitized executive presentation (SRC-FOPS-001). No client identity.

## Narrative
Simulated browser roles; private repo; no credentials; audit trail for reference actions.

## Diagram
```mermaid
flowchart LR
  role[SimulatedRole] --> cmd[CommandAuthZ]
  cmd --> audit[AuditTrail]
```

## Speaker notes
Distinguish reference implementation from production Microsoft deployment. Do not present adapters as live integrations.



---

# Slide 12: Pilot strategy & gates

**Status:** Sanitized executive presentation (SRC-FOPS-001). No client identity.

## Narrative
Gates 0–6 from discovery to single-property acceptance. Scale only after verified benefit. No fabricated ROI.

## Diagram
```mermaid
flowchart LR
  g0[Gate0] --> g3[Gate3]
  g3 --> g6[Gate6]
  g6 --> scale[ScaleDecision]
```

## Speaker notes
Distinguish reference implementation from production Microsoft deployment. Do not present adapters as live integrations.
