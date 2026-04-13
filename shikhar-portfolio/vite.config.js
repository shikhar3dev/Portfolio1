import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three-core'
          if (id.includes('@react-three/fiber') || id.includes('@react-three/drei')) return 'r3f-stack'
          if (id.includes('framer-motion')) return 'motion'
          return undefined
        },
      },
    },
  },
})
