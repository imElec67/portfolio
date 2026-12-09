// https://nuxt.com/docs/api/configuration/nuxt-config
import { existsSync, readdirSync } from 'node:fs'
import { site } from './data/site.js'
import { projects } from './data/projects.js'

/**
 * Lists the images present in public/projects/ at build time, so pages only
 * render the screenshots that actually exist (see data/projects.js).
 */
const listProjectImages = (): string[] => {
  const dir = 'public/projects'
  if (!existsSync(dir)) return []
  return readdirSync(dir, { recursive: true, encoding: 'utf8' })
    .filter((file) => /\.(webp|avif|png|jpe?g)$/i.test(file))
    .map((file) => file.split('\\').join('/'))
}

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css', '~/assets/css/project-detail.css'],

  runtimeConfig: {
    public: {
      // Override with NUXT_PUBLIC_SITE_URL, no trailing slash.
      siteUrl: 'https://mariusledig.com',
      // Cloudflare Turnstile site key: public by design (it ends up in the HTML).
      // Override with NUXT_PUBLIC_TURNSTILE_SITE_KEY, e.g. Cloudflare's always-pass
      // test key 1x00000000000000000000AA for local tests of the Worker.
      turnstileSiteKey: '0x4AAAAAAGny1MCNBJFSA5Us',
      projectImages: listProjectImages()
    }
  },

  nitro: {
    // Only use the Cloudflare static preset for production builds/generate.
    // During `nuxt dev` it makes the dev server reply 426 to every request,
    // so we fall back to the default node-based dev server locally.
    preset: process.env.NODE_ENV === 'production' ? 'cloudflare-pages-static' : undefined,
    prerender: {
      // /projects -> projects.html: Cloudflare Pages then serves clean URLs without a
      // trailing slash, so canonicals, sitemap and links all point at the final URL.
      autoSubfolderIndex: false,
      failOnError: true,
      crawlLinks: true,
      routes: [
        '/',
        '/projects',
        '/contact',
        ...projects.map((p) => `/projects/${p.id}`),
        '/sitemap.xml',
        '/robots.txt',
        '/llms.txt'
      ]
    }
  },

  // Written to dist/_headers by the Cloudflare preset.
  routeRules: {
    '/**': {
      headers: {
        'X-Frame-Options': 'DENY',
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
        'Strict-Transport-Security': 'max-age=31536000'
      }
    }
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: site.title,
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: site.themeColor },
        { name: 'author', content: site.name },
        { name: 'robots', content: 'index, follow, max-image-preview:large' },
        { property: 'og:site_name', content: site.name },
        { property: 'og:locale', content: site.locale },
        { name: 'twitter:card', content: 'summary_large_image' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'describedby', type: 'text/markdown', href: '/llms.txt' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Bungee&display=swap'
        }
      ]
    }
  }
})
