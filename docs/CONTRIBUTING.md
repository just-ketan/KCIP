# KCIP Contributing Guide

<div align="center">

# Karnataka Crime Intelligence Platform

## Engineering Handbook

Version 1.0

</div>

---

# Welcome

Welcome to KCIP.

This repository follows enterprise engineering practices to ensure long-term maintainability, predictable development, and high-quality code.

Before contributing, read the following documents in order:

1. README.md
2. DECISIONS.md
3. TRACKER.md
4. PROGRESS.md
5. DATA_MODEL.md
6. ARCHITECTURE.md

---

# Development Workflow

Every development session follows this sequence:

1. Read `TRACKER.md`
2. Identify the active phase
3. Read the relevant architecture documents
4. Implement only the scoped tasks
5. Verify acceptance criteria
6. Update documentation
7. Commit
8. Stop

Never start the next phase automatically.

---

# Repository Standards

## Folder Ownership

Each module owns:

- routes
- controllers
- services
- repositories
- validators
- DTOs
- tests

No module should directly modify another module's internals.

---

## Branch Naming

feature/<module>-<description>

Examples:

feature/fir-repository

feature/auth-rbac

feature/analytics-engine

bugfix/evidence-upload

release/v1.0

---

# Commit Convention

Use Conventional Commits.

Examples:

feat(fir): add FIR repository

feat(auth): integrate Catalyst authentication

fix(graph): resolve circular traversal

docs(readme): update architecture

refactor(service): simplify investigation workflow

test(repository): add FIR repository tests

---

# Pull Request Checklist

Before opening a PR:

- Build succeeds
- Lint passes
- Tests pass
- Documentation updated
- Tracker updated
- Progress log updated
- ADR added if architecture changed

---

# Code Review Checklist

Reviewers should verify:

Architecture

- Correct layer usage
- No Catalyst SDK leakage
- Proper dependency direction

Code Quality

- Clear naming
- Small functions
- No duplicated logic
- Error handling

Security

- Input validation
- Authorization
- Secret management

Performance

- Pagination
- Query efficiency
- Caching opportunities

Documentation

- Comments updated
- API documented
- ADR updated (if needed)

---

# Definition of Ready

A task is ready when:

- Requirements are clear
- Dependencies resolved
- Acceptance criteria defined
- Phase active in TRACKER.md

---

# Definition of Done

A task is done when:

- Implementation complete
- Tests pass
- Build passes
- Documentation updated
- No TODOs remain
- Acceptance criteria satisfied

---

# Escalation Rules

If blocked:

1. Record blocker in PROGRESS.md
2. Document attempted solutions
3. Recommend preferred approach
4. Wait for guidance

Never guess architectural decisions.

---

# Engineering Principles

Prefer:

- Simplicity
- Explicitness
- Small modules
- Composition
- Strong typing
- Reuse

Avoid:

- Circular dependencies
- God classes
- Hidden side effects
- Hardcoded values
- Duplicate logic
- Premature optimization

---

# AI-Assisted Development

When using AI tools:

- Preserve architecture
- Respect module boundaries
- Never bypass repositories
- Update documentation
- Explain significant changes
- Generate focused commits

AI should accelerate engineering, not replace engineering judgment.

---

# Final Note

The goal is not merely to ship features.

The goal is to build a maintainable, secure, and extensible platform that can continue evolving long after the initial release.