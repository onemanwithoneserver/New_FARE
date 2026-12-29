import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command, isPreview }) => ({
  // GitHub Pages serves the site from /<repository>/.
  base: command === 'build' || isPreview ? '/New_FARE/' : '/',
  plugins: [react(), tailwindcss()],
}))
