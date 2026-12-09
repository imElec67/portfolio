<template>
  <div class="project-content">

    <!-- Overview -->
    <div class="detail-section">
      <h2>Overview</h2>
      <p>
        Proxcop is the public-facing showcase website for a private sneakers automation Discord community.
        The platform aggregates real-time stock intelligence from the most in-demand sneaker retailers —
        Nike, Adidas, SNKRS, Foot Locker, and more — and surfaces them to members as instant alerts.
        Beyond alerts, the site serves as the community's entry point: members learn what the group does,
        how it works, and how to subscribe via the integrated Whop storefront link.
      </p>
      <p>
        The site was designed to convert visitors quickly — one clear hero, feature proof points, social
        proof from real members, and a single CTA. Performance was a priority: static-site generation
        with Vite SSG, WebP images with lazy loading, and deployment on Cloudflare Workers keep load times
        well under a second globally.
      </p>
    </div>

    <!-- Key Features -->
    <div class="detail-section">
      <h2>Key Features</h2>
      <div class="feature-grid">
        <div class="feature-card">
          <span class="feature-icon" aria-hidden="true">IS</span>
          <h3 class="card-title">Instant Stock Alerts</h3>
          <p>Real-time notifications the moment high-demand sneakers restock or drop on Nike, Adidas, Foot Locker, and more. Members are notified before the product page even loads for regular users.</p>
        </div>
        <div class="feature-card">
          <span class="feature-icon" aria-hidden="true">RC</span>
          <h3 class="card-title">Release Calendars</h3>
          <p>Comprehensive upcoming release guides with dates, retail prices, and expected resale value. Members prepare their setups in advance and never miss a drop.</p>
        </div>
        <div class="feature-card">
          <span class="feature-icon" aria-hidden="true">MA</span>
          <h3 class="card-title">Market Analysis</h3>
          <p>Historical data and live resale tracking from StockX, GOAT, and Vinted. Price evolution charts help members decide when to buy, hold, or sell their pairs.</p>
        </div>
        <div class="feature-card">
          <span class="feature-icon" aria-hidden="true">MP</span>
          <h3 class="card-title">Marketplace Automation</h3>
          <p>Monitors Vinted, Leboncoin, and eBay for mispriced listings. Members get alerts on price errors and below-market deals before the broader market notices.</p>
        </div>
        <div class="feature-card">
          <span class="feature-icon" aria-hidden="true">ID</span>
          <h3 class="card-title">In-Store Drop Coverage</h3>
          <p>Physical store drop information including location, queue time estimates, and staff allocations — critical for limited regional releases not available online.</p>
        </div>
        <div class="feature-card">
          <span class="feature-icon" aria-hidden="true">AC</span>
          <h3 class="card-title">Active Community</h3>
          <p>Private Discord server with moderators, verified buyers, and success channels. Members share wins, cooking advice, and early intel from physical stores.</p>
        </div>
      </div>
    </div>

    <!-- Tech Stack -->
    <div class="detail-section">
      <h2>Tech Stack</h2>
      <div class="tech-list">
        <div class="tech-item">
          <span class="tech-name">Vue 3</span>
          <span class="tech-desc">Composition API, defineAsyncComponent for code splitting, Suspense for async sections</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">Vite + Vite SSG</span>
          <span class="tech-desc">Static site generation — pre-rendered HTML for instant first paint, no JS required to show content</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">SCSS</span>
          <span class="tech-desc">Custom design system with variables, responsive mixins (mobile / tablet / desktop / wide), and easing tokens</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">Cloudflare Workers</span>
          <span class="tech-desc">Static asset hosting via wrangler — global edge CDN, &lt;50ms TTFB worldwide</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">Intersection Observer</span>
          <span class="tech-desc">Custom useAnimation() composable triggers scroll-based entry animations without any animation library</span>
        </div>
      </div>
    </div>

    <!-- Architecture -->
    <div class="detail-section">
      <h2>Architecture Highlights</h2>
      <div class="arch-list">
        <div class="arch-item">
          <h3 class="card-title">Static-First Performance</h3>
          <p>
            Vite SSG pre-renders every page at build time. Visitors receive complete HTML immediately —
            no blank screens, no layout shift. Combined with Cloudflare's edge network, the site serves
            from the closest data center to each visitor globally.
          </p>
        </div>
        <div class="arch-item">
          <h3 class="card-title">Lazy-Loaded Sections</h3>
          <p>
            Below-the-fold sections (Success stories, Reviews, Terms modals) are loaded with
            <code>defineAsyncComponent()</code> and wrapped in Vue <code>&lt;Suspense&gt;</code>.
            Initial JS bundle is kept lean — users only download code for what they scroll to.
          </p>
        </div>
        <div class="arch-item">
          <h3 class="card-title">Zero-Dependency Animation</h3>
          <p>
            All scroll-triggered animations use a custom <code>useAnimation()</code> composable built on
            the native Intersection Observer API. No GSAP, no AOS, no external library — saving ~80KB
            from the bundle while achieving smooth, performant entrance animations on every element.
          </p>
        </div>
      </div>
    </div>

  </div>
</template>
