# Data Model

## Entities

### User
- `id`: TBD
- `username`: TBD
- `createdAt`: TBD

### Identity (Provider Identity)
- `id`: TBD
- `provider`: TBD
- `credentialsRef`: TBD
- `status`: TBD

### Conversation
- `id`: TBD
- `userId`: TBD
- `title`: TBD
- `createdAt`: TBD
- `updatedAt`: TBD

### Message
- `id`: TBD
- `conversationId`: TBD
- `role`: TBD
- `content`: TBD
- `providerMetadata`: TBD
- `timestamp`: TBD

### ToolCall
- `id`: TBD
- `conversationId`: TBD
- `toolName`: TBD
- `arguments`: TBD
- `status`: TBD

### ToolResult
- `id`: TBD
- `toolCallId`: TBD
- `output`: TBD
- `error`: TBD
- `timestamp`: TBD

### ProviderEvent
- `id`: TBD
- `providerId`: TBD
- `eventType`: TBD
- `details`: TBD
- `timestamp`: TBD

### ExecutionSession
- `id`: TBD
- `sshHost`: TBD
- `identity`: TBD
- `status`: TBD
- `startedAt`: TBD

### AuditRecord
- `id`: TBD
- `action`: TBD
- `actor`: TBD
- `details`: TBD
- `timestamp`: TBD
