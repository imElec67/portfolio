/**
 * Single source of truth for every project shown on the site.
 * Used by the projects grid, the project detail pages, the sitemap and llms.txt.
 *
 * `metaDescription` (max 155 chars) is used for search results, `related` for the
 * "Related projects" links at the bottom of each detail page.
 *
 * Images: drop files into `public/projects/<id>/` using the file names below.
 * They appear on the site automatically at the next build — anything missing
 * is simply not rendered (no broken images, no empty placeholders).
 *   - cover.webp          1600×900, main image shown on the card and at the top of the detail page
 *   - <screenshot>.webp   1600×1000 (16:10), listed in `screenshots`
 */
export const projects = [
  {
    id: 'affluence-dashboard',
    metaDescription:
      'Retail management platform for a sneaker resale store: inventory, payouts, PDF receipts, gift cards and WooCommerce sync. Vue 3, Node.js, MongoDB.',
    related: ['affluence-website'],
    title: 'Affluence Dashboard',
    initials: 'AD',
    year: '2024',
    url: '',
    technologies: ['Vue.js', 'Node.js', 'Express.js', 'MongoDB'],
    shortDescription:
      'Full business management platform for a sneaker resale store — inventory, payouts, receipts, gift cards, till cash, WooCommerce sync, and StockX pricing.',
    description:
      "The operational backbone of Affluence Store — a sneaker and collectibles resale business in Strasbourg. Manages inventory lifecycle (intake → sale → payout), generates PDF receipts and gift cards client-side with jsPDF, reconciles the till register, and syncs stock to WooCommerce automatically. Each depositor has a personal view of their inventory and earnings. Notifications fire over Discord and email when a depositor's item sells. Built with Vue 3, Ant Design Vue 4, Chart.js, Node.js Express, and MongoDB (20 models, 12 route modules).",
    screenshots: [
      { file: 'overview.webp', label: 'Dashboard home — overview' },
      { file: 'inventory.webp', label: 'Inventory management table' },
      { file: 'stats.webp', label: 'Stats — Chart.js analytics' },
      { file: 'receipt.webp', label: 'Receipt PDF preview' },
      { file: 'till-cash.webp', label: 'Till cash management' },
      { file: 'gift-card.webp', label: 'Gift card generation' }
    ]
  },
  {
    id: 'affluence-website',
    metaDescription:
      'Online store of Affluence, the Strasbourg sneaker and streetwear shop I co-founded: authenticated pieces, worldwide delivery, FR/EN, synced stock.',
    related: ['affluence-dashboard'],
    title: 'Affluence Website',
    initials: 'AW',
    year: '2024',
    url: 'https://affluencestore.fr',
    technologies: ['WordPress', 'WooCommerce', 'PHP'],
    shortDescription:
      'Online store of Affluence, the sneaker and streetwear shop I co-founded in Strasbourg: authenticated pieces, easy payment, worldwide delivery and stock shared with the physical store.',
    description:
      'Affluence is the sneaker and streetwear store I co-founded in Strasbourg. I built and run its online store: customers anywhere in the world browse the same authenticated selection as in the shop, pay the way they like, follow their delivery, and the stock stays in sync with the counter through our in-house dashboard.',
    screenshots: [
      { file: 'homepage.webp', label: 'Home page during a seasonal campaign' },
      { file: 'new-arrivals.webp', label: 'New arrivals and favourites' },
      { file: 'product.webp', label: 'Product page' },
      { file: 'about.webp', label: 'About the store' },
      { file: 'mobile.webp', label: 'Mobile version' }
    ]
  },
  {
    id: 'proxcop',
    metaDescription:
      'Website of Proxcop, a private French-speaking sneaker resale community: real-time drop alerts, market advice, guides, member successes and reviews.',
    related: ['pokecop', 'monitor-manager'],
    title: 'Proxcop.com',
    initials: 'PR',
    year: '2024',
    url: 'https://proxcop.com',
    technologies: ['Vue.js', 'Cloudflare'],
    shortDescription:
      'Website of a private sneaker resale community: it presents the alerts, market advice and guides, proves results with member successes and reviews, and leads visitors to subscribe.',
    description:
      'Proxcop is a private French-speaking community for sneaker resellers. I designed and built its website, the first thing a future member sees: it explains the offer clearly, shows real member successes and reviews, and leads the visitor to subscribe, on desktop and mobile.',
    screenshots: [
      { file: 'features.webp', label: 'What members get' },
      { file: 'optimise.webp', label: 'Alerts on computer and phone' },
      { file: 'success.webp', label: 'Member successes' },
      { file: 'reviews.webp', label: 'Member reviews' },
      { file: 'mobile.webp', label: 'Mobile version' }
    ]
  },
  {
    id: 'pokecop',
    metaDescription:
      'Pokecop, a French Pokémon and TCG collectors community: showcase site, TCG news blog, invitations page and the team back office, all built by me.',
    related: ['proxcop', 'monitor-manager'],
    title: 'Pokecop.com',
    initials: 'PO',
    year: '2024',
    url: 'https://pokecop.com',
    technologies: ['Nuxt', 'Node.js', 'MongoDB', 'Cloudflare'],
    shortDescription:
      'Complete web presence of a Pokémon and TCG collectors community: showcase site, news blog, invitations page and a back office where the team publishes on its own.',
    description:
      'Pokecop is a French members-only community for Pokémon and trading card game collectors — "WE BIP, YOU COP". I built its entire web presence: the showcase site that turns visitors into subscribers, a TCG news blog found on Google, a page listing every product sold on invitation, and the private back office the team uses to publish without a developer.',
    screenshots: [
      { file: 'features.webp', label: 'What the community offers' },
      { file: 'reviews.webp', label: 'Member reviews' },
      { file: 'blog.webp', label: 'TCG news blog' },
      { file: 'article.webp', label: 'Blog article' },
      { file: 'invitations.webp', label: 'Products sold on invitation' },
      { file: 'mobile.webp', label: 'Mobile version' }
    ]
  },
  {
    id: 'monitors',
    metaDescription:
      'Go, Python and Node.js monitoring fleet that watches Shopify stores, sitemaps and brand sites for stock drops and alerts Discord in seconds.',
    related: ['monitor-manager', 'proxcop'],
    title: 'Monitors',
    initials: 'MO',
    year: '2024',
    url: '',
    technologies: ['Go', 'Python', 'Node.js'],
    shortDescription:
      'Multi-language scraping fleet (Go, Python, Node.js) that monitors Shopify stores, sitemaps, and brand websites for stock drops — notifying thousands of members via Discord in seconds.',
    description:
      'A suite of purpose-built web scrapers powering the Proxcop and Pokecop alert networks. Each monitor runs an independent fetch → diff → notify → persist loop tailored to its target site. Go monitors handle Shopify products.json polling (detecting new products, new variants, and restocks) and sitemap monitoring (Chrome Hearts). Python handles JS-rendered targets requiring browser emulation and fingerprint bypass. Node.js integrates with platform APIs. All monitors use exponential backoff, disk-persisted state to prevent duplicate notifications, heartbeat pings for liveness verification, and PM2 for production process management.',
    screenshots: [
      { file: 'discord-drop.webp', label: 'Discord notification — new drop' },
      { file: 'discord-restock.webp', label: 'Discord notification — restock' },
      { file: 'pm2.webp', label: 'PM2 process list — production' }
    ]
  },
  {
    id: 'monitor-manager',
    metaDescription:
      'Private control room for the Proxcop and Pokecop monitors: choose what to watch, follow findings in a live feed and check that every monitor runs.',
    related: ['monitors', 'pokecop'],
    title: 'MonitorManager',
    initials: 'MM',
    year: '2024',
    url: '',
    technologies: ['Vue.js', 'Node.js', 'MongoDB'],
    shortDescription:
      'Private control room for the team behind the Proxcop and Pokecop alerts: choose which shops and products to watch, follow findings live and see at a glance that every monitor is running.',
    description:
      'Behind the Proxcop and Pokecop alerts, a fleet of monitors watches online shops day and night. MonitorManager is the private dashboard I built for the team that runs them: they choose what gets watched, follow every finding in a live feed and see at a glance whether each monitor is running, without needing a developer.',
    screenshots: [
      { file: 'login.webp', label: 'Sign-in with Discord' },
      { file: 'keywords.webp', label: 'Websites and keywords to watch' },
      { file: 'feed.webp', label: 'Live feed of findings' },
      { file: 'create-product.webp', label: 'Adding a product to watch' }
    ]
  }
]

export const findProject = (id) => projects.find((p) => p.id === id)
