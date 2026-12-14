# Experimental Protocol — Client Helix Hub Pilot Measurement

| Field | Value |
|-------|--------|
| **Document ID** | HUB-VAL-002 |
| **Version** | 1.0 |
| **Date** | 2026-12-14 |
| **Aligned with** | Open Science lifecycle — hypotheses before verified results |

---

## 1. Research questions

| ID | Question | Hypothesis (not fact) |
|----|----------|----------------------|
| RQ-01 | Does hub lead routing reduce time-to-first-contact? | Median contact time drops from multi-day to &lt; 4 business hours |
| RQ-02 | Does automated KPI roll-up reduce coordinator effort? | After authorized time study, compare measured baseline hours to post-automation review time (historical draft ~6–8 h is **hypothesis only**) |
| RQ-03 | Do reconciliation exceptions decrease after keyed imports? | Exception rate &lt; 5% of order rows |
| RQ-04 | Does AppSheet reduce concurrent write conflicts vs direct Sheet edits? | Conflict events &lt; 2/week in pilot |

**Baseline measurements for RQ-01 and RQ-02 are Pending** — discovery workshop and time-motion not completed.

---

## 2. Study design

| Element | Design |
|---------|--------|
| Type | Before/after pilot with A/B avoided (ethical/practical) |
| Duration | 8 weeks post go-live minimum |
| Population | Sales (n≈3), Ops coordinators (n≈2) — synthetic team sizes |
| Unit of analysis | Lead events, weekly reporting sessions |
| Confounders | Seasonality, campaign spend spikes, staffing |

---

## 3. Variables

| Variable | Operationalization | Source |
|----------|-------------------|--------|
| Lead response time | `first_contact_at` − `submitted_at` | Leads table |
| Reporting minutes | Self-log + optional screen timelapse | Coordinator diary |
| Import reliability | SUCCESS / total imports | Import logs |
| Adoption | Hub leads / total leads | Hub vs legacy audit |

---

## 4. Protocol steps

1. **Pre-phase (Pending):** Collect 2-week as-is baseline for RQ-01, RQ-02.  
2. **Instrument:** Ensure timestamps immutable via Script on create.  
3. **Pilot week 0:** Training complete; shadow Sheets declared read-only.  
4. **Weeks 1–8:** Weekly metrics pull; no mid-pilot KPI definition changes (change control).  
5. **Analysis:** Median and interquartile range; not mean-only (outlier-sensitive).  
6. **Classification:** Results recorded as **Tested** only if protocol followed; else **Pending**.

---

## 5. Stopping rules

| Condition | Action |
|-----------|--------|
| S1 privacy incident | Halt outreach automation; root-cause |
| Import failure &gt; 50% for 3 days | Pause go-live expansion |
| Sales abandons AppSheet (&lt; 50% hub leads week 4) | UX remediation sprint |

---

## 6. Limitations

- No randomized control — causal claims weak.  
- Self-reported time has bias.  
- Portfolio repository will not contain Client Helix production metrics.

---

## 7. Outputs

| Output | Location |
|--------|----------|
| Pilot results memo | Client Helix Drive + update [`../results/results-and-limitations.md`](../results/results-and-limitations.md) |
| Evidence register updates | [`../results/evidence.json`](../results/evidence.json) — careful classification |

---

## 8. References

- [`test-plan.md`](test-plan.md) · [`../project-management/change-adoption.md`](../project-management/change-adoption.md)