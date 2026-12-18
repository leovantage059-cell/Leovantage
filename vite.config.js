import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      ignored: [
        /[/\\](video-studio|video-intro-assets|Founder Image)([/\\]|$)/,
      ],
    },
  },
})
