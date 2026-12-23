# System Architecture

## Overview
The Multi-Account AI Desktop is structured into seven logical layers, ensuring separation of concerns between user interface, orchestration, AI providers, persistence, MCP, remote execution, and observability.

## Mermaid Diagram
```mermaid
graph TD
    UI[7.1 Desktop Layer] --> Orch[7.2 Orchestration Layer]
    Orch --> AI[7.3 AI Provider Layer]
    Orch --> Pers[7.4 Persistence Layer]
    Orch --> MCP[7.5 MCP Layer]
    MCP --> Remote[7.6 Remote Execution Layer]
    UI -.-> Obs[7.7 Observability Layer]
    Orch -.-> Obs
    MCP -.-> Obs
    Remote -.-> Obs
```

## Layers
1. **Desktop Layer:** User interface, Tauri/React desktop window, settings, and local credential store integration.
2. **Application Orchestration Layer:** Request coordination, provider selection, conversation lifecycle, and policy execution.
3. **AI Provider Layer:** Authentication, API communication, model selection, streaming responses, and error classification.
4. **Persistence Layer:** Database access (SQLite/PostgreSQL), conversation records, tool calls, and audit logs.
5. **MCP Layer:** Server lifecycle, client connections, tool registry, discovery, and authorization.
6. **Remote Execution Layer:** SSH connection management, command/filesystem policies, approval checks, and audit events.
7. **Observability Layer:** Structured logs, metrics, distributed tracing, and monitoring dashboards.
