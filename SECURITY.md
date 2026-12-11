# Security Policy

## Supported Versions

| Version | Supported |
|---------|-----------|
| Latest (`main`) | ✅ Yes |
| All prior commits | ❌ No — upgrade to latest |

---

## 1. Project Security Posture

OpenscienceAI is a **static, client-side portfolio application**. It has no backend server, no database connections, no authentication system, and no production API integrations. All data is synthetic and generated deterministically with PRNG Seed 42.

**Effective attack surface:** Minimal. The application is a React/TypeScript SPA that renders static synthetic data.

---

## 2. Reporting a Vulnerability

If you discover a security vulnerability, **do not open a public GitHub issue.**

Please report vulnerabilities privately:

1. Go to the **GitHub Security Advisories** page for this repository.
2. Click **"Report a vulnerability"**.
3. Provide a clear description, reproduction steps, and impact assessment.

We will acknowledge receipt within **72 hours** and provide a status update within **7 days**.

Do not disclose vulnerabilities publicly until a fix is in place and a coordinated disclosure date is agreed upon.

---

## 3. Anonymization and Confidentiality Policy

This repository enforces strict anonymization of all hospitality industry source material:

| Protected Category | Policy |
|-------------------|--------|
| Hotel/property names | Never committed — anonymized in all sources |
| Corporate entity names | Never committed |
| Staff or guest names | Never committed — all names are synthetic |
| Room numbers or physical layouts | Never committed |
| Internal API endpoints | Never committed |
| Payment terminal identifiers | Never committed |
| Live operational exports | Never committed |
| Credentials or API keys | Never committed — `.env.example` only |

If you identify content that may contain real identifying information that has been accidentally committed, please report it via the vulnerability process above.

---

## 4. Dependency Security

Dependencies are managed via `npm` and declared in `package.json`.

To audit for known vulnerabilities:

```bash
npm audit
```

We aim to resolve `high` and `critical` severity advisories promptly. `moderate` and `low` advisories are tracked and addressed when feasible.

---

## 5. GitHub Actions CI Security

The CI pipeline (`.github/workflows/ci.yml`) operates with least-privilege permissions:

- `contents: read` — Read-only access to repository content.
- No secrets stored in repository (no API keys, tokens, or credentials).
- No external network calls at test or build time.
- `npm audit` runs as part of CI.

---

## 6. Pre-Publication Readiness Checklist

Before any public release of this repository, the following checks must pass:

- [ ] `npm test` — all tests green.
- [ ] `npm run build` — TypeScript compilation clean, no errors.
- [ ] `npm audit` — no high or critical vulnerabilities.
- [ ] Git history reviewed for accidentally committed credentials (use `git log -p | grep -i "password\|secret\|token\|key\|api_key"` as a starting scan — not exhaustive).
- [ ] All case study content verified as anonymized.
- [ ] No unrelated external or proprietary project content, credentials, or endpoints present.
- [ ] No real hotel names, corporate entities, staff names, or internal endpoints.
- [ ] `.env.example` contains only placeholder values.
- [ ] `dist/` directory is excluded from the repository (see `.gitignore`).
- [ ] No `node_modules/` committed.
- [ ] Repository visibility confirmed as **Private** until explicit public release authorization.

> ⚠️ **Passing a regex scan does not prove complete anonymization.** Manual review by the portfolio owner is required before public release.

---

## 7. Known Limitations

- This is a **demonstration prototype**, not a production system.
- No penetration testing has been formally commissioned.
- The STRIDE threat model and GDPR Article 25 assessment in `docs/security/` are documentation artefacts applied to the *reference architecture design*, not a production deployment.

