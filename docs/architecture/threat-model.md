# Threat Model

| ID | Threat | Asset | Mitigation | Residual Risk | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| THR-001 | Prompt injection through remote files and command output | Conversation context & execution integrity | Input validation, output sanitization | Low | Open |
| THR-002 | Command injection | Debian server | Strict argument validation, policy enforcement | Low | Open |
| THR-003 | Unauthorized MCP tool access | MCP tools & Debian server | Authenticated client connections, per-tool authorization | Low | Open |
| THR-004 | Cross-conversation data leakage | Conversation data | Strict session isolation and identity partitioning | Low | Open |
| THR-005 | SSH credential compromise | Remote Debian access | OS credential store, key-based authentication | Low | Open |
| THR-006 | Malicious dependencies | Codebase integrity | Dependency scanning, locked versions | Medium | Open |
| THR-007 | Duplicate remote execution | Remote system state | Execution tracking and idempotency checks | Low | Open |
| THR-008 | Excessive permissions | Debian server | Least-privilege execution identities, approval prompts | Low | Open |
| THR-009 | Compromised application updates | Desktop application | Signed updates, secure delivery channels | Low | Open |
| THR-010 | Insecure secret handling | API keys & credentials | OS credential store, encrypted storage, log redaction | Low | Open |
