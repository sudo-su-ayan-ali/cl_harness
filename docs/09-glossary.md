# Glossary

- **AI provider identity:** Determines which authorized provider identity handles a request.
- **Application user identity:** Determines who is using the desktop application.
- **Conversation identity:** Determines which conversation and history are being continued.
- **Execution identity:** Determines which authorized remote session performs an operation.
- **MCP (Model Context Protocol):** Open protocol for connecting AI models to data sources and tools.
- **SSH host key verification:** Cryptographic verification of the remote Debian server's identity to prevent man-in-the-middle attacks.
- **Least-privilege execution identity:** A restricted user account or role on the remote server granted only the minimal permissions required to execute approved tasks.
- **Conversation continuity:** Preserving and reconstructing the supported conversation history across provider switches. Note: Hidden model reasoning, private internal state, and provider-specific session caches are **not** transferred or preserved between providers.
