import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import cesium from 'vite-plugin-cesium'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/multiMap/',
  plugins: [vue(), cesium()],
  server: {
    host: true,
    port: 5173,
    open: false
  },
  build: {
    chunkSizeWarningLimit: 4096
  }
})
