import { defineConfig } from 'vite'

export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  server: {
    proxy: {
      "/api": "http://localhost:3000",
    },
  },
})