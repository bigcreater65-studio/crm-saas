import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Deployed at https://bigcreater65-studio.github.io/crm-saas/
export default defineConfig({
  base: '/crm-saas/',
  plugins: [react(), tailwindcss()],
})
