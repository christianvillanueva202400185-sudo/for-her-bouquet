import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Relative base: works when opened locally from dist/, previewed,
  // or deployed to a GitHub Pages subfolder — no path-mismatch bugs.
  base: './',
  server: {
    allowedHosts: true,
  },
})
