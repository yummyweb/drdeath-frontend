// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['drdeath-update.fly.dev', '.fly.dev'],
    host: '0.0.0.0', // Listen on all network interfaces
    port: 5173,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    }
  },
  esbuild: {
    loader: 'jsx',
    include: [
      "src/**/*.js",
      "src/**/*.jsx",
      "src/**/*.tsx",
    ],
  },
});
