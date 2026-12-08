import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const publishAsIndex = {
  name: 'publish-as-index',
  enforce: 'post',
  generateBundle(_, bundle) {
    const sourceName = Object.keys(bundle).find((name) => name.endsWith('index.source.html'))
    if (!sourceName) return

    const html = bundle[sourceName]
    html.fileName = 'index.html'
  },
}

export default defineConfig({
  base: '/site-apple/',
  plugins: [react(), publishAsIndex],
  build: {
    rollupOptions: {
      input: resolve(process.cwd(), 'index.source.html'),
    },
  },
})
