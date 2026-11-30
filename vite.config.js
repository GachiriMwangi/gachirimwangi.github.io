import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',
  ssgOptions: {
    // 'defer' (not 'async'): the app must run after the inline hydration
    // scripts at the end of <body>, or the loader-data manifest URL is undefined.
    script: 'defer',
    formatting: 'minify',
  },
})
