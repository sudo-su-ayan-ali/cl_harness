import { useState } from 'react';

/**
 * Multi-Account AI Desktop - Phase 2: Desktop Foundation
 *
 * App shell with navigation between the foundational screens:
 * - Dashboard (chat workspace placeholder)
 * - Account Management (multi-provider identity configuration)
 * - Settings (application settings + theme toggle)
 *
 * Provider connections, MCP integration, and SSH remote execution
 * are Phase 3+ features and are not yet implemented.
 */

import { Dashboard } from './pages/Dashboard';
import { AccountManagement } from './pages/AccountManagement';
import { Settings } from './pages/Settings';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { useTheme } from './hooks/useTheme';

type View = 'dashboard' | 'accounts' | 'settings';

export default function App() {
  const [view, setView] = useState<View>('dashboard');
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="container" data-theme={theme}>
      <Sidebar currentView={view} onSelect={setView} />
      <div className="main-content">
        <Header
          title={viewTitle(view)}
          onThemeToggle={toggleTheme}
          theme={theme}
        />
        <main>
          {view === 'dashboard' && <Dashboard />}
          {view === 'accounts' && <AccountManagement />}
          {view === 'settings' && <Settings />}
        </main>
      </div>
    </div>
  );
}

function viewTitle(view: View): string {
  switch (view) {
    case 'dashboard':
      return 'Chat Workspace';
    case 'accounts':
      return 'Account Management';
    case 'settings':
      return 'Settings';
    default:
      return 'Multi-Account AI Desktop';
  }
}
