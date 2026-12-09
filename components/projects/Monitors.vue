<template>
  <div class="project-content">

    <div class="detail-section">
      <h2>The project</h2>
      <p>
        In the sneaker and collectibles world, the best deals last minutes: a restock sells out, an
        underpriced listing is gone. The monitors are the programs I wrote to never miss them. Each
        one watches a specific shop or marketplace day and night and sends an alert to Discord the
        moment something interesting appears.
      </p>
      <p>
        They power the alerts behind the <NuxtLink to="/projects/proxcop" class="inline-link">Proxcop</NuxtLink>
        and <NuxtLink to="/projects/pokecop" class="inline-link">Pokecop</NuxtLink> communities and
        <NuxtLink to="/projects/affluence-website" class="inline-link">Affluence</NuxtLink>'s own
        sourcing. What each one watches is set by the team in
        <NuxtLink to="/projects/monitor-manager" class="inline-link">MonitorManager</NuxtLink>, where
        their findings also appear live.
      </p>
    </div>

    <div class="detail-section">
      <h2>My role</h2>
      <ul class="resume-list">
        <li>Chose which shops and marketplaces were worth watching, from a reseller's point of view</li>
        <li>Wrote each monitor, tailored to how its target site works</li>
        <li>Designed the Discord alerts so a member can decide to buy in a second</li>
        <li>Run them around the clock and fix them when a site changes</li>
      </ul>
    </div>

    <div class="detail-section">
      <h2>The monitors</h2>
      <div class="feature-grid">
        <div class="feature-card">
          <span class="feature-icon" aria-hidden="true">SH</span>
          <h3 class="card-title">Online shops</h3>
          <p>Watches sneaker and streetwear shops and alerts on every new product, newly added size and restock, with a direct link to buy.</p>
        </div>
        <div class="feature-card">
          <span class="feature-icon" aria-hidden="true">GO</span>
          <h3 class="card-title">Chinese marketplace</h3>
          <p>Searches Goofish, the large Chinese second-hand marketplace, for the team's keywords and reports each new listing with its price, sizes, condition and whether it was inspected.</p>
        </div>
        <div class="feature-card">
          <span class="feature-icon" aria-hidden="true">CH</span>
          <h3 class="card-title">Luxury brand drops</h3>
          <p>Spots new Chrome Hearts products the moment their page appears on the brand's website.</p>
        </div>
      </div>
    </div>

    <div class="detail-section">
      <h2>How they behave</h2>
      <div class="feature-grid">
        <div class="feature-card">
          <span class="feature-icon" aria-hidden="true">FA</span>
          <h3 class="card-title">Fast</h3>
          <p>Each site is checked every few seconds, so the alert usually arrives before the item sells out.</p>
        </div>
        <div class="feature-card">
          <span class="feature-icon" aria-hidden="true">NS</span>
          <h3 class="card-title">No spam</h3>
          <p>Every monitor remembers what it has already reported, so members get one alert per real event, even after a restart.</p>
        </div>
        <div class="feature-card">
          <span class="feature-icon" aria-hidden="true">RE</span>
          <h3 class="card-title">Reliable</h3>
          <p>When a site slows down or blocks them, they back off and try again instead of crashing, and report that they are alive to MonitorManager.</p>
        </div>
      </div>
    </div>

    <div class="detail-section">
      <h2>Highlights</h2>
      <ul class="resume-list">
        <li>The engine behind two paid alert communities and a physical store's sourcing</li>
        <li>New shops and keywords are added by the team, without touching the code</li>
        <li>Built and tested to keep running unattended, day and night</li>
      </ul>
    </div>

  </div>
</template>
