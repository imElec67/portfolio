<template>
  <div>
    <section class="hero" :style="{ backgroundImage: `url(${landscapeImage})` }">
      <div class="container">
        <h1>Marius Ledig</h1>
        <div class="hero-badge">
          <span class="hero-badge-dot" aria-hidden="true"></span>
          Open to opportunities
        </div>
        <p>Full Stack Developer &amp; Entrepreneur</p>
        <p class="hero-subtitle">Strasbourg, France &bull; {{ age }} years old</p>
        <div class="hero-buttons">
          <NuxtLink to="/projects" class="btn btn-outline">View My Projects</NuxtLink>
          <NuxtLink to="/contact" class="btn">Get In Touch</NuxtLink>
        </div>
        <div class="hero-scroll-cue" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22">
            <path d="M7 10l5 5 5-5" />
          </svg>
        </div>
      </div>
    </section>

    <section class="resume-section">
      <div class="container">
        <div class="resume-content">
          <div class="resume-item reveal">
            <div class="about-me-content">
              <div class="about-me-text">
                <h2>About Me</h2>
                <p>
                  Full stack developer and entrepreneur with a Master 2 degree from Epitech.
                  Specialized in building modern web applications and managing complete digital ecosystems.
                  Passionate about creating efficient, scalable solutions from frontend to backend —
                  <NuxtLink to="/projects" class="inline-link">see what I've built</NuxtLink>.
                </p>
              </div>
              <div class="about-me-image">
                <img
                  :src="myselfImage"
                  alt="Portrait of Marius Ledig"
                  width="200"
                  height="200"
                  loading="eager"
                />
              </div>
            </div>
          </div>

          <div class="resume-item reveal">
            <h2>Skills</h2>
            <div v-for="group in skillGroups" :key="group.label" class="skills-group">
              <h3 class="skills-group-label">{{ group.label }}</h3>
              <ul class="skills-grid">
                <li
                  v-for="skill in group.skills"
                  :key="skill.name"
                  :class="['skill-tag', { featured: skill.featured }]"
                >
                  {{ skill.name }}
                </li>
              </ul>
            </div>
          </div>

          <div class="resume-item reveal">
            <h2>Experience</h2>
            <h3>Founder &amp; Full Stack Developer — Affluence Store</h3>
            <p class="resume-meta">Present</p>
            <p>
              Owner and developer of
              <a href="https://affluencestore.fr" target="_blank" rel="noopener" class="inline-link">affluencestore.fr</a>,
              a clothing e-commerce platform and a clothing store in Strasbourg, France.
              Designed and developed the entire ecosystem including:
            </p>
            <ul class="resume-list">
              <li>
                Customer-facing
                <NuxtLink to="/projects/affluence-website" class="inline-link">e-commerce website</NuxtLink>
              </li>
              <li>
                Administrative
                <NuxtLink to="/projects/affluence-dashboard" class="inline-link">dashboard for business management</NuxtLink>
              </li>
              <li>Stock management system</li>
              <li>Seller platform integration</li>
            </ul>
            <p class="resume-paragraph">
              Built using modern web technologies with focus on scalability, user experience, and business efficiency.
            </p>
            <p class="resume-paragraph">
              Alongside the store, I built the alert network behind the
              <NuxtLink to="/projects/proxcop" class="inline-link">Proxcop</NuxtLink> and
              <NuxtLink to="/projects/pokecop" class="inline-link">Pokecop</NuxtLink> communities: a
              <NuxtLink to="/projects/monitors" class="inline-link">multi-language monitoring fleet</NuxtLink>
              and its <NuxtLink to="/projects/monitor-manager" class="inline-link">admin panel</NuxtLink>.
            </p>
            <NuxtLink to="/projects" class="visit-link resume-cta">See all projects →</NuxtLink>
          </div>

          <div class="resume-item reveal">
            <h2>Education</h2>
            <h3>Master 2 — Epitech</h3>
            <p class="resume-meta">5 years program (Grande École)</p>
            <p v-for="step in educationSteps" :key="step.years" class="resume-paragraph">
              <strong>{{ step.years }}:</strong> {{ step.text }}
            </p>

            <div class="eip-block">
              <h4 class="eip-title">EIP — Pitch It</h4>
              <p>
                Epitech's flagship end-of-studies project: a three-year team project, from year 3 to year 5.
                With a team of seven, we built Pitch It, an AI presentation coach: you upload a recording of
                your pitch and get objective feedback on your posture, your silences and the words you repeat.
                I built the results pages that make this feedback readable at a glance.
              </p>
              <NuxtLink to="/projects/pitch-it" class="inline-link">Discover Pitch It →</NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import landscapeImage from '~/assets/images/landscape.webp'
import myselfImage from '~/assets/images/myself.jpeg'
import { site } from '~/data/site.js'

const BIRTH_DATE = new Date('1999-05-14')

const computeAge = () => {
  const today = new Date()
  let years = today.getFullYear() - BIRTH_DATE.getFullYear()
  const beforeBirthday =
    today.getMonth() < BIRTH_DATE.getMonth() ||
    (today.getMonth() === BIRTH_DATE.getMonth() && today.getDate() < BIRTH_DATE.getDate())
  return beforeBirthday ? years - 1 : years
}

// The page is pre-rendered at build time: refresh the age in the browser so it never goes stale.
const age = ref(computeAge())

const skillGroups = [
  {
    label: 'Core Stack',
    skills: [
      { name: 'Node.js', featured: true },
      { name: 'Vue.js', featured: true },
      { name: 'React' },
      { name: 'React Native' },
      { name: 'Flutter' }
    ]
  },
  {
    label: 'Languages',
    skills: [{ name: 'Python' }, { name: 'Go' }, { name: 'C' }, { name: 'C++' }]
  },
  {
    label: 'Database',
    skills: [{ name: 'MongoDB', featured: true }]
  }
]

