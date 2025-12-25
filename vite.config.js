import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
   build: {
    outDir: 'build', 
    // optionally you can also enable brotli if you want
    // brotliSize: true,
  },
})
