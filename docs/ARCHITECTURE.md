# KCIP System Architecture

<div align="center">

# 🏛️ Karnataka Crime Intelligence Platform

## Enterprise System Architecture

**Repository:** KCIP

**Version:** 1.0

**Status:** Living Technical Specification

</div>

---

# Purpose

This document describes the complete technical architecture of the Karnataka Crime Intelligence Platform (KCIP).

It is intended for:

- Backend Engineers
- AI Engineers
- DevOps Engineers
- Architects
- Future Contributors

Unlike README.md, which explains engineering philosophy, this document explains **how the system actually works**.

---

# Table of Contents

1. Architectural Principles
2. System Overview
3. High-Level Architecture
4. Backend Architecture
5. Frontend Architecture
6. Request Lifecycle
7. Layer Responsibilities
8. Domain Modules
9. AI Architecture
10. Analytics Architecture
11. Criminal Graph Engine
12. Authentication & Authorization
13. Catalyst Integration
14. Event-Driven Processing
15. Background Jobs
16. Error Handling
17. Logging & Observability
18. Performance Strategy
19. Scalability
20. Deployment Architecture
21. Disaster Recovery
22. Future Evolution

---

# 1. Architectural Principles

KCIP follows a layered modular monolith architecture designed around separation of concerns.

Core principles:

- Domain-driven design
- Clean architecture
- Dependency inversion
- Repository pattern
- Event-driven workflows
- AI as an orchestration layer
- Infrastructure abstraction
- API-first development

Every component should be independently understandable and replaceable.

---

# 2. System Overview

KCIP consists of five major subsystems.

```
                   Users
                     │
                     ▼
             React (Lovable)
                     │
               HTTPS / REST
                     │
         Catalyst AdvancedIO API
                     │
        ┌────────────┼────────────┐
        │            │            │
   Business      AI Engine   Analytics
        │            │            │
        └──────┬─────┴─────┬──────┘
               │           │
         Repository Layer  │
               │           │
        Catalyst Services  │
               │           │
      DataStore / NoSQL / Search / Stratus
```

---

# 3. Architectural Layers

KCIP is divided into strict layers.

```
Presentation

↓

Routes

↓

Controllers

↓

Services

↓

Repositories

↓

Infrastructure

↓

Catalyst

↓

Storage
```

Each layer communicates only with the layer immediately below it.

No shortcuts are permitted.

---

# 4. Request Lifecycle

Every HTTP request follows the same execution pipeline.

```
Browser

↓

HTTPS

↓

Express

↓

Request Logger

↓

Authentication

↓

Authorization

↓

Validation

↓

Controller

↓

Service

↓

Repository

↓

Catalyst Wrapper

↓

Catalyst SDK

↓

DataStore

↓

Repository

↓

Service

↓

DTO Mapper

↓

Response Formatter

↓

Browser
```

This pipeline guarantees consistency across all APIs.

---

# 5. Express Middleware Pipeline

Middleware execution order is fixed.

```
Request ID

↓

Structured Logger

↓

Security Headers

↓

CORS

↓

Authentication

↓

RBAC Authorization

↓

Input Validation

↓

Request Sanitization

↓

Route Handler

↓

Response Formatter

↓

Global Error Handler
```

Each middleware performs a single responsibility and should be independently testable.

---

# 6. Layer Responsibilities

## Routes

- URL registration
- API versioning
- Middleware composition

Never contain business logic.

---

## Controllers

Responsible for:

- Parsing requests
- Invoking services
- Returning responses

Controllers should not:

- Access Catalyst
- Implement workflows
- Perform persistence

---

## Services

The business layer.

Responsibilities include:

- Investigation workflows
- Validation
- Transactions
- AI orchestration
- Analytics orchestration
- Authorization decisions

Services coordinate multiple repositories.

---

## Repositories

Responsible for persistence only.

Repositories expose domain-centric methods such as:

- findCaseById()
- createFIR()
- listEvidence()

Repositories never expose Catalyst-specific APIs to callers.

---

## Infrastructure

Wraps external services.

Examples:

- Catalyst SDK
- OpenAI provider
- Email service
- Cache
- Search
- Object storage

Infrastructure contains no domain logic.

---

# 7. Domain Modules

KCIP is organized into bounded contexts.

```
FIR
Case
Crime
Person
Officer
Evidence
Vehicle
Phone
Organization
Location
Investigation
Analytics
Graph
AI
Authentication
Search
Reporting
Notifications
```

Each module owns its data, services, repositories, and validation rules.

