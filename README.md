# Portfolio — Marius Ledig

Personal portfolio of Marius Ledig, Full Stack Developer & Entrepreneur: resume, projects and contact form.
"Dark dojo" theme (deep brown, red → amber gradients, Bungee + Montserrat), statically generated with
Nuxt and hosted on Cloudflare Pages.

## Stack

- **Nuxt 4.7** (Vue 3.5, Vite 8 bundled by Nuxt), plain JavaScript, plain CSS (no framework)
- **Static generation** (`nuxt generate`, preset `cloudflare-pages-static`) — every page is pre-rendered HTML
- **Cloudflare Pages Function** for the contact form (`functions/api/contact.js`)
- **Cloudflare Turnstile** (captcha) + **Cloudflare Email Service** (email delivery)

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run generate` | Production build into `dist/` (static HTML + `_headers`) |
| `npm run preview` | Serves `dist/` with Wrangler, exactly like Cloudflare Pages (including `/api/contact`) |
| `npm run assets` | Regenerates the favicons, the Open Graph image and the compressed hero (`scripts/generate-assets.mjs`) |

## Project structure

```
portfolio/
├── data/
│   ├── site.js              # identity: name, title, description, links (single source of truth)
│   └── projects.js          # every project: texts, technologies, links, screenshots, related projects
├── pages/
│   ├── index.vue            # home / resume
│   ├── projects/index.vue   # projects grid with technology filter
│   ├── projects/[id].vue    # project detail page (header, detail component, screenshots, related)
│   └── contact.vue          # contact form (Turnstile) + direct links
├── components/
│   ├── ProjectCard.vue      # card used in the projects grid
│   ├── Particles.vue        # animated background
│   └── projects/*.vue       # long-form content of each project
├── composables/
│   ├── usePageSeo.js        # title, description, canonical, Open Graph, Twitter per page
│   └── useProjectImages.js  # only renders project images that exist in public/projects/
├── server/routes/           # sitemap.xml, robots.txt, llms.txt (generated at build time)
├── functions/api/contact.js # Cloudflare Pages Function: validation + captcha + email
├── scripts/generate-assets.mjs
├── assets/css/
│   ├── main.css             # theme variables, layout, shared components
│   └── project-detail.css   # building blocks of the project pages
├── public/                  # favicons, og-image.png, manifest, project images
├── layouts/default.vue      # header, mobile menu, footer
└── error.vue                # 404 / error page
```

## Editing content

- **Personal info, title, links** → `data/site.js`
- **Projects** (titles, descriptions, technologies, live URL, related projects) → `data/projects.js`
  A new project also needs a content component in `components/projects/` registered in `pages/projects/[id].vue`.
- **Resume** (skills, experience, education, EIP) → `pages/index.vue`
- **Theme** → CSS variables at the top of `assets/css/main.css`

### Project images

Drop images into `public/projects/<project-id>/` with the file names listed in `data/projects.js`.
They appear automatically at the next build; missing images are simply not shown.

| File | Size | Used for |
|---|---|---|
| `cover.webp` | 1600×900 | project card + top of the detail page + social preview |
| `<screenshot>.webp` | 1600×1000 (16:10) | "Screenshots" gallery of the detail page |

Export screenshots as WebP (quality ~80) to keep pages light.

## Contact form setup (Cloudflare)

The form posts to `/api/contact`, which checks the Turnstile captcha and sends the message through
Cloudflare Email Service. Sending to a **verified destination address** of your account is free on every
Cloudflare plan (Workers Free included), which is exactly the contact-form case.

Prerequisite: the domain is on Cloudflare.

1. **Turnstile** — Cloudflare dashboard → Turnstile → *Add widget* with your domain. You get a site key and a secret key.
2. **Email Service** — Cloudflare dashboard → Email Service:
   - onboard your domain as a **sending domain** (Cloudflare adds the DNS records);
   - add the address that will receive the messages as a **destination address** and click the confirmation link it receives.
3. **API token** — *My Profile → API Tokens → Create Token*, custom token with the **email sending** permission
   on your account. Note your **Account ID** (shown on the account home page).
4. **Cloudflare Pages** → your project → *Settings* → *Variables and Secrets*:

| Variable | Type | Value |
|---|---|---|
| `NUXT_PUBLIC_TURNSTILE_SITE_KEY` | build variable | Turnstile site key |
| `NUXT_PUBLIC_SITE_URL` | build variable | `https://your-domain` (no trailing slash) |
| `TURNSTILE_SECRET_KEY` | secret | Turnstile secret key |
| `CF_EMAIL_API_TOKEN` | secret | API token with the email sending permission |
| `CF_ACCOUNT_ID` | variable | Cloudflare account ID |
| `CONTACT_TO` | variable | the verified destination address that receives the messages |
| `CONTACT_FROM` | variable | sender on the onboarded domain, e.g. `contact@your-domain` |

Redeploy after adding variables. Locally, the Turnstile **test** site key is used (it always passes).
To test the function end to end:

```bash
npm run generate
npx wrangler pages dev dist --binding TURNSTILE_SECRET_KEY=1x0000000000000000000000000000000AA --binding CF_EMAIL_API_TOKEN=xxx --binding CF_ACCOUNT_ID=xxx --binding CONTACT_TO=you@example.com --binding CONTACT_FROM=contact@your-domain
```

## SEO & AI crawlers

- Per-page title, description, canonical, Open Graph and Twitter tags (`usePageSeo`)
- JSON-LD: `Person`, `WebSite`, `ProfilePage` on the home page; `CreativeWork` + `BreadcrumbList` on each project
- `sitemap.xml`, `robots.txt` (every crawler allowed, AI crawlers listed explicitly) and `llms.txt`, all generated from `data/`
- Clean URLs without trailing slash (`autoSubfolderIndex: false`), real 404 status for unknown pages
- Security headers via `routeRules` → `dist/_headers`

**Cloudflare setting to check:** *Security → Bots / AI Crawl Control* can block AI crawlers at the edge whatever
`robots.txt` says, and *managed robots.txt* can prepend disallow rules. Keep both off for the site to be readable by AI assistants.

## Deployment

Cloudflare Pages, connected to this repository:

- Build command: `npm run generate`
- Output directory: `dist`
- The `functions/` folder is deployed automatically as Pages Functions.
