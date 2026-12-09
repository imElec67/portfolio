<template>
  <div class="project-content">

    <div class="detail-section">
      <h2>The project</h2>
      <p>
        At <NuxtLink to="/projects/affluence-website" class="inline-link">Affluence</NuxtLink>, our
        Strasbourg sneaker store, a large part of the stock belongs to customers: they leave their
        pairs with us, we sell them and pay them back once sold. Keeping track of hundreds of pairs,
        their owners, their prices and the money owed quickly became impossible with spreadsheets.
      </p>
      <p>
        So I built the Affluence Dashboard, the in-house software that runs the shop. It follows
        every pair from the moment it arrives to the moment its owner is paid, handles the till and
        sales at the counter, keeps the website's stock in sync, and gives each depositor their own
        space to follow their pairs and earnings.
      </p>
    </div>

    <div class="detail-section">
      <h2>My role</h2>
      <ul class="resume-list">
        <li>Mapped how the shop really works with my partner and turned it into software</li>
        <li>Designed and built the whole tool, the interface and the server behind it</li>
        <li>Connected it to the online store, to email and to Discord</li>
        <li>Use it every day at the counter and keep improving it from real needs</li>
      </ul>
    </div>

    <div class="detail-section">
      <h2>What it does</h2>
      <div class="feature-grid">
        <div class="feature-card">
          <span class="feature-icon" aria-hidden="true">CO</span>
          <h3 class="card-title">Consignment, end to end</h3>
          <p>Every pair left by a customer is recorded with its owner and price, followed through sale, return or withdrawal, until the owner is paid.</p>
        </div>
        <div class="feature-card">
          <span class="feature-icon" aria-hidden="true">DS</span>
          <h3 class="card-title">A space for each depositor</h3>
          <p>Depositors sign in to see their pairs, what has sold and what they are owed, and get an email or a Discord message the moment a pair sells.</p>
        </div>
        <div class="feature-card">
          <span class="feature-icon" aria-hidden="true">PS</span>
          <h3 class="card-title">Selling at the counter</h3>
          <p>A basket to sell several items at once, receipts printed on the spot, gift cards, and a till whose cash is counted and checked against the sales.</p>
        </div>
        <div class="feature-card">
          <span class="feature-icon" aria-hidden="true">ST</span>
          <h3 class="card-title">Stock and shop floor</h3>
          <p>The full stock by model and size, the layout of the shop walls with labels to print, and a list of what is missing from the floor or displayed twice.</p>
        </div>
        <div class="feature-card">
          <span class="feature-icon" aria-hidden="true">WS</span>
          <h3 class="card-title">Synced with the website</h3>
          <p>A pair added, sold or repriced in the shop is updated on affluencestore.fr automatically, so the same pair is never sold twice.</p>
        </div>
        <div class="feature-card">
          <span class="feature-icon" aria-hidden="true">MP</span>
          <h3 class="card-title">Market prices</h3>
          <p>Resale market prices next to our own, a barcode scanner to identify a box in seconds, and payout estimates to price every pair right.</p>
        </div>
        <div class="feature-card">
          <span class="feature-icon" aria-hidden="true">CL</span>
          <h3 class="card-title">Customer orders</h3>
          <p>Pre-orders and purchase requests from customers, with deposits and final payments, so no request gets forgotten.</p>
        </div>
        <div class="feature-card">
          <span class="feature-icon" aria-hidden="true">VB</span>
          <h3 class="card-title">Authenticity certificates</h3>
          <p>Each authenticated pair can get a certificate with its photos, which the buyer opens from a personal link on our Verified By site.</p>
        </div>
        <div class="feature-card">
          <span class="feature-icon" aria-hidden="true">SA</span>
          <h3 class="card-title">Sales statistics</h3>
          <p>Charts of sales and stock over time, to decide what to buy and what to put on sale.</p>
        </div>
      </div>
    </div>

    <div class="detail-section">
      <h2>Highlights</h2>
      <ul class="resume-list">
        <li>The software the store actually runs on, every day, in the shop and online</li>
        <li>Depositors follow their sales on their own, without having to call or come to the shop</li>
        <li>Built step by step from real problems at the counter, from the till to the shop walls</li>
      </ul>
    </div>

  </div>
</template>
