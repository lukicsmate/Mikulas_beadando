import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // React Bootstrap is currently resolved from the parent project. Ensure it
  // uses this app's React instance until dependencies are installed locally.
  resolve: {
    dedupe: ['react', 'react-dom'],
  },
})
