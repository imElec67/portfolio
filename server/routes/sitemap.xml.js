import { projects } from '~~/data/projects.js'

// Pre-rendered at build time (see nitro.prerender.routes in nuxt.config.ts).
// No <lastmod>: a build date on every URL carries no information for crawlers.
export default defineEventHandler((event) => {
  const siteUrl = getSiteUrl()

  const pages = ['/', '/projects', '/contact', ...projects.map((p) => `/projects/${p.id}`)]

  const urls = pages
    .map((path) => `  <url>\n    <loc>${siteUrl}${path}</loc>\n  </url>`)
    .join('\n')

  setResponseHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
})
