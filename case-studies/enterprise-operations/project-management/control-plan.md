# Control Plan

| Control | Type | Frequency | Evidence |
|---------|------|-----------|----------|
| Tenant filter on retrieval | Preventive | Every query | E05 audit log |
| Gateway schema validation | Preventive | Every L3 payload | E12 receipts |
| Approval single-use | Detective | Per L4 execute | E14 immutability |
| Integration error budget | Detective | Daily | E01 dashboard |
| Corpus version lint | Preventive | Each publish | CI on fixtures |
| Marco max-autonomy flag | Preventive | Per environment | E16 config |
| QA rubric sample | Detective | Weekly pilot | E08 records |
| Evidence register accuracy | Administrative | Per release | evidence.json review |

Non-production portfolio: controls documented; automated enforcement Pending in code.