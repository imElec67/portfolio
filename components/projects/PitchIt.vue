<template>
  <div class="project-content">

    <div class="detail-section">
      <h2>The project</h2>
      <p>
        Speaking in front of an audience is a skill most people train alone, with no one to tell
        them what to fix. Pitch It is a virtual coach that gives that feedback, objectively and
        without judgment. You upload a video or audio recording of your pitch, and the AI tells
        you how you stood, how much you moved, where you went silent and which words
        you kept repeating.
      </p>
      <p>
        It is aimed at presentation coaches, independent trainers and companies training their
        teams, and it works on pitches given in French. It was our final-year project at Epitech,
        the three-year Epitech Innovative Project, built by a team of seven students from the first
        idea to a product with real accounts and paid plans.
      </p>
      <ProjectFigure file="analysis.webp" />
    </div>

    <div class="detail-section">
      <h2>What the AI looks at</h2>
      <p>
        The analysis runs in the background, so the user can carry on while it works. A video gives
        four results, an audio recording gives the two that only need the voice.
      </p>
      <div class="feature-grid">
        <div class="feature-card">
          <FeatureIcon name="person-standing" />
          <h3 class="card-title">Posture</h3>
          <p>
            The AI recognises closed or distracting postures, such as crossed arms or hands behind
            the back, and when the speaker points at the slide. Each one comes with the exact
            moments it happened. The team trained this model on recordings we made ourselves.
          </p>
        </div>
        <div class="feature-card">
          <FeatureIcon name="move" />
          <h3 class="card-title">Movement</h3>
          <p>How much of the pitch the speaker spends moving, as a simple percentage.</p>
        </div>
        <div class="feature-card">
          <FeatureIcon name="volume-x" />
          <h3 class="card-title">Silences</h3>
          <p>
            Every blank in the speech, with when it happens and how long it lasts, and the share of
            the pitch spent in silence.
          </p>
        </div>
        <div class="feature-card">
          <FeatureIcon name="repeat" />
          <h3 class="card-title">Repetitions</h3>
          <p>
            The speech is turned into text, and every word said more than once is counted, to
            reveal the verbal tics a speaker never notices.
          </p>
        </div>
      </div>
    </div>

    <div class="detail-section">
      <h2>My role</h2>
      <p>
        I was mainly a front-end developer on the web app. My part was the results pages, for video
        and audio pitches: the AI sends back raw lists of numbers and timestamps, and my job was to
        turn them into a page a coach understands at a glance.
      </p>
      <ul class="resume-list">
        <li>One card per analysis: the number of postures detected, the share of movement, the share of silence, and the five most repeated words as a small bar chart</li>
        <li>A detailed view for each analysis, next to the video or audio player, to go back to each moment</li>
        <li>Clear waiting states: a loader while the AI works, a new check every five seconds until the result is ready, and a Retry button if an analysis fails</li>
        <li>Results that follow the user's plan: on the free plan, repetitions are locked behind an upgrade screen</li>
        <li>Renaming a pitch and editing its description directly from the page</li>
      </ul>
      <p>
        With the rest of the front-end team, I also worked on the other pages of the web app and on
        connecting them to the server.
      </p>
      <ProjectFigure file="results.webp" />
    </div>

    <div class="detail-section">
      <h2>The rest of the product</h2>
      <p>Around the analysis, the team built everything a real product needs:</p>
      <div class="feature-grid">
        <div class="feature-card">
          <FeatureIcon name="shield-check" />
          <h3 class="card-title">Accounts</h3>
          <p>
            Sign-up with email confirmation, Google and Microsoft sign-in, two-step verification,
            password recovery and profile settings.
          </p>
        </div>
        <div class="feature-card">
          <FeatureIcon name="credit-card" />
          <h3 class="card-title">Subscriptions</h3>
          <p>
            Three plans: a free demo with the audio analysis only, a Coach plan with unlimited
            storage and every analysis, and an Enterprise plan for companies.
          </p>
        </div>
        <div class="feature-card">
          <FeatureIcon name="file-video" />
          <h3 class="card-title">Pitch library</h3>
          <p>
            Each user keeps their pitches in one place: create, rename, describe or delete them, and
            upload a new video or audio recording with its thumbnail.
          </p>
        </div>
        <div class="feature-card">
          <FeatureIcon name="smartphone" />
          <h3 class="card-title">Mobile</h3>
          <p>A mobile app was started alongside the web app, with sign-in, home and profile.</p>
        </div>
      </div>
    </div>

    <div class="detail-section">
      <h2>Working as a team of seven</h2>
      <p>
        The product was split into parts that each sub-team could build on its own: the web app,
        the server that handles accounts, payments and files, the AI that analyses the pitches, and
        the mobile app. We agreed early on how these parts talk to each other, which let everyone
        move forward in parallel. Automated tests ran on every change to the web app and the server.
      </p>
    </div>

    <div class="detail-section">
      <h2>Highlights</h2>
      <ul class="resume-list">
        <li>A complete product built by seven people over three years, from idea to paid plans</li>
        <li>AI feedback on both body language and speech, from a single upload</li>
        <li>Results designed for coaches, not engineers: readable at a glance, with the details one click away</li>
        <li>Free and paid plans, with features unlocked according to the subscription</li>
      </ul>
    </div>

  </div>
</template>
