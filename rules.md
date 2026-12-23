# Engineering Constitution and Working Rules: Bharat Yatra / Trip Planner

## 0. Header
- **Target Audience:** Developers, Architects, QA Engineers, Security Reviewers, Product Managers, AI Agents
- **Authority:** [Project_overview&prompt.md](Project_overview&prompt.md) (TBD: file pending creation in repo)
- **Version:** 1.0.0
- **Last Updated:** 2026-12-22

---

## 1. Core Operating Principles

| Principle | Description |
| :--- | :--- |
| **Enterprise Discipline Over Rapid Hacks** | No major feature or architectural component is built without documented requirements, design, security review, acceptance criteria, and a comprehensive testing strategy. |
| **Never Invent Reality** | Never fabricate completed work, test results, integrations, credentials, government or temple affiliations, live crowd data, or deployment status. Unverified information must be explicitly labeled as such. |
| **National Architecture, Regional Pilot** | Pilot circuits (Mount Abu, Ambaji, and nearby Gujarat and Rajasthan routes) serve as the starting point, but data models, taxonomy, and APIs must support multi-state, pan-India expansion from day one without hard-coded state assumptions. |
| **Documentation-First Governance** | The `docs/` repository is a living deliverable. Specs, ADRs, schemas, and API contracts must be updated in the same pull request as the code they describe. |
| **Safety and Trust for Travelers** | Itineraries, distances, and timings must be sourced or clearly marked as estimates. Religious and heritage information must be sourced and attributed. |

---

## 2. Standard Task Lifecycle

```text
Inspect & Read ➔ Document & Design ➔ Validate & Secure ➔ Implement ➔ Test ➔ Log Rationale ➔ Commit Cleanly
```

### Rule 1: Read Constitution and Context
- **Action:** Read this file (`rules.md`), [Project_overview&prompt.md](Project_overview&prompt.md) (TBD), and relevant specifications before proposing or implementing any change.
- **Why:** Prevents regressions, preserves architectural consistency, and prevents violations of core principles.

### Rule 2: Documentation and ADR First
- **Action:** Prepare documentation and an Architecture Decision Record (ADR) prior to merging structural changes, adding new modules, writing database migrations, or integrating external APIs. Reference ADR paths (e.g., `docs/architecture/adr/` or `docs/04-architecture/architecture-decisions/` - TBD).
- **Why:** Ensures architectural changes are deliberate, peer-reviewed, and documented before execution.

### Rule 3: Security and Authorization
- **Action:** Enforce authorization strictly in trusted backend services and PostgreSQL Row-Level Security (RLS). Never expose service-role keys, admin secrets, or bypass tokens in the Flutter client bundle, web build, or application logs. Write positive, negative, and cross-user tests for every access-control rule.
- **Why:** Client-side checks are easily bypassed; data isolation and privacy rely on robust backend and database-level enforcement.

### Rule 4: Implementation Standards by Layer
- **Flutter:**
  - Structure code by feature-first architecture (`lib/features/`, `lib/core/`).
  - Maintain strict null safety, strongly typed models, and strict separation between presentation and business logic.
  - Every screen must explicitly handle all five UI states: **Loading**, **Content**, **Empty**, **Error**, and **Offline/Retry**.
- **Supabase / PostgreSQL:**
  - Changes must use version-controlled migrations only; manual production database changes are prohibited.
  - Enforce strict foreign key constraints and use PostGIS where geospatial computations are required.
  - Keep the data dictionary current with every schema modification.
- **AI and Integrations:**
  - Enforce strict input and output schema validation (e.g., Zod / JSON Schema).
  - All AI output is strictly a proposal—never a confirmed booking or final price.
  - Verified ground-truth data must be stored and displayed separately from AI estimates.
  - A deterministic non-AI fallback is mandatory for every AI-powered feature.
- **Why:** Guarantees predictable behavior, maintainable code, accurate data, and reliable user experience under failure conditions.

### Rule 5: Verification Gates
- **Action:** Run and pass all verification gates before marking any task as done:
  - `flutter analyze` with zero issues.
  - `flutter test` passing completely.
  - Migration validation, RLS policy tests, and API schema contract tests passing.
  - Zero release-blocking defects or unhandled runtime errors.
- **Why:** Prevents broken builds and security vulnerabilities from reaching upstream branches.

### Rule 6: Work Log Rationale Recording
- **Action:** Append an entry to [work_log_rationale.md](work_log_rationale.md) (TBD: file pending creation) for every completed task containing:
  1. Task/Feature
  2. Rationale
  3. Artifacts/Files Changed
  4. Verification/Test Evidence (exact commands and terminal outputs)
  5. Next Actions/Open Questions
  - *Note:* Entries are append-only; corrections require new entries.
- **Why:** Maintains an immutable audit trail of engineering decisions, verification proofs, and project progress.

### Rule 7: Clean Conventional Commits
- **Action:** Use Conventional Commits with standard types: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `perf`, `security`. Scope is required (e.g., `feat(itinerary): add Ambaji circuit schema`). One logical change per commit.
- **Why:** Enables clean git history, automated changelogs, and targeted code reviews.

