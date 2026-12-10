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
      'In-house software running Affluence, a Strasbourg sneaker store: consignment, counter sales, till, stock, website sync and depositor accounts.',
    related: ['affluence-website'],
    title: 'Affluence Dashboard',
    year: '2024',
    url: '',
    technologies: ['Vue.js', 'Node.js', 'Express.js', 'MongoDB'],
    shortDescription:
      'The in-house software our sneaker store runs on: it follows every consigned pair until its owner is paid, handles counter sales and the till, and keeps the website stock in sync.',
    description:
      'At Affluence, our Strasbourg sneaker store, much of the stock belongs to customers who leave their pairs with us on consignment. I built the software the shop runs on: it follows every pair from arrival to payout, handles sales and the till at the counter, keeps the online store in sync and gives each depositor a space to follow their sales.',
    screenshots: [
      { file: 'login.webp', label: 'Sign-in for the team and depositors' },
      { file: 'home.webp', label: 'Depositor space: items and earnings' },
      { file: 'stock.webp', label: 'The whole shop stock, with filters' },
      { file: 'walls.webp', label: 'Shop walls layout' },
      { file: 'stats.webp', label: 'Yearly sales and margin' },
      { file: 'stockx.webp', label: 'Prices compared with the resale market' },
      { file: 'rotation.webp', label: 'Duplicates and pairs to bring back to the shop' },
      { file: 'verified.webp', label: 'Certificates of authenticity' },
      { file: 'scout.webp', label: 'Finding a product from its barcode' }
    ]
  },
  {
    id: 'affluence-website',
    metaDescription:
      'Online store of Affluence, the Strasbourg sneaker and streetwear shop I co-founded: authenticated pieces, worldwide delivery, FR/EN, synced stock.',
    related: ['affluence-dashboard'],
    title: 'Affluence Website',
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
    id: 'plomberie-mrz',
    metaDescription:
      'Website of a plumber in Vendenheim and Strasbourg, built to make the phone ring: call button everywhere, before/after photos, Google reviews.',
    related: ['affluence-website', 'pokecop'],
    title: 'Plomberie MRZ',
    year: '2026',
    url: 'https://plomberie-mrz.fr',
    technologies: ['Nuxt', 'Tailwind CSS', 'Cloudflare'],
    shortDescription:
      'Website of a plumbing and heating company near Strasbourg, built with one goal: make the phone ring. Every page leads to a call, backed by real before/after photos and Google reviews.',
    description:
      'PLOMBERIE SANITAIRE MRZ is a plumbing and heating company based in Vendenheim, north of Strasbourg, on call day and night. I designed and built its website with a single goal: make the phone ring. It presents the services, proves the quality of the work with real photos and Google reviews, and puts the phone number one tap away on every page.',
    screenshots: [
      { file: 'home.webp', label: 'Home page: the phone number first', inline: true },
      { file: 'services.webp', label: 'From emergencies to planned work', inline: true },
      { file: 'service-page.webp', label: 'One page per service', inline: true },
      { file: 'before-after.webp', label: 'Before and after: drag to compare', inline: true },
      { file: 'reviews.webp', label: 'Google reviews, refreshed at every update', inline: true },
      { file: 'zone.webp', label: 'The area covered, on a map', inline: true },
      { file: 'contact.webp', label: 'Contact: phone first, e-mail for quotes', inline: true },
      { file: 'mobile.webp', label: 'Mobile version, with the call bar always visible', inline: true }
    ]
  },
  {
    id: 'proxcop',
    metaDescription:
      'Website of Proxcop, a private French-speaking sneaker resale community: real-time drop alerts, market advice, guides, member successes and reviews.',
    related: ['pokecop', 'monitor-manager'],
    title: 'Proxcop.com',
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
      'Monitors watching online shops and marketplaces day and night: Discord alerts for restocks and a live feed of new listings, run by a non-technical team.',
    related: ['monitor-manager'],
    title: 'Monitors',
    year: '2024',
    url: '',
    technologies: ['Go', 'Python'],
    shortDescription:
      'Programs that watch online shops and second-hand marketplaces day and night, and report every restock or good deal the moment it appears.',
    description:
      'In the sneaker and collectibles world, the best deals last minutes. I built monitors that watch online shops and marketplaces day and night and report every new product, restock or underpriced listing the moment it appears.',
    screenshots: [
      { file: 'architecture.webp', label: 'How the monitors fit together', inline: true },
      { file: 'terminal.webp', label: 'Automated tests: every case is checked before going live', inline: true },
      { file: 'code.webp', label: 'Spotting a new size, a restock or a sell-out', inline: true },
      { file: 'loop.webp', label: 'What a monitor does, every few seconds', inline: true }
    ]
  },
  {
    id: 'monitor-manager',
    metaDescription:
      'Private control room for the Proxcop and Pokecop monitors: choose what to watch, follow findings in a live feed and check that every monitor runs.',
    related: ['monitors', 'pokecop'],
    title: 'MonitorManager',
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
  },
  {
    id: 'pitch-it',
    metaDescription:
      'Pitch It, an AI presentation coach built by a team of 7 at Epitech: upload a pitch, get feedback on posture, silences and repeated words.',
    related: ['affluence-dashboard'],
    title: 'Pitch It',
    year: '2023',
    url: '',
    technologies: ['Vue.js', 'Node.js', 'Python', 'MongoDB'],
    shortDescription:
      'An AI presentation coach, built by a team of seven as our Epitech final-year project: record your pitch, and get objective feedback on your body language and your speech.',
    description:
      'Pitch It is an AI presentation coach, our Epitech final-year project built by a team of seven. You upload a video or audio recording of your pitch, and it gives objective feedback on your body language and your speech. I built the results pages that turn the AI\'s findings into something a coach reads at a glance.',
    screenshots: [
      { file: 'analysis.webp', label: 'How a pitch is analysed', inline: true },
      { file: 'results.webp', label: 'From the AI\'s raw data to the results page', inline: true }
    ]
  }
]

export const findProject = (id) => projects.find((p) => p.id === id)
