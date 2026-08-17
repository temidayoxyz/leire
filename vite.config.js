import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/leire/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        objects: resolve(__dirname, 'objects.html'),
        studio: resolve(__dirname, 'studio.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})
