<template>
  <div class="project-content">

    <div class="detail-section">
      <h2>The project</h2>
      <p>
        In the sneaker and collectibles world, the best deals last minutes: a restock sells out, an
        underpriced listing is gone. The monitors are programs that watch websites day and night so
        the team never misses them. The moment something interesting appears, the team knows: a
        Discord message with everything needed to act, or a new line in a live feed.
      </p>
      <p>
        They watch two kinds of sites, which need two different behaviours. Online shops release
        new products and restocks now and then, and each one is urgent. Second-hand marketplaces
        receive new listings every second, far too many to send each one as a notification.
      </p>
      <ProjectFigure file="architecture.webp" />
    </div>

    <div class="detail-section">
      <h2>My role</h2>
      <p>
        Before writing any monitor, I built the structure they all share, so that every new site to
        watch starts from something solid:
      </p>
      <ul class="resume-list">
        <li>Monitors that never crash: when a site slows down or blocks them, they wait and try again, and they pick up where they left off after a restart</li>
        <li>Information a team of non-developers can use right away: clear Discord messages with the photo, price, sizes and a direct link</li>
        <li>Monitors anyone can manage: which sites, keywords and price limits to watch is set in a simple website, without touching the code</li>
        <li>Requests made to be as fast as possible while staying unnoticed by the sites being watched</li>
      </ul>
      <p>
        On that base, I then wrote one monitor for each site my team needed, and I keep them
        running when a site changes.
      </p>
      <ProjectFigure file="terminal.webp" />
    </div>

    <div class="detail-section">
      <h2>The monitors</h2>
      <div class="feature-grid">
        <div class="feature-card">
          <FeatureIcon name="store" />
          <h3 class="card-title">Online shops</h3>
          <p>
            They spot every new product, newly added size and restock. These events are rare and
            urgent, so each one is sent straight to Discord as a webhook message with all the
            interesting information: photo, price, available sizes and a link to buy.
          </p>
        </div>
        <div class="feature-card">
          <FeatureIcon name="layers" />
          <h3 class="card-title">Marketplaces</h3>
          <p>
            They search second-hand marketplaces for the team's keywords. New listings arrive
            constantly, so instead of a ping every second, they go into a live feed where each one
            appears the instant it is found, with its price, sizes and condition.
          </p>
        </div>
      </div>
      <ProjectFigure file="code.webp" />
    </div>

    <div class="detail-section">
      <h2>Managed from MonitorManager</h2>
      <p>
        The team drives the monitors from
        <NuxtLink to="/projects/monitor-manager" class="inline-link">MonitorManager</NuxtLink>, a
        private website I built for them. It gives them two tools:
      </p>
      <div class="feature-grid">
        <div class="feature-card">
          <FeatureIcon name="radio" />
          <h3 class="card-title">The live feed</h3>
          <p>
            New listings show up the instant a monitor finds them, without reloading the page, so
            the team can react in seconds to a good deal.
          </p>
        </div>
        <div class="feature-card">
          <FeatureIcon name="list-filter" />
          <h3 class="card-title">Keywords and filters</h3>
          <p>
            For each product the team is looking for: the keywords to search, a maximum price and
            other filters. The monitors read this list on every pass, so a change applies within
            seconds and only the wanted products come through.
          </p>
        </div>
      </div>
    </div>

    <div class="detail-section">
      <h2>How they behave</h2>
      <div class="feature-grid">
        <div class="feature-card">
          <FeatureIcon name="zap" />
          <h3 class="card-title">Fast</h3>
          <p>Each site is checked every few seconds, so the information usually arrives before the item sells out.</p>
        </div>
        <div class="feature-card">
          <FeatureIcon name="bell-off" />
          <h3 class="card-title">No spam</h3>
          <p>
            Every monitor remembers what it has already reported, even after a restart. And
            findings can be displayed in MonitorManager instead of being sent as pings, so Discord
            only rings for what really matters.
          </p>
        </div>
        <div class="feature-card">
          <FeatureIcon name="shield-check" />
          <h3 class="card-title">Reliable</h3>
          <p>
            When a site slows down or blocks them, they back off and try again instead of crashing.
            They also send a regular heartbeat to MonitorManager, so the team sees at once if one stops.
          </p>
        </div>
      </div>
      <ProjectFigure file="loop.webp" />
    </div>

    <div class="detail-section">
      <h2>Highlights</h2>
      <ul class="resume-list">
        <li>Used every day by a team with no developer background</li>
        <li>Sites, keywords and prices changed by the team, without touching the code</li>
        <li>Two ways to report, fitted to each kind of site: instant alerts or a live feed</li>
        <li>Built and tested to keep running unattended, day and night</li>
      </ul>
    </div>

  </div>
</template>
