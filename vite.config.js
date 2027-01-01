import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        features: resolve(__dirname, 'features.html'),
        'how-to-buy': resolve(__dirname, 'how-to-buy.html'),
        faq: resolve(__dirname, 'faq.html'),
      },
    },
  },
})
