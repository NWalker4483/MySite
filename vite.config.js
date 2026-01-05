
// vite.config.js
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import VueDevTools from 'vite-plugin-vue-devtools'
import fs from 'fs'

export default defineConfig({
    plugins: [
      vue(),
    VueDevTools()

  ],
  assetsInclude: ['**/*.md'],
  base: '/',
  server: {
    historyApiFallback: true,
    fs: {
      allow: ['..']
    }
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  build: {
    outDir: '/var/www/nilewalker.com',
    emptyOutDir: true
  }
})
