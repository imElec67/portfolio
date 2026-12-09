<template>
  <div class="layout-wrapper">
    <a href="#main" class="skip-link">Skip to content</a>
    <Particles />
    <div class="nav-overlay" :class="{ open: menuOpen }" aria-hidden="true" @click="menuOpen = false" />
    <header class="site-header">
      <nav aria-label="Main">
        <NuxtLink to="/" class="logo">Marius Ledig</NuxtLink>
        <button
          type="button"
          class="nav-toggle"
          :class="{ open: menuOpen }"
          :aria-expanded="menuOpen"
          aria-controls="nav-links"
          aria-label="Toggle navigation menu"
          @click="menuOpen = !menuOpen"
        >
          <span />
          <span />
          <span />
        </button>
        <ul id="nav-links" class="nav-links" :class="{ open: menuOpen }">
          <li v-for="link in navLinks" :key="link.to">
            <NuxtLink :to="link.to">{{ link.label }}</NuxtLink>
          </li>
        </ul>
      </nav>
    </header>
    <main id="main">
      <slot />
    </main>
    <footer class="site-footer">
      <ul class="footer-links">
        <li><a :href="site.github" target="_blank" rel="noopener me">GitHub</a></li>
        <li><a :href="site.linkedin" target="_blank" rel="noopener me">LinkedIn</a></li>
        <li><NuxtLink to="/contact">Contact</NuxtLink></li>
      </ul>
      <p>&copy; {{ year }} Marius Ledig. All rights reserved.</p>
    </footer>
  </div>
</template>

<script setup>
import { site } from '~/data/site.js'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' }
]

const year = new Date().getFullYear()
const menuOpen = ref(false)
const route = useRoute()

// Close the mobile menu on every navigation.
watch(() => route.fullPath, () => {
  menuOpen.value = false
})
</script>

<style scoped>
.layout-wrapper {
  position: relative;
  min-height: 100vh;
}

.footer-links {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin-bottom: 0.75rem;
  list-style: none;
  padding: 0;
}

.footer-links a {
  color: var(--text-secondary);
  font-weight: 600;
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer-links a:hover {
  color: var(--secondary-color);
}
</style>