const educationSteps = [
  {
    years: 'Years 1–2',
    text: 'Mastery of fundamental programming languages (C, C++) forming the essential foundation for software engineering, AI, and cybersecurity careers.'
  },
  {
    years: 'Year 3',
    text: 'Expanded learning to additional languages and technologies including Python, web security, mobile development, and frontend frameworks. Initiated the Innovation Project (EIP), a 3-year ambitious technical project.'
  },
  {
    years: 'Year 4',
    text: 'International academic year abroad at Epitech Barcelona, Spain. Focused on app development and full stack applications.'
  },
  {
    years: 'Year 5',
    text: 'Professionalization at Epitech Paris campus. Comprehensive curriculum covering backend development (Python, Node.js, Go), frontend frameworks (Vue, React), mobile development (React Native, Flutter), and MongoDB.'
  }
]

const siteUrl = useRuntimeConfig().public.siteUrl

usePageSeo({
  title: site.title,
  description: site.description,
  path: '/'
})

useHead({
  link: [{ rel: 'preload', as: 'image', href: landscapeImage, fetchpriority: 'high' }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            '@id': `${siteUrl}/#website`,
            url: `${siteUrl}/`,
            name: site.name,
            inLanguage: 'en',
            publisher: { '@id': `${siteUrl}/#person` }
          },
          {
            '@type': 'ProfilePage',
            '@id': `${siteUrl}/#profile`,
            url: `${siteUrl}/`,
            name: site.title,
            mainEntity: { '@id': `${siteUrl}/#person` }
          },
          {
            '@type': 'Person',
            '@id': `${siteUrl}/#person`,
            name: site.name,
            url: `${siteUrl}/`,
            image: `${siteUrl}${myselfImage}`,
            jobTitle: 'Full Stack Developer',
            description:
              'Full Stack Developer and Entrepreneur based in Strasbourg, France. Master 2 from Epitech. Founder of Affluence Store.',
            sameAs: [site.github, site.linkedin],
            address: { '@type': 'PostalAddress', addressLocality: 'Strasbourg', addressCountry: 'FR' },
            alumniOf: { '@type': 'CollegeOrUniversity', name: 'Epitech', url: 'https://www.epitech.eu' },
            worksFor: { '@type': 'Organization', name: 'Affluence Store', url: 'https://affluencestore.fr' },
            knowsAbout: ['Node.js', 'Vue.js', 'React', 'MongoDB', 'Python', 'Go', 'React Native', 'Flutter']
          }
        ]
      })
    }
  ]
})

onMounted(() => {
  age.value = computeAge()

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  )

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
})
</script>

<style scoped>
.hero {
  background-size: cover;
  background-position: bottom;
  background-repeat: no-repeat;
}

.about-me-content {
  display: flex;
  gap: 2rem;
  align-items: flex-start;
}

.about-me-text {
  flex: 1;
}

.about-me-image {
  flex-shrink: 0;
  width: 200px;
  height: 200px;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: var(--shadow-lg);
  border: 2px solid var(--border-color);
}

.about-me-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  width: fit-content;
  background: rgba(34, 197, 94, 0.08);
  border: 1px solid rgba(34, 197, 94, 0.25);
  border-radius: 20px;
  padding: 5px 14px;
  margin: 1rem auto 1.5rem;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1.5px;
  color: #9ca3af;
  text-transform: uppercase;
}

.hero-badge-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #22c55e;
  box-shadow: 0 0 8px rgba(34, 197, 94, 0.7);
  flex-shrink: 0;
  position: relative;
}

/* Pulse with transform + opacity only (no repaint), instead of animating box-shadow */
.hero-badge-dot::after {
  content: '';
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  background: rgba(34, 197, 94, 0.45);
  animation: pulse-ring 2s ease-out infinite;
  will-change: transform, opacity;
}

.hero-scroll-cue {
  margin-top: 2rem;
  display: flex;
  justify-content: center;
  color: rgba(255, 255, 255, 0.3);
  animation: hero-bob 2s ease-in-out infinite;
  will-change: transform;
}

.skills-group + .skills-group {
  margin-top: 1.25rem;
}

/* h3 used for document outline, styled as a small label */
.skills-group-label {
  font-family: 'Montserrat', sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2.5px;
  text-transform: uppercase;
  color: #9ca3af;
  margin: 0.75rem 0 0.5rem;
  padding-left: 0;
}

.skills-group-label::before {
  display: none;
}

.resume-cta {
  margin-top: 1.25rem;
}

.eip-block {
  margin-top: 1.75rem;
  padding: 1.25rem 1.5rem;
  border-left: 3px solid var(--secondary-color);
  background: rgba(251, 191, 36, 0.05);
}

.eip-title {
  font-size: 1rem;
  letter-spacing: 1.5px;
  color: var(--secondary-color);
  margin-bottom: 0.5rem;
}

.eip-block p {
  margin: 0;
}

.eip-block .inline-link {
  display: inline-block;
  margin-top: 0.75rem;
}

@keyframes pulse-ring {
  0% { transform: scale(0.6); opacity: 0.8; }
  100% { transform: scale(2.2); opacity: 0; }
}

@keyframes hero-bob {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(7px); }
}

@media (max-width: 768px) {
  .about-me-content {
    flex-direction: column;
    align-items: center;
  }

  .about-me-image {
    width: 150px;
    height: 150px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-badge-dot::after,
  .hero-scroll-cue {
    animation: none;
  }
}
</style>
