import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite config: enable React fast refresh/plugin defaults
export default defineConfig({
  plugins: [react()],
})

