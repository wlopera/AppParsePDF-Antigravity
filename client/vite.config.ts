import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:3001',
      '/download': 'http://localhost:3001',
      '/download-cut': 'http://localhost:3001'
    }
  }
})
