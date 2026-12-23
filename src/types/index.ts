/**
 * Shared TypeScript types for Multi-Account AI Desktop.
 *
 * Phase 2: Desktop Foundation - foundational types only.
 * Provider, MCP, and SSH types are added in Phase 3+.
 */

export type Theme = 'dark' | 'light';

export type AppView = 'dashboard' | 'accounts' | 'settings';

export interface ProviderIdentity {
  id: string;
  provider: 'anthropic' | 'openai' | 'google' | 'meta';
  name: string;
  status: 'configured' | 'pending' | 'error';
  createdAt: string;
}

export interface AppConfig {
  theme: Theme;
  autoCheckUpdates: boolean;
  sendUsageData: boolean;
}

export const DEFAULT_CONFIG: AppConfig = {
  theme: 'dark',
  autoCheckUpdates: true,
  sendUsageData: true,
};
