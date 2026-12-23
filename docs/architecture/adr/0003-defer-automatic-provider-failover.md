# ADR 0003: Defer Automatic Provider Failover

## Status
Proposed

## Date
2026-12-22

## Context
Handling provider outages or rate limits is a requirement. We need to decide if failover should be automatic or manual in the first release.

## Decision
Defer automatic provider failover; start with manual provider switching initiated by the user when errors occur.

## Consequences
- **Pros:** Reduces complexity in the orchestration layer, avoids unexpected billable events on fallback providers, gives users control over which identity is used.
- **Cons:** Slightly more manual effort for the user during provider outages.
