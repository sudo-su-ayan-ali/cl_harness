# Module Boundaries

| Module | Owns | May call | Must not access |
| :--- | :--- | :--- | :--- |
| Desktop Interface | UI components, window state, views | Orchestration API | Database, SSH client, Provider SDKs directly |
| Native Desktop (Tauri/Rust) | OS integration, credential store | System APIs | AI Provider APIs, Database |
| Application Orchestration | Request routing, provider selection, workflow state | Provider Adapters, MCP Client, Persistence | UI components |
| Provider Integrations | API client, error classification, adapters | External AI Provider APIs | Remote SSH, Database directly |
| Conversation Management | History persistence, context reconstruction | Persistence Layer | Provider APIs, Remote SSH |
| MCP Gateway & Tools | Tool registry, client connection, authorization | Remote Execution Layer | UI components, Provider APIs |
| Remote Execution | SSH sessions, command execution, policies | Debian Server (via SSH) | AI Provider APIs, UI components |
| Shared Types & Validation | Zod schemas, TypeScript types, validation utils | None | All runtime modules (types only) |
| Database Schemas & Migrations | Drizzle schemas, migration scripts | Database engine | UI components, Provider APIs |
