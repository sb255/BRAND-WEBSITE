import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],

  base: '/',

  server: {
    host: '0.0.0.0',

    proxy: {
      '/api': {
        target: 'http://172.18.0.4:3000',
        changeOrigin: true,
      },

      '/backend': {
        target: 'http://172.18.0.4:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/backend/, ''),
      },
    },
  },
})
