# ADR 0004: SQLite for Initial Release

## Status
Proposed

## Date
2026-12-22

## Context
The application needs a persistence layer for messages and tool logs. We need to choose between a hosted database like PostgreSQL and a local database like SQLite.

## Decision
Use SQLite for the initial prototype and single-user releases; defer PostgreSQL and Redis until multi-user or distributed orchestration is required.

## Consequences
- **Pros:** Zero-configuration setup, excellent performance for local desktop use, simplified deployment and backups.
- **Cons:** Not suitable for multi-user shared-state environments without migration.
