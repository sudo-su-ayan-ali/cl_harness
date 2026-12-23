/**
 * Settings (Phase 2)
 *
 * Application settings screen. Phase 2 covers general settings and
 * theme configuration. SSH remote server configuration, MCP settings,
 * and provider API settings are Phase 3+ features.
 */

export function Settings() {
  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '2rem' }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        marginBottom: '1.5rem',
      }}>
        <span style={{ fontSize: '1.5rem' }}>⚙️</span>
        <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600 }}>
          Settings
        </h2>
      </div>

      <div style={{
        backgroundColor: 'hsl(var(--card))',
        border: '1px solid hsl(var(--border))',
        borderRadius: 'calc(var(--radius))',
        padding: '1.5rem',
        marginBottom: '1.5rem',
      }}>
        <h3 style={{ margin: '0 0 1rem 0', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'hsl(var(--muted-foreground))' }}>
          Application
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <label style={{ fontSize: '0.875rem', color: 'hsl(var(--foreground))', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input
              type="checkbox"
              defaultChecked
              style={{ accentColor: 'hsl(var(--primary))' }}
            />
            Auto-check for updates
          </label>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <label style={{ fontSize: '0.875rem', color: 'hsl(var(--foreground))', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input
              type="checkbox"
              defaultChecked
              style={{ accentColor: 'hsl(var(--primary))' }}
            />
            Send anonymous usage data
          </label>
        </div>
      </div>

      <div style={{
        backgroundColor: 'hsl(var(--card))',
        border: '1px solid hsl(var(--border))',
        borderRadius: 'calc(var(--radius))',
        padding: '1.5rem',
        marginBottom: '1.5rem',
      }}>
        <h3 style={{ margin: '0 0 1rem 0', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'hsl(var(--muted-foreground))' }}>
          Appearance
        </h3>
        <p style={{ color: 'hsl(var(--muted-foreground))', fontSize: '0.875rem', marginBottom: '1rem' }}>
          Theme can be toggled from the header. Dark mode is the default per
          the design system.
        </p>
      </div>

      <div style={{
        backgroundColor: 'hsl(var(--card))',
        border: '1px solid hsl(var(--border))',
        borderRadius: 'calc(var(--radius))',
        padding: '1.5rem',
      }}>
        <h3 style={{ margin: '0 0 1rem 0', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'hsl(var(--muted-foreground))' }}>
          About
        </h3>
        <table className="table">
          <tbody>
            <tr>
              <td style={{ width: '40%', color: 'hsl(var(--muted-foreground))' }}>Application</td>
              <td>Multi-Account AI Desktop</td>
            </tr>
            <tr>
              <td style={{ color: 'hsl(var(--muted-foreground))' }}>Version</td>
              <td>0.1.0</td>
            </tr>
            <tr>
              <td style={{ color: 'hsl(var(--muted-foreground))' }}>Phase</td>
              <td>2 - Desktop Foundation</td>
            </tr>
            <tr>
              <td style={{ color: 'hsl(var(--muted-foreground))' }}>Tech Stack</td>
              <td>Tauri 2 + React + TypeScript</td>
            </tr>
            <tr>
              <td style={{ color: 'hsl(var(--muted-foreground))' }}>License</td>
              <td>TBD</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: '1.5rem', padding: '1rem', backgroundColor: 'hsl(var(--secondary))', borderRadius: 'calc(var(--radius))', fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))' }}>
        <strong>Coming in Phase 3+:</strong> AI provider configuration, SSH remote
        server settings, MCP tool registry, credential store integration.
      </div>
    </div>
  );
}
