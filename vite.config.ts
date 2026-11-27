/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Necessario perché il sito viene pubblicato su
  // https://<utente>.github.io/latino-verbi/ e non alla radice del dominio.
  base: '/latino-verbi/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test-setup.ts',
  },
})
