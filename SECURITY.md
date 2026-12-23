# Security

## Reporting Vulnerabilities
TBD: Add security contact/email address for reporting vulnerabilities.

## Supported Versions
TBD: List currently supported and maintained versions.

## Security Principles
Based on project requirements:
- **Identity & Access Management:** OAuth 2.1/PKCE where applicable; application-level authorization; least privilege enforcement.
- **Credential Protection:** OS-level credential storage; encrypted secret service; TLS for network communication; no secrets in logs.
- **Remote Execution:** SSH host key verification; dedicated, least-privilege execution identities; input validation/output sanitization; command/filesystem policies.
- **Auditability:** Audit logs maintained for all sensitive operations (excluding secrets).
- **Hardening:** Prompt injection, command injection, and cross-session leakage defenses.
