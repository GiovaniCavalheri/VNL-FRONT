import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  preview: {
    port: parseInt(process.env.PORT || '4173'),
    host: '0.0.0.0',
    allowedHosts: ['vnl-front-production.up.railway.app'],
  },
  server: {
    port: parseInt(process.env.PORT || '5173'),
    host: '0.0.0.0',
  },
})