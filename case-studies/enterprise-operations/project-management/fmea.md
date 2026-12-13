# FMEA — Enterprise Operations Intelligence

| ID | Failure mode | Effect | S | O | D | RPN | Controls |
|----|--------------|--------|---|---|---|-----|----------|
| F-EO-01 | Cross-tenant retrieval | Wrong client policy applied | 10 | 3 | 4 | 120 | Corpus partition; TISO tests |
| F-EO-02 | L4 executed without approval | Unauthorized SoR change | 10 | 2 | 3 | 60 | Single-use token; fail closed |
| F-EO-03 | Stale article version cited | Customer mis-advised | 8 | 5 | 5 | 200 | Version metadata; QA sample |
| F-EO-04 | PII in analytics lake | Regulatory breach | 10 | 3 | 4 | 120 | SDP TARGET; minimization |
| F-EO-05 | Integration storm on outage | Agent desktop blank | 6 | 4 | 4 | 96 | Cached context TTL; degrade L1 |
| F-EO-06 | Model hallucination unflagged | Trust erosion | 7 | 4 | 5 | 140 | grounding_status blocked |
| F-EO-07 | Approval queue timeout | Stuck work items | 5 | 5 | 3 | 75 | Escalation to coach |
| F-EO-08 | Shared service account | Credential blast radius | 9 | 2 | 3 | 54 | Per-tenant SAs TARGET |

**Scale:** S/O/D 1–10 (not calibrated to production data). RPN = S×O×D for prioritization workshops only.