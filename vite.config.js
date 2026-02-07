import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/cordis': {
        target: 'https://cordis.europa.eu',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/cordis/, ''),
      },
      '/api/europa': {
        target: 'https://data.europa.eu',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/europa/, ''),
      },
    },
  },
})
