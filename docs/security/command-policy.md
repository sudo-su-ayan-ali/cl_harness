# Command Policy

## Statement
This project follows a "deny-by-default" security posture. Only explicitly allowed tools and command patterns may be executed on the remote Debian server. All other execution requests will be blocked.

## Allowlist

| Tool | Arguments | Allowed Paths | Approval Required | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `ls` | TBD | TBD | No | TBD |
| `cat` | TBD | TBD | No | TBD |
| `grep` | TBD | TBD | No | TBD |

*Note: This list is currently a template and must be populated with specific tools and paths during the architecture and security review phases.*
