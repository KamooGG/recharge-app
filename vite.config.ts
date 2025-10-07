import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'puntored-recargas',
      filename: 'remoteEntry.js',
      exposes: {
        './RechargeApp': './src/App.tsx',
      },
      shared: {
        react: {},
        'react-dom': {},
        'react-router-dom': {}
      }
    })
  ],
  build: {
    target: 'es2020',
    cssCodeSplit: true
  },
  server: { port: 5173 }
});