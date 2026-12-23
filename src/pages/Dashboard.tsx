/**
 * Dashboard - Chat Workspace (Phase 2 Placeholder)
 *
 * This is the main chat interface. In Phase 2 it serves as a foundation
 * placeholder. Full chat functionality (provider selection, streaming,
 * conversation persistence) is delivered in Phase 3 (AI Provider Management).
 */

export function Dashboard() {
  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        marginBottom: '1.5rem',
      }}>
        <span style={{ fontSize: '1.5rem' }}>💬</span>
        <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600 }}>
          Chat Workspace
        </h2>
      </div>

      <div style={{
        backgroundColor: 'hsl(var(--card))',
        border: '1px solid hsl(var(--border))',
        borderRadius: 'calc(var(--radius))',
        padding: '1.5rem',
        minHeight: '400px',
        display: 'flex',
        flexDirection: 'column',
      }}>
        <div style={{
          padding: '2rem',
          textAlign: 'center',
          color: 'hsl(var(--muted-foreground))',
          flex: 1,
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👋</div>
          <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.125rem' }}>
            Welcome to Multi-Account AI Desktop
          </h3>
          <p style={{ margin: 0, lineHeight: 1.5 }}>
            Configure your AI provider identities in <strong>Account Management</strong>,
            then start chatting here.
          </p>
        </div>

        <div style={{
          padding: '1rem',
          borderTop: '1px solid hsl(var(--border))',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.75rem',
          color: 'hsl(var(--muted-foreground))',
        }}>
          <span>Phase 2: Desktop Foundation</span>
          <span>No active provider configured</span>
        </div>
      </div>
    </div>
  );
}
