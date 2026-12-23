# Sequence Flows

## Chat Turn
TBD: Sequence flow for user sending a message, orchestrator selecting provider, calling API, streaming response, and saving to persistence.

## Tool Call with Approval
TBD: Sequence flow for AI requesting an MCP tool, triggering an approval prompt to the user, executing via SSH on Debian upon approval, and returning results.

## Provider Switch
TBD: Sequence flow for switching the active provider mid-conversation while preserving user-visible conversation history.

## SSH Interruption Recovery
TBD: Sequence flow for detecting an SSH connection drop, reconnecting, verifying execution state, and safely resuming without duplicate execution.
