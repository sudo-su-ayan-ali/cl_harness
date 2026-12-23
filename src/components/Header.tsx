interface HeaderProps {
  title: string;
  onThemeToggle: () => void;
  theme: string;
}

export function Header({ title, onThemeToggle, theme }: HeaderProps) {
  return (
    <header className="page-header" style={{ paddingBottom: '1rem', borderBottom: '1px solid', borderColor: 'hsl(var(--border))' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <h1 style={{ fontSize: '1.25rem', fontWeight: 600, margin: 0 }}>{title}</h1>
        <span
          style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: theme === 'dark' ? '#10b981' : '#22c55e',
            display: 'inline-block',
          }}
        />
      </div>
      <button
        onClick={onThemeToggle}
        style={{
          background: 'none',
          border: '1px solid hsl(var(--border))',
          borderRadius: 'calc(var(--radius))',
          padding: '0.5rem',
          cursor: 'pointer',
          color: 'hsl(var(--muted-foreground))',
        }}
        title="Toggle theme"
      >
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>
    </header>
  );
}