---

## 3. Technology Stack and Coding Standards

| Layer | Standard | Constraints |
| :--- | :--- | :--- |
| **Client** | Flutter 3.x / Dart | Feature-first structure (`lib/features/`, `lib/core/`), strict null safety. |
| **State Management** | Riverpod | Compile-safe dependency injection and state isolation. |
| **Navigation** | GoRouter | Declarative routing with integrated auth and role guards. |
| **Backend** | Supabase / PostgreSQL | Row-Level Security (RLS) enabled on all non-public tables; version-controlled migrations. |
| **Geospatial** | PostGIS & validated routing provider | Canonical coordinate standards; structured geo-hierarchy (Country ➔ State ➔ District ➔ Circuit ➔ Site). |
| **AI Integration** | Server-side proxy / Edge Functions | Strict JSON schema validation; mandatory non-AI fallback; proposals only. |
| **Security** | OWASP Mobile & API Top 10 | Least privilege, zero client-exposed secrets, mandatory audit logs for admin actions. |
| **Localization** | Flutter intl / arb | Hindi and Gujarati/Rajasthani strings externalized from day one; RTL-ready layout (Language list TBD). |

---

## 4. Data, Privacy, and Compliance

*Note: The rules below represent baseline engineering controls. Formal legal review with qualified counsel is required.*

- **Data Classification:** Categorize all data into: Public Content, User Personal Data, Location Data, Payment Data (if any - TBD), and AI Prompt/Response Logs.
- **Location Minimization:** Collect only the minimum necessary location telemetry. Apply a defined retention period (TBD) and provide user-visible deletion controls.
- **Third-Party AI Protection:** Never transmit personal data to third-party AI providers without a documented decision and approval in `docs/`.
- **Statutory Compliance:** Use India's **Digital Personal Data Protection Act, 2023 (DPDPA)** as a primary compliance framework; confirm requirements with legal counsel without drawing independent legal conclusions.
- **Audit Logging:** Record immutable audit logs for all administrative actions, capturing actor, timestamp, and delta.

---

## 5. AI Agent Operating Rules

AI coding agents operating in this repository must strictly adhere to the following:

- **Consult Rules First:** Review this file and [Project_overview&prompt.md](Project_overview&prompt.md) (TBD) before acting.
- **Explicit Confirmation:** Always request approval before deleting files, modifying RLS policies, altering existing migrations, or adding external dependencies.
- **Honest Test Execution:** Never mark tests as passing without actually executing them. Always provide the exact command and full output as evidence.
- **Zero Secrets in Diffs:** Never commit API keys, secrets, or service credentials. If a secret appears in a diff, halt immediately and report it.
- **Atomic & Transparent Changes:** Prefer small, reviewable commits; state all assumptions explicitly.

---

## 6. Definition of Done

A task or feature is considered complete only when all the following conditions are met:

- [ ] Functional requirements and acceptance criteria are fully satisfied.
- [ ] UI states explicitly handle Loading, Content, Empty, Error, and Offline/Retry.
- [ ] Database migrations and Supabase RLS policies are written, tested, and committed.
- [ ] Positive, negative, and cross-user security access-control checks pass.
- [ ] Unit, widget, and integration tests pass completely.
- [ ] `flutter analyze` reports zero issues.
- [ ] Documentation, schemas, and ADRs are updated within the same pull request.
- [ ] Append-only entry is added to [work_log_rationale.md](work_log_rationale.md) (TBD) with real verification commands and outputs.

---

## 7. Review and Approval

- **General Pull Requests:** Require review and approval from at least one peer reviewer.
- **Sensitive Subsystems:** Changes touching authentication, RLS policies, AI prompts, payment processing, or personal data require sign-off from a designated Security Reviewer (Role: Security Engineer / Reviewer, Owner: TBD).
- **Rule Changes:** Revisions to `rules.md` must be made via a dedicated Pull Request that increments the version number and appends an entry to the Changelog below.

---

## 8. Open Items

| Item ID | Topic | Note / Required Action |
| :--- | :--- | :--- |
| **OI-001** | `Project_overview&prompt.md` | Authority file referenced in project specification is not yet present in repository root. |
| **OI-002** | `work_log_rationale.md` | Work log rationale file referenced in specification is not yet present in repository root. |
| **OI-003** | ADR Directory Path | Confirm whether ADRs reside under `docs/architecture/adr/` or `docs/04-architecture/architecture-decisions/`. |
| **OI-004** | Localization Languages | Finalize confirmed list of initial languages (Hindi, Gujarati, Rajasthani, English). |
| **OI-005** | Location Data Retention | Establish legal and operational retention period for traveler location telemetry. |
| **OI-006** | Payment Integration | Confirm whether payments are in scope for MVP and define PCI-DSS / RBI compliance requirements. |
| **OI-007** | Security Reviewer | Assign a designated individual or team owner for the Security Reviewer role. |

---

## Changelog
- **2026-12-22 (v1.0.0):** Initial creation of `rules.md` engineering constitution.
