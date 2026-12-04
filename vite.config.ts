import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    allowedHosts: ['8fce-2409-40f3-209f-ac87-8d47-2ee0-3a1f-239.ngrok-free.app'],
  },
})
