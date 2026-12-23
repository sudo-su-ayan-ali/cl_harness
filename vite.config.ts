import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
// Note: @tauri-apps/cli/vite plugin is omitted here because the Tauri CLI
// vite plugin requires system dev libraries (libwebkit2gtk-4.1-dev) that are
// not available in this environment. The plugin is only needed for `tauri dev`
// and `tauri build` commands, not for the React/TypeScript foundation code.
// Add it back once system dependencies are available:
// import tauri from '@tauri-apps/cli/vite';
// plugins: [react(), tauri()],
export default defineConfig({
  plugins: [react()],
  clearScreen: false,
  server: {
    port: 1420,
    strictPort: true,
  },
  build: {
    outDir: '../src-tauri/gen/dist',
    emptyOutDir: true,
  },
});
