# Security & Privacy

**Scope:** Target enterprise pattern + portfolio synthetic demo constraints.

---

## Security themes

| Theme | TARGET control | Portfolio |
|-------|----------------|-----------|
| Identity | Cloud Identity SSO | Simulated roles in fixtures |
| Perimeter | VPC-SC around BQ, buckets, Run | Documented only |
| API abuse | Apigee quotas, OAuth scopes | E11 mocks |
| Secrets | Secret Manager rotation | No real secrets in repo |
| Audit | Immutable approval + gateway logs | E14 event schema |

---

## Privacy themes

- Minimize fields in `OperationalEvent` payloads.  
- SDP classification for transcripts (**TARGET**) before analytics.  
- No biometric or keystroke surveillance in design.  
- Workforce analytics aggregate at queue level in external comms (see responsible-AI).

---

## Data residency

Production residency is **client contract dependent** — not specified in synthetic case study.

Gap: GAP-EO-003 legal review before real interaction logging.