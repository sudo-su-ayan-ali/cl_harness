# Product Requirements Document (PRD)

## Functional Requirements

| ID | Description | Priority | Status | Source |
| :--- | :--- | :--- | :--- | :--- |
| REQ-001 | Unified desktop interface | Must | Proposed | 4.1 |
| REQ-002 | Multi-provider configuration | Must | Proposed | 4.2 |
| REQ-003 | Stable conversation ID persistence | Must | Proposed | 4.3 |
| REQ-004 | Shared MCP service independence | Must | Proposed | 4.4 |
| REQ-005 | SSH remote Debian connectivity | Must | Proposed | 4.5 |

## Non-Functional Requirements
- Reliability: Recover from provider, network, MCP, and SSH interruptions.
- Security: Protect credentials, sessions, data, and remote execution.
- Performance: Responsive desktop interactions with incremental streaming.
- Scalability: Support independent concurrent sessions.
- Maintainability: Modular components with defined interfaces.
- Compatibility: Supported Debian desktop.
- Observability: Structured logs, metrics, and traces.
- Data Integrity: Persistent records.
- Recoverability: Tested backup/restoration.
- Accessibility: Usable navigation/status.

*Note: All numeric performance and availability targets are TBD.*

## Out of Scope
- Circumvention of usage limits/subscription restrictions.
- Unofficial account sharing.
- Guaranteed transfer of hidden model state/internal reasoning.
- Unrestricted root-level remote command execution.
- Features not approved in requirements.
