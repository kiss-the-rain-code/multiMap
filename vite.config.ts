import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import cesium from 'vite-plugin-cesium'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/multiMap/',
  plugins: [vue(), cesium(), {
      name: 'fix-cesium-path',
      transformIndexHtml(html) {
        return html.replace(/"\/cesium\//g, `"/multiMap/cesium/`)
                   .replace(/'\/cesium\//g, `'/multiMap/cesium/`)
      }
    }],
  server: {
    host: true,
    port: 5173,
    open: false
  },
  build: {
    chunkSizeWarningLimit: 4096
  }
})
