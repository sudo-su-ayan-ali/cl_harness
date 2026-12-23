/**
 * Account Management (Phase 2)
 *
 * Screen to manage multiple AI identities and credentials.
 * In Phase 2 this provides the UI foundation for adding, editing,
 * and viewing provider identities. Secure credential storage via
 * the OS credential store is wired in Phase 3+.
 */

import { useState } from 'react';

type Provider = 'anthropic' | 'openai' | 'google' | 'meta';

interface ProviderIdentity {
  id: string;
  provider: Provider;
  name: string;
  status: 'configured' | 'pending' | 'error';
  createdAt: string;
}

const PROVIDER_LABELS: Record<Provider, string> = {
  anthropic: 'Anthropic (Claude)',
  openai: 'OpenAI',
  google: 'Google',
  meta: 'Meta',
};

const PROVIDER_COLORS: Record<Provider, string> = {
  anthropic: '#d97706',
  openai: '#10a37f',
  google: '#4285f4',
  meta: '#1877f2',
};

const MOCK_IDENTITIES: ProviderIdentity[] = [
  {
    id: 'id_001',
    provider: 'anthropic',
    name: 'Claude Primary',
    status: 'pending',
    createdAt: new Date().toISOString(),
  },
];

export function AccountManagement() {
  const [identities, setIdentities] = useState<ProviderIdentity[]>(MOCK_IDENTITIES);
  const [isAdding, setIsAdding] = useState(false);
  const [newProvider, setNewProvider] = useState<Provider>('anthropic');
  const [newName, setNewName] = useState('');

  const addIdentity = () => {
    if (!newName.trim()) return;
    const identity: ProviderIdentity = {
      id: `id_${Date.now()}`,
      provider: newProvider,
      name: newName.trim(),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setIdentities([...identities, identity]);
    setIsAdding(false);
    setNewName('');
  };

  const removeIdentity = (id: string) => {
    setIdentities(identities.filter((i) => i.id !== id));
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem' }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        marginBottom: '1.5rem',
      }}>
        <span style={{ fontSize: '1.5rem' }}>🔐</span>
        <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600 }}>
          Account Management
        </h2>
      </div>

      <p style={{ color: 'hsl(var(--muted-foreground))', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
        Configure and store independent authentication configurations for multiple
        supported providers. <strong>Note:</strong> API keys are stored via the OS
        credential store (Phase 3+ integration).
      </p>

      {/* Add identity form */}
      <div style={{
        backgroundColor: 'hsl(var(--card))',
        border: '1px solid hsl(var(--border))',
        borderRadius: 'calc(var(--radius))',
        padding: '1.5rem',
        marginBottom: '1.5rem',
      }}>
        <h3 style={{ margin: '0 0 1rem 0', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'hsl(var(--muted-foreground))' }}>
          Add Provider Identity
        </h3>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'end', flexWrap: 'wrap' }}>
          <select
            value={newProvider}
            onChange={(e) => setNewProvider(e.target.value as Provider)}
            style={{
              padding: '0.5rem 0.75rem',
              border: '1px solid hsl(var(--border))',
              borderRadius: 'calc(var(--radius))',
              backgroundColor: 'hsl(var(--background))',
              color: 'hsl(var(--foreground))',
              fontSize: '0.875rem',
              minWidth: '160px',
            }}
          >
            {Object.entries(PROVIDER_LABELS).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Identity name (e.g., Claude Work)"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            style={{
              padding: '0.5rem 0.75rem',
              border: '1px solid hsl(var(--border))',
              borderRadius: 'calc(var(--radius))',
              backgroundColor: 'hsl(var(--background))',
              color: 'hsl(var(--foreground))',
              fontSize: '0.875rem',
              flex: 1,
              minWidth: '200px',
            }}
          />
          <button
            onClick={addIdentity}
            disabled={!newName.trim()}
            style={{
              padding: '0.5rem 1rem',
              border: 'none',
              borderRadius: 'calc(var(--radius))',
              backgroundColor: newName.trim() ? 'hsl(var(--primary))' : 'hsl(var(--muted))',
              color: newName.trim() ? 'hsl(var(--primary-foreground))' : 'hsl(var(--muted-foreground))',
              fontSize: '0.875rem',
              fontWeight: 500,
              cursor: newName.trim() ? 'pointer' : 'not-allowed',
              opacity: newName.trim() ? 1 : 0.5,
            }}
          >
            Add
          </button>
        </div>
        {isAdding && (
          <p style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))' }}>
            API key entry will be integrated with the OS credential store in Phase 3.
          </p>
        )}
      </div>

      {/* Identities list */}
      <div style={{
        backgroundColor: 'hsl(var(--card))',
        border: '1px solid hsl(var(--border))',
        borderRadius: 'calc(var(--radius))',
      }}>
        <table className="table" style={{ width: '100%' }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Provider</th>
              <th>Status</th>
              <th>Created</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {identities.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: '2rem', color: 'hsl(var(--muted-foreground))' }}>
                  No provider identities configured yet.
                </td>
              </tr>
            ) : (
              identities.map((identity) => (
                <tr key={identity.id}>
                  <td style={{ fontWeight: 500 }}>{identity.name}</td>
                  <td>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                      fontSize: '0.75rem',
                      padding: '0.125rem 0.5rem',
                      backgroundColor: `${PROVIDER_COLORS[identity.provider]}20`,
                      color: PROVIDER_COLORS[identity.provider],
                      borderRadius: 'calc(var(--radius))',
                    }}>
                      {PROVIDER_LABELS[identity.provider]}
                    </span>
                  </td>
                  <td>
                    <span className="badge badge-default">
                      {identity.status}
                    </span>
                  </td>
                  <td style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))' }}>
                    {new Date(identity.createdAt).toLocaleDateString()}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button
                      onClick={() => removeIdentity(identity.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'hsl(var(--muted-foreground))',
                        cursor: 'pointer',
                        fontSize: '1.25rem',
                      }}
                      title="Remove identity"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: '1.5rem', padding: '1rem', backgroundColor: 'hsl(var(--secondary))', borderRadius: 'calc(var(--radius))', fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))' }}>
        <strong>Phase 2 scope:</strong> UI foundation for account management.{' '}
        <br />
        Secure credential storage, provider API connections, and multi-provider routing are Phase 3 features.
      </div>
    </div>
  );
}
