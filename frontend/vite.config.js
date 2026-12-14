import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Port 5173 is the client origin allowed by the backend's CORS_ORIGIN
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, strictPort: true },
})
