import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Relative base keeps asset, audio, and image paths working on GitHub Pages
// whether the site is served from a user page or a project subdirectory.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/shagufta-abdul-wedding/',
})
