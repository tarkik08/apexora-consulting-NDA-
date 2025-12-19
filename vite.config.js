import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// REPLACE 'apexora-website' WITH YOUR EXACT REPO NAME
export default defineConfig({
  plugins: [react()],
  base: '/apexora-consulting-NDA-/', 
})