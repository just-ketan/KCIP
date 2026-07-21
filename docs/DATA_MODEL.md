# KCIP Data Model

<div align="center">

# 🗄️ Karnataka Crime Intelligence Platform

## Data Architecture & Schema Specification

**Repository:** KCIP

**Version:** 1.0

**Status:** Draft

</div>

---

# Purpose

This document defines the logical and physical data model used by the Karnataka Crime Intelligence Platform (KCIP).

It serves as the authoritative reference for:

- Catalyst DataStore schema
- Catalyst NoSQL collections
- Graph relationships
- AI retrieval
- Search indexing
- Analytics aggregation

Every schema modification must be reflected in this document.

---

# Design Philosophy

The KCIP data model is designed around four principles.

## 1. Single Source of Truth

Every real-world entity has exactly one authoritative representation.

Examples

- Officer
- FIR
- Crime
- Evidence
- Person

Other modules reference these entities rather than duplicating information.

---

## 2. Normalization First

Operational data is normalized.

Analytics are generated separately.

Denormalization is performed only when required for:

- search
- dashboards
- AI retrieval
- caching

---

## 3. AI-Friendly Schema

The schema is designed to support retrieval-augmented generation (RAG).

Structured entities are easier for AI to retrieve than free-form documents.

Every major entity includes:

- metadata
- timestamps
- searchable fields
- relationships

---

## 4. Graph-Ready Relationships

The schema is optimized for graph traversal.

Relationships are explicit rather than inferred.

Examples

Person → Vehicle

Vehicle → Crime

Crime → Evidence

Officer → Investigation

Evidence → Location

---

# Data Architecture Overview

KCIP uses multiple Catalyst storage technologies.

```
                   KCIP Backend

                         │

      ┌──────────────────┼──────────────────┐

      │                  │                  │

 DataStore           NoSQL            Stratus

(Relational)     (Documents)       (Objects)

      │                  │                  │

 Operational        AI Context       Evidence Files

 Data               Sessions         Images

 FIR                Prompt Cache     Videos

 Persons            Config           Audio

 Officers           Dynamic JSON     Reports
```

---

# Domain Overview

The platform is divided into domain-driven modules.

```
Investigation

├── FIR

├── Crime

├── Evidence

├── Officer

├── Person

├── Organization

├── Vehicle

├── Location

├── Analytics

├── AI

└── Graph
```

Each module owns its own data.

Cross-domain communication occurs through foreign keys.

---

# Core Entities

The operational database consists of the following core entities.

| Entity | Purpose |
|---------|---------|
| FIR | Complaint registration |
| Case | Investigation lifecycle |
| Crime | Crime categorization |
| Person | Citizens, suspects, victims, witnesses |
| Officer | Police personnel |
| Evidence | Digital and physical evidence |
| Vehicle | Vehicle intelligence |
| Phone | Mobile device intelligence |
| Organization | Companies and institutions |
| Location | Geographic information |
| Investigation | Investigation metadata |
| AuditLog | Compliance and auditing |

---

# Entity Relationships

```
FIR

│

├── belongs to → Case

├── references → Crime

├── references → Location

├── references → Officer

└── contains → Evidence

Case

├── assigned to → Officer

├── involves → Person

├── contains → FIR

└── contains → Evidence

Person

├── owns → Vehicle

├── owns → Phone

├── member of → Organization

└── appears in → Crime

Crime

├── occurs at → Location

├── references → FIR

├── contains → Evidence

└── involves → Person
```

---

# Storage Strategy

## Catalyst DataStore

Stores transactional data.

Examples

- FIR
- Officer
- Crime
- Person
- Vehicle
- Case
- Evidence Metadata

Characteristics

- Relational
- ACID
- Indexed
- Transactional

---

## Catalyst NoSQL

Stores semi-structured information.

Examples

- AI conversation history
- Investigation notes
- Dynamic configurations
- Prompt metadata
- Temporary graph snapshots

Characteristics

- Flexible schema
- Fast document retrieval

---

## Catalyst Stratus

Stores binary objects.

Examples

- Images
- Videos
- Audio
- PDFs
- Forensic reports

Only metadata is stored in DataStore.

---

# Search Model

Catalyst Search indexes the following entities.

- FIR
- Case
- Crime
- Evidence
- Person
- Officer
- Investigation Notes

Searchable fields include

- FIR Number
- Person Name
- Vehicle Number
- Phone Number
- Crime Type
- District
- Station
- Keywords
- AI Summary

---

# Graph Representation

Operational tables remain relational.

Graph relationships are derived dynamically.

Nodes

- Person
- Officer
- Crime
- Evidence
- Vehicle
- Phone
- Organization
- Location

Edges

- ASSOCIATED_WITH
- OWNS
- VISITED
- INVESTIGATED
- RECOVERED
- REPORTED
- MENTIONED

Graph responses are generated on demand and consumed by the frontend.

---

# AI Metadata

Every searchable entity should expose:

- Title
- Summary
- Description
- Keywords
- Tags
- Created Time
- Updated Time
- Authoritative Identifier

These fields are used to construct grounded prompts for the AI layer.

---

# Analytics Layer

Analytics never modifies operational data.

Derived datasets include:

- Crime trends
- District statistics
- Officer KPIs
- Investigation duration
- Crime frequency
- Seasonal patterns
- Heatmaps

Analytics outputs may be cached for performance.

---

# Indexing Strategy

Indexes should be created for frequently queried fields.

Recommended indexes:

- FIR Number
- Case ID
- Crime Type
- Station ID
- Officer ID
- Person ID
- Vehicle Registration
- Phone Number
- District
- Taluk
- Created Timestamp

Composite indexes should be introduced based on observed query patterns.

---

# Schema Evolution

Schema changes must follow these rules:

1. Preserve backward compatibility where possible.
2. Use migrations for structural changes.
3. Avoid destructive modifications.
4. Update this document before implementation.
5. Record major schema changes in `DECISIONS.md`.

---

# Future Extensions

The schema is designed to accommodate future capabilities without major restructuring, including:

- Facial recognition metadata
- Automatic number plate recognition (ANPR)
- CCTV event ingestion
- Drone surveillance
- Cybercrime evidence
- IoT sensor feeds
- Multi-state intelligence sharing
- Predictive policing models

---

# Summary

The KCIP data model is intentionally designed to balance transactional integrity, analytical performance, AI retrieval, and future scalability.

Operational data remains normalized, AI consumes structured metadata, graph relationships are derived dynamically, and analytics operate on read-optimized datasets to preserve the integrity of the core investigative database.