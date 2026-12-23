# Risk Register

| ID | Risk | Likelihood | Impact | Owner | Mitigation | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| RISK-001 | Prompt injection through remote files and command output | Medium | High | TBD | Input validation, output sanitization, sandboxing | Open |
| RISK-002 | Command injection | Medium | High | TBD | Enforce command policies, strict argument validation | Open |
| RISK-003 | Unauthorized MCP tool access | Low | High | TBD | Authenticated connections, per-tool authorization | Open |
| RISK-004 | Cross-conversation data leakage | Low | High | TBD | Strict session isolation and identity partitioning | Open |
| RISK-005 | SSH credential compromise | Low | High | TBD | OS secure store, key-based auth, least-privilege accounts | Open |
| RISK-006 | Malicious dependencies | Medium | Medium | TBD | Dependency scanning, locked versions, code audits | Open |
| RISK-007 | Duplicate remote execution | Medium | Medium | TBD | Execution tracking and idempotency checks | Open |
| RISK-008 | Excessive permissions | Medium | High | TBD | Least-privilege principle, approval prompts for sensitive actions | Open |
| RISK-009 | Compromised application updates | Low | High | TBD | Signed updates, secure channels | Open |
| RISK-010 | Insecure secret handling | Low | High | TBD | OS credential store, encrypted storage, log redaction | Open |
| RISK-011 | Scope exceeds 12-week timeline | Medium | Medium | TBD | Phased releases, MVP feature cuts | Open |
| RISK-012 | Terms-of-service violation from multi-account routing | Medium | High | TBD | Use supported API keys and compliance checks | Open |
