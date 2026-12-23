# Test Strategy

## Test Levels

### Unit Testing
- **Scope:** Individual modules, provider selection logic, auth handling, context preparation, tool validation.
- **Tooling:** Vitest.

### Integration Testing
- **Scope:** Desktop/backend communication, Provider API integration, Database/Redis operations, MCP client/server, SSH connectivity.
- **Tooling:** Vitest.

### End-to-End (E2E) Testing
- **Scope:** Full chat workflows, provider switching, recovery from interruptions, session isolation.
- **Tooling:** Playwright, Tauri-compatible desktop automation.

### Security Testing
- **Scope:** Authentication/Authorization checks, credential protection, injection resilience, dependency scanning, audit log verification.
- **Tooling:** Automated security scanners, manual penetration testing.
