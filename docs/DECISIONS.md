# KCIP Architecture Decision Records (ADR)

<div align="center">

# 🏛️ Karnataka Crime Intelligence Platform

## Architecture Decision Records

**Repository:** KCIP

**Status:** Active

**Version:** 1.0

</div>

---

# Purpose

This document records significant architectural and engineering decisions made during the development of KCIP.

Unlike implementation documentation, ADRs explain **why** a decision was made, **which alternatives were evaluated**, and **what consequences the decision introduces**.

Every major architectural change should result in a new ADR.

ADRs are immutable.

If a decision changes later, create a new ADR referencing the old one instead of modifying history.

---

# ADR Template

```markdown
# ADR-XXX

## Status

Accepted / Proposed / Superseded / Deprecated

---

## Date

YYYY-MM-DD

---

## Context

What problem are we trying to solve?

---

## Decision

Describe the chosen solution.

---

## Alternatives Considered

1.
2.
3.

---

## Rationale

Why was this option selected?

---

## Consequences

Advantages

-

Trade-offs

-

Risks

-

---

## Related Documents

README.md

TRACKER.md

PROGRESS.md
```

---

# ADR-001

## Status

Accepted

## Date

2026-07-20

## Title

Adopt a Modular Monolith Architecture

---

## Context

KCIP must be developed rapidly for the Datathon while remaining extensible enough to evolve into a production-grade crime intelligence platform.

---

## Decision

Adopt an enterprise modular monolith architecture with strict module boundaries.

---

## Alternatives Considered

### Microservices

Pros

- Independent deployment
- Independent scaling

Cons

- Operational complexity
- Distributed debugging
- Excessive overhead for current project size

---

### Traditional Monolith

Pros

- Simple development

Cons

- Poor separation of concerns
- Difficult long-term maintenance

---

## Rationale

A modular monolith provides the simplicity of a single deployment while preserving clean boundaries between domains. It also allows future extraction into microservices with minimal refactoring.

---

## Consequences

Advantages

- Faster development
- Lower operational overhead
- Easier debugging
- Clear ownership of modules

Trade-offs

- Shared deployment unit
- Requires discipline to maintain boundaries

---

# ADR-002

## Status

Accepted

## Date

2026-07-20

## Title

Use Repository Pattern for Data Access

---

## Context

Business logic should remain independent of Catalyst SDKs and persistence technology.

---

## Decision

All persistence operations must pass through repositories.

---

## Alternatives Considered

- Direct Catalyst SDK usage in services
- Active Record pattern

---

## Rationale

Repositories isolate infrastructure concerns, simplify testing, and enable future migration away from Catalyst if required.

---

## Consequences

Advantages

- Testability
- Portability
- Consistent data access

Trade-offs

- Slight increase in abstraction

---

# ADR-003

## Status

Accepted

## Date

2026-07-20

## Title

Treat Catalyst as Infrastructure

---

## Context

Cloud vendor APIs should not leak into business logic.

---

## Decision

Wrap every Catalyst service behind infrastructure adapters.

---

## Catalyst Services Covered

- DataStore
- NoSQL
- Search
- Cache
- Stratus
- Authentication
- Signals
- Cron
- QuickML
- Zia

---

## Rationale

The domain layer remains cloud-agnostic while still leveraging Catalyst capabilities.

---

## Consequences

Advantages

- Easier testing
- Vendor isolation
- Cleaner architecture

Trade-offs

- Additional wrapper code

---

# ADR-004

## Status

Accepted

## Date

2026-07-20

## Title

AI as an Orchestration Layer

---

## Context

Large language models should not access operational databases directly.

---

## Decision

AI interacts only with repositories and structured retrieval pipelines.

Pipeline

```
User Query
      ↓
Intent Detection
      ↓
Entity Extraction
      ↓
Repository Retrieval
      ↓
Prompt Construction
      ↓
LLM
      ↓
Formatter
```

---

## Rationale

Grounding AI responses on repository retrieval reduces hallucinations and provides traceable outputs.

---

## Consequences

Advantages

- Reliable responses
- Explainability
- Easier auditing

Trade-offs

- Additional orchestration complexity

---

# ADR-005

## Status

Accepted

## Date

2026-07-20

## Title

Lovable Owns the Presentation Layer

---

## Context

The frontend is generated using Lovable and should evolve independently of backend logic.

---

## Decision

Treat Lovable as a presentation-only layer. All business logic, validation, authorization, analytics, and AI remain in the backend.

---

## Rationale

This separation keeps UI iteration fast while maintaining a single source of truth for business rules.

---

## Consequences

Advantages

- Thin frontend
- Easier maintenance
- Backend reuse for future mobile clients

Trade-offs

- Slightly more API surface area

---

# ADR-006

## Status

Accepted

## Date

2026-07-20

## Title

Phase-Gated Development Process

---

## Context

Large AI-assisted projects often drift when implementation order is not controlled.

---

## Decision

Adopt a strict phase-gated development workflow.

Each phase must:

- Build successfully
- Meet acceptance criteria
- Update documentation
- End with a focused commit
- Stop before starting the next phase

---

## Rationale

This approach minimizes architectural drift and keeps the repository in a continuously deployable state.

---

## Consequences

Advantages

- Predictable progress
- Easier reviews
- Lower integration risk

Trade-offs

- Requires discipline to avoid skipping phases

---

# ADR-007

## Status

Accepted

## Date

2026-07-20

## Title

REST-First API Design

---

## Context

The platform requires a stable interface for the Lovable frontend and potential future clients.

---

## Decision

Expose all functionality through versioned REST APIs (`/api/v1`), with a unified request/response schema and OpenAPI specification.

---

## Rationale

REST provides broad compatibility, straightforward tooling, and a stable contract for frontend and third-party integrations.

---

## Consequences

Advantages

- Language-agnostic
- Easy testing
- Strong ecosystem support

Trade-offs

- Some graph-heavy queries may require multiple requests (can be revisited later if GraphQL becomes beneficial)

---

# Decision Index

| ADR | Title | Status |
|-----|-------|--------|
| ADR-001 | Modular Monolith Architecture | Accepted |
| ADR-002 | Repository Pattern | Accepted |
| ADR-003 | Catalyst as Infrastructure | Accepted |
| ADR-004 | AI Orchestration Layer | Accepted |
| ADR-005 | Lovable Presentation Layer | Accepted |
| ADR-006 | Phase-Gated Development | Accepted |
| ADR-007 | REST-First API Design | Accepted |

---

# Maintenance Guidelines

- Create a new ADR for every significant architectural decision.
- Never rewrite or delete historical ADRs.
- If a decision changes, create a new ADR that supersedes the previous one.
- Link relevant ADRs in pull requests when implementing major changes.
- Review ADRs during architecture discussions to ensure consistency.

---

*"Good architecture is not defined by the decisions you make today, but by the clarity with which future engineers understand why those decisions were made."*