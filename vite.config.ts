import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      build: {
        outDir: 'dist',
        sourcemap: mode === 'production' ? false : true,
        minify: 'esbuild',
        rollupOptions: {
          output: {
            manualChunks: {
              'three': ['three'],
              'react-dom': ['react-dom'],
              'lucide': ['lucide-react']
            }
          }
        },
        chunkSizeWarningLimit: 1000,
      }
    };
});
