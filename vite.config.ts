import { existsSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',
  define: {
    'import.meta.env.VITE_F1_COVER': JSON.stringify(
      existsSync('public/assets/F1_car.png') ? '/assets/F1_car.png' : '',
    ),
  },
  server: { fs: { deny: ['.env*', '**/.git/**', '**/.qa/**'] } },
})
