import { useState } from 'react';

type View = 'dashboard' | 'accounts' | 'settings';

interface SidebarProps {
  currentView: View;
  onSelect: (view: View) => void;
}

const NAV_ITEMS: Array<{ id: View; label: string; icon: string }> = [
  { id: 'dashboard', label: 'Chat Workspace', icon: '💬' },
  { id: 'accounts', label: 'Account Management', icon: '🔐' },
  { id: 'settings', label: 'Settings', icon: '⚙️' },
];

export function Sidebar({ currentView, onSelect }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className="sidebar">
      <div style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid', borderColor: 'hsl(var(--border))' }}>
        <span style={{ fontSize: '1.5rem' }}>🤖</span>
        <span style={{ fontWeight: 600, fontSize: '1.1rem', display: collapsed ? 'none' : 'block' }}>
          Multi-Account AI
        </span>
      </div>

      <button
        onClick={() => setCollapsed(!collapsed)}
        style={{
          width: '100%',
          padding: '0.75rem 1rem',
          background: 'none',
          border: 'none',
          color: 'hsl(var(--muted-foreground))',
          cursor: 'pointer',
          textAlign: 'left',
          fontSize: '0.75rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
        }}
      >
        <span>{collapsed ? '▶' : '▼'}</span>
        <span style={{ display: collapsed ? 'none' : 'block' }}>Navigation</span>
      </button>

      <nav style={{ padding: '0.5rem 0' }}>
        {NAV_ITEMS.map((item) => {
          const active = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                background: active ? 'hsl(var(--accent))' : 'transparent',
                border: 'none',
                color: active ? 'hsl(var(--accent-foreground))' : 'hsl(var(--muted-foreground))',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '0.875rem',
                fontWeight: 500,
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                transition: 'background 0.2s, color 0.2s',
                borderRight: active ? '3px solid hsl(var(--primary))' : 'none',
                marginRight: active ? '-1px' : 0,
              }}
            >
              <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
              <span style={{ display: collapsed ? 'none' : 'block' }}>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div style={{ padding: '1rem', marginTop: 'auto', borderTop: '1px solid', borderColor: 'hsl(var(--border))' }}>
        <p style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))', marginBottom: '0.5rem' }}>
          Version 0.1.0
        </p>
        <p style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))' }}>
          Phase 2: Desktop Foundation
        </p>
      </div>
    </aside>
  );
}
