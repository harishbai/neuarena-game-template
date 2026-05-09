import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import tsconfigPaths from 'vite-tsconfig-paths'

// Standard Vite SPA — no SSR, no Cloudflare Workers.
// DO NOT replace this with @lovable.dev/vite-tanstack-config.
export default defineConfig({
  plugins: [react(), tailwindcss(), tsconfigPaths()],
})
