import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode, isSsrBuild }) => ({
  base: mode === 'development' ? '/' : '/portfolio/',
  plugins: [
    tailwindcss(),
    react()
  ],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    testTimeout: 15000
  },
  build: isSsrBuild
    ? undefined
    : {
        rollupOptions: {
          output: {
            manualChunks(id) {
              if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/') || id.includes('node_modules/scheduler/')) {
                return 'react-vendor';
              }
              if (id.includes('node_modules/framer-motion')) {
                return 'motion';
              }
              if (id.includes('node_modules/lucide-react') || id.includes('node_modules/react-icons')) {
                return 'icons';
              }
              return undefined;
            }
          }
        }
      }
}))
