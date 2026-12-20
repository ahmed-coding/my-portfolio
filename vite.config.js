import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'

// Vite preview doesn't run Vercel's CDN rules. Exercise the same page routes locally.
function discoveryPreview() {
  const { routes, headers } = JSON.parse(readFileSync(new URL('./vercel.json', import.meta.url)))
  const markdown = routes.find(route => route.dest.endsWith('index.md'))
  const page = new RegExp(markdown.src)
  const acceptsMarkdown = new RegExp(`^(?:${markdown.has[0].value})$`, 'i')
  return {
    name: 'discovery-preview',
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = req.url.split('?')[0]
        if (!page.test(path) || !markdown.methods.includes(req.method)) return next()
        const rule = headers.find(rule => new RegExp(`^${rule.source}$`).test(path))
        for (const { key, value } of rule.headers) res.setHeader(key, value)
        if (acceptsMarkdown.test(req.headers.accept ?? '')) {
          req.url = path.replace(page, markdown.dest)
          for (const [key, value] of Object.entries(markdown.headers)) res.setHeader(key, value)
        }
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), discoveryPreview()],
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false
  }
})
