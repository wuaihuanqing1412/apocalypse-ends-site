import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 相对路径 base，方便直接丢到 GitHub Pages / Cloudflare Pages / 任意子目录
export default defineConfig({
  base: './',
  plugins: [react(), {
    name: 'mythwoven-workshop',
    async configureServer(server) {
      const { attachWorkshop } = await import('./server/local.mjs')
      attachWorkshop(server)
    },
    async configurePreviewServer(server) {
      const { attachWorkshop } = await import('./server/local.mjs')
      attachWorkshop(server)
    },
  }],
  server: {
    watch: { ignored: ['**/.workshop/**', '**/.wrangler/**'] },
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.workshop/**', '**/.dev.vars*', '**/.wrangler/**'] },
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
  },
})
