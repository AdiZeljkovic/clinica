import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

// Lokalno API je na localhost:4000; u docker-compose.dev.yml je to http://api:4000
const API_TARGET = process.env.API_PROXY_TARGET || 'http://localhost:4000';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
      proxy: {
        '/api': {
          target: API_TARGET,
          changeOrigin: true,
        },
        // slike uploadane iz admina (/uploads/...) servira API — kao nginx u produkciji
        '/uploads': {
          target: API_TARGET,
          changeOrigin: true,
        },
      },
    },
    build: {
      rollupOptions: {
        output: {
          // Vendor odvojen od app koda — bolji cache i manji inicijalni parse
          manualChunks: {
            react: ['react', 'react-dom', 'react-router-dom'],
            motion: ['motion'],
            icons: ['lucide-react'],
          },
        },
      },
    },
  };
});
