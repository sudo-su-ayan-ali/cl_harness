# ADR 0002: Typed Named Remote Tools

## Status
Proposed

## Date
2026-12-22

## Context
AI models need to execute commands on the remote Debian server. We need to decide between giving the model a raw shell command tool or specific, typed, and named tools.

## Decision
Expose typed, named remote tools (e.g., `list_files`, `read_file`, `grep_search`) with specific parameter schemas instead of a general "run shell command" tool.

## Consequences
- **Pros:** Significantly better security control, easier auditing, reduced risk of accidental destructive commands, better model performance due to explicit schemas.
- **Cons:** More development effort to wrap and expose individual tools.