Cross-module interaction occurs through service interfaces.

---

# 8. AI Architecture

The AI subsystem is retrieval-first.

Pipeline:

```
User Query

↓

Intent Detection

↓

Entity Extraction

↓

Authorization Check

↓

Repository Retrieval

↓

Prompt Construction

↓

LLM

↓

Response Validation

↓

Citation Builder

↓

Formatter

↓

API Response
```

The LLM never queries the database directly.

All context is supplied through repositories.

---

# 9. Analytics Architecture

Analytics operate on operational data without modifying it.

Typical flow:

```
Operational Data

↓

Aggregation

↓

Statistical Processing

↓

Trend Analysis

↓

Caching

↓

Dashboard APIs
```

Long-running analytics are executed asynchronously through Catalyst Cron jobs.

---

# 10. Criminal Graph Engine

The graph engine derives relationships from operational entities.

```
Operational Tables

↓

Relationship Builder

↓

Node Generator

↓

Edge Generator

↓

Graph Serializer

↓

React Flow JSON
```

Nodes represent entities such as people, vehicles, officers, and locations.

Edges represent relationships such as ownership, investigation, association, or evidence linkage.

---

# 11. Authentication & Authorization

Authentication is handled by Catalyst Authentication.

Authorization is enforced through Role-Based Access Control (RBAC).

Example roles:

- Administrator
- Investigator
- Officer
- Analyst
- Viewer

Permission checks occur before service execution.

---

# 12. Catalyst Integration

Catalyst services are abstracted through infrastructure adapters.

Services used include:

- DataStore
- NoSQL
- Search
- Stratus
- Cache
- Signals
- Cron
- Authentication
- QuickML
- Zia

No business module should depend directly on the Catalyst SDK.

---

# 13. Event-Driven Processing

KCIP uses events to decouple modules.

Example events:

- FIRCreated
- EvidenceUploaded
- OfficerAssigned
- InvestigationClosed
- AISummaryGenerated

Events are published through Catalyst Signals and consumed asynchronously.

---

# 14. Background Jobs

Scheduled jobs include:

- Nightly analytics refresh
- Search index synchronization
- Cache invalidation
- Report generation
- AI summary regeneration
- Data archival

Jobs are implemented using Catalyst Cron.

---

# 15. Error Handling

Errors are centralized.

Standard error response:

```json
{
  "success": false,
  "error": {
    "code": "CASE_NOT_FOUND",
    "message": "Case not found."
  },
  "requestId": "..."
}
```

Errors are logged with correlation IDs for traceability.

---

# 16. Logging & Observability

All logs are structured.

Every log entry includes:

- Timestamp
- Request ID
- Module
- Severity
- Message

Future integration points include metrics, dashboards, and distributed tracing.

---

# 17. Performance Strategy

Performance techniques include:

- Repository-level pagination
- Search indexing
- Response caching
- Lazy loading
- Batch queries
- Async processing
- Object storage for large evidence

The goal is to keep operational APIs responsive while offloading expensive work to background jobs.

---

# 18. Scalability

The modular monolith is designed for future decomposition.

Potential extraction candidates:

- Analytics Service
- AI Service
- Graph Service
- Notification Service

Module boundaries today should make future service extraction straightforward.

---

# 19. Deployment Architecture

Production deployment consists of:

- React frontend (Lovable)
- Catalyst AdvancedIO backend
- Catalyst DataStore
- Catalyst Search
- Catalyst NoSQL
- Catalyst Stratus
- Catalyst Cache
- Catalyst Cron
- Catalyst Signals

All infrastructure is managed through Catalyst.

---

# 20. Disaster Recovery

Key strategies:

- Regular DataStore backups
- Stratus object replication
- Configuration versioning
- Immutable audit logs
- Automated recovery procedures
- Infrastructure-as-code for redeployment

---

# 21. Future Evolution

Planned architectural extensions include:

- Multi-state federation
- Real-time CCTV ingestion
- ANPR integration
- Facial recognition pipelines
- Edge AI processing
- Mobile investigator applications
- Federated analytics
- Predictive policing models

---

# Summary

KCIP is designed as an enterprise-grade, AI-assisted crime intelligence platform with a clear separation between presentation, business logic, persistence, and infrastructure.

The architecture emphasizes maintainability, portability, observability, and long-term scalability while leveraging Zoho Catalyst as the execution platform without coupling business logic to vendor-specific APIs.

This document should be updated whenever the architecture evolves significantly, with corresponding entries added to `DECISIONS.md`.