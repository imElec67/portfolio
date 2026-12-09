/**
 * Worker entry point.
 *
 * Static files (the pre-rendered site in dist/) are served directly by Cloudflare;
 * this script only runs for /api/* (see assets.run_worker_first in wrangler.jsonc).
 */
import { handleContact } from './contact.js'

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url)

    if (pathname === '/api/contact') {
      if (request.method !== 'POST') {
        return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } })
      }
      return handleContact(request, env)
    }

    // Anything else under /api/ falls back to the static site (404 page).
    return env.ASSETS.fetch(request)
  }
}
