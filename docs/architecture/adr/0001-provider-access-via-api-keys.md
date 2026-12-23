# ADR 0001: Provider Access via API Keys

## Status
Proposed

## Date
2026-12-22

## Context
The project needs to support multiple AI identities for providers like Anthropic. We must decide whether to support consumer subscription logins (browser-based/OAuth) or professional API keys.

## Decision
Use API keys from the provider's developer console (e.g., Anthropic Console) instead of consumer subscription logins for initial provider access.

## Consequences
- **Pros:** Simpler integration, better control over quotas/billing for developer use cases, avoids complex browser-based authentication flows.
- **Cons:** Users must have a developer account and credit/subscription separate from consumer offerings.
