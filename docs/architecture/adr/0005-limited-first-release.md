# ADR 0005: Limited First Release

## Status
Proposed

## Date
2026-12-22

## Context
The 12-week timeline is ambitious. We need to define the scope for the first stable release.

## Decision
Limit the first release to one AI provider (Claude) and a set of read-only Debian tools to ensure security and reliability milestones are met within the initial schedule.

## Consequences
- **Pros:** Higher confidence in security controls, faster path to production, focused testing.
- **Cons:** Limited feature set for early adopters desiring multi-model failover or complex remote writes.
