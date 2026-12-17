/**
 * Prerenders every route to static HTML so each URL works when opened
 * directly (and is fully readable by search engines), then writes
 * 404.html, sitemap.xml and robots.txt.
 *
 * Run after `vite build` and `vite build --ssr` (see package.json "build").
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

const template = await readFile(join(dist, 'index.html'), 'utf8')
const { render, routes, siteUrl } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)

const page = (path) => {
  const { html, head } = render(path)
  return template.replace('<!--app-head-->', head).replace('<!--app-html-->', html)
}

for (const r of routes) {
  const file = r.path === '/' ? join(dist, 'index.html') : join(dist, r.path.slice(1), 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, page(r.path))
}
await writeFile(join(dist, '404.html'), page('/404'))

const urls = routes
  .filter((r) => r.sitemap)
  .map((r) => `  <url>\n    <loc>${siteUrl}${r.path === '/' ? '/' : r.path}</loc>\n    <priority>${r.sitemap.priority.toFixed(1)}</priority>\n  </url>`)
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
)
await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)

await rm(ssrDir, { recursive: true, force: true })
console.log(`Prerendered ${routes.length} routes + 404, sitemap.xml and robots.txt`)
