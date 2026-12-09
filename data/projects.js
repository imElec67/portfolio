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
      'Self-hosted WooCommerce store for Affluence Store: 4 shipping carriers, 3 payment gateways, PDF invoices, FR/EN and live sync with the dashboard.',
    related: ['affluence-dashboard'],
    title: 'Affluence Website',
    initials: 'AW',
    year: '2024',
    url: 'https://affluencestore.fr',
    technologies: ['WordPress', 'WooCommerce', 'PHP'],
    shortDescription:
      'Self-hosted WordPress WooCommerce store on a LEMP VPS — multi-carrier shipping, 3 payment gateways, PDF invoices, multilingual FR/EN, and live sync with the Affluence Dashboard.',
    description:
      'The customer-facing e-commerce store for Affluence Store, a French sneaker and streetwear resale shop. Built on WordPress + WooCommerce with the Elessi Theme and Elementor, hosted on a self-managed LEMP VPS with LiteSpeed Cache for full-page and object caching. Integrates Colissimo, Mondial Relay, InPost, and Chronopost for multi-carrier checkout, with Stripe, PayPal, and WooPayments for payment processing. PDF invoices generate automatically via the WooCommerce PDF Invoices & Packing Slips plugin. TranslatePress handles FR/EN localisation. Inventory and orders sync bidirectionally with the Affluence Dashboard over the WooCommerce REST API.',
    screenshots: [
      { file: 'homepage.webp', label: 'Homepage hero slider' },
      { file: 'shop.webp', label: 'Product catalogue / shop page' },
      { file: 'product.webp', label: 'Product detail page' },
      { file: 'checkout.webp', label: 'Checkout — shipping selection' },
      { file: 'invoice.webp', label: 'PDF invoice example' },
      { file: 'mobile.webp', label: 'Mobile view' }
    ]
  },
  {
    id: 'proxcop',
    metaDescription:
      'Landing page for a private sneaker alert community: real-time stock alerts, release guides and marketplace monitoring. Vue 3, Vite SSG, Cloudflare.',
    related: ['pokecop', 'monitors'],
    title: 'Proxcop.com',
    initials: 'PR',
    year: '2024',
    url: 'https://proxcop.com',
    technologies: ['Vue.js'],
    shortDescription:
      'Showcase website for a private sneakers automation community — real-time stock alerts, release guides, marketplace monitoring, and market analysis.',
    description:
      'Conversion-focused landing page for a private sneakers automation Discord community. The site covers all alert types (Nike, Adidas, SNKRS, Foot Locker), marketplace automation (Vinted, Leboncoin, eBay), in-store drop intel, release calendars, and price-error hunting. Built with Vue 3, Vite SSG, SCSS, and deployed on Cloudflare Workers for sub-50ms global TTFB. Scroll animations run entirely through a custom Intersection Observer composable — no external animation library.',
    screenshots: [
      { file: 'hero.webp', label: 'Hero section — desktop' },
      { file: 'features.webp', label: 'Features grid' },
      { file: 'mobile.webp', label: 'Mobile view' }
    ]
  },
  {
    id: 'pokecop',
    metaDescription:
      'Landing page for a Pokémon TCG alert community: instant restock alerts, marketplace deals and in-store drop intel. Vue 3, Vite SSG, Cloudflare.',
    related: ['proxcop', 'monitors'],
    title: 'Pokecop.com',
    initials: 'PO',
    year: '2024',
    url: 'https://pokecop.com',
    technologies: ['Vue.js'],
    shortDescription:
      'Landing page for a Pokémon TCG alert community — instant restock notifications, marketplace deal hunting, in-store drop intel, and market analysis.',
    description:
      'Showcase site for a private Pokémon TCG and collectibles automation Discord community — tagline "WE BIP, YOU COP". The site covers instant alerts for TCG booster boxes and One Piece packs, marketplace automation on Vinted and Leboncoin, in-store drop information, LEGO and Funko coverage, price-error hunting, and market analysis. Member reviews are loaded from a JSON file. Built with Vue 3, Vite SSG, SCSS, and deployed on Cloudflare Workers. Below-the-fold sections lazy-load via defineAsyncComponent + Suspense. All animations use a custom composable built on Intersection Observer.',
    screenshots: [
      { file: 'hero.webp', label: 'Hero — "WE BIP, YOU COP"' },
      { file: 'features.webp', label: '8-feature grid' },
      { file: 'reviews.webp', label: 'Member reviews carousel' },
      { file: 'mobile.webp', label: 'Mobile view' }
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
      'Admin panel for the Proxcop and Pokecop monitoring fleet: websites, products and Discord webhooks, with Discord OAuth. Vue 3, Node.js, MongoDB.',
    related: ['monitors', 'pokecop'],
    title: 'MonitorManager',
    initials: 'MM',
    year: '2024',
    url: '',
    technologies: ['Vue.js', 'Node.js', 'MongoDB'],
    shortDescription:
      'Admin control plane for the Proxcop and Pokecop monitoring ecosystems — manage websites, products, and Discord webhook targets with Discord OAuth authentication.',
    description:
      'Administrative dashboard for Proxcop and Pokecop staff to configure the monitoring infrastructure. Follows a clear hierarchy: Websites → Products → Webhooks. Staff define which sites to monitor, configure each product (URL, keywords, variants), and assign Discord webhook destinations per product. Access is gated to Discord guild members via OAuth — no separate user system needed. Every CRUD operation fires an audit webhook to an admin Discord channel. Real-time updates between the dashboard and monitor processes run over Socket.io. Built with Vue 3, Ant Design Vue 4, Node.js, Express 5, and MongoDB.',
    screenshots: [
      { file: 'login.webp', label: 'Login — Discord OAuth screen' },
      { file: 'products.webp', label: 'Dashboard — products table' },
      { file: 'create-product.webp', label: 'Create product modal' },
      { file: 'websites.webp', label: 'Website management sidebar' }
    ]
  }
]

export const findProject = (id) => projects.find((p) => p.id === id)
