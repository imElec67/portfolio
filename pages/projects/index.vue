<template>
  <section class="page-section">
    <div class="container">
      <h1>My Projects</h1>
      <p class="page-intro">
        A selection of products I designed, built and run in production — from a full retail
        management platform to real-time monitoring infrastructure. Open any project for the details.
      </p>

      <div class="filter-container">
        <label for="tech-filter" class="visually-hidden">Filter by technology</label>
        <select id="tech-filter" v-model="selectedTech" class="filter-select">
          <option value="">All Technologies</option>
          <option v-for="tech in allTechnologies" :key="tech" :value="tech">{{ tech }}</option>
        </select>

        <div class="filter-buttons" role="group" aria-label="Filter by technology">
          <button
            type="button"
            :class="['filter-btn', { active: selectedTech === '' }]"
            :aria-pressed="selectedTech === ''"
            @click="selectedTech = ''"
          >
            All
          </button>
          <button
            v-for="tech in allTechnologies"
            :key="tech"
            type="button"
            :class="['filter-btn', { active: selectedTech === tech }]"
            :aria-pressed="selectedTech === tech"
            @click="selectedTech = tech"
          >
            {{ tech }}
          </button>
        </div>
      </div>

      <TransitionGroup name="project" tag="div" class="projects-grid">
        <ProjectCard v-for="project in filteredProjects" :key="project.id" :project="project" />
      </TransitionGroup>
    </div>
  </section>
</template>

<script setup>
import { projects } from '~/data/projects.js'

const selectedTech = ref('')

const allTechnologies = [...new Set(projects.flatMap((p) => p.technologies))].sort()

const filteredProjects = computed(() =>
  selectedTech.value ? projects.filter((p) => p.technologies.includes(selectedTech.value)) : projects
)

usePageSeo({
  title: 'Projects - Marius Ledig',
  description:
    'Projects by Marius Ledig: a retail management dashboard, a WooCommerce store, two landing pages and a Go/Python/Node.js monitoring fleet.',
  path: '/projects'
})
</script>

<style scoped>
.filter-container {
  display: flex;
  justify-content: center;
  margin-bottom: 3rem;
}

.filter-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  justify-content: center;
}

.filter-btn {
  padding: 0.625rem 1.25rem;
  background: var(--bg-glass);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 2px solid var(--border-color);
  border-radius: 4px;
  color: var(--text-secondary);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: var(--shadow-glass);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.filter-btn:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow);
  border-color: var(--primary-color);
  background: var(--bg-hover);
  color: var(--primary-color);
}

.filter-btn.active {
  background: var(--gradient-primary);
  color: white;
  border-color: transparent;
  box-shadow: var(--shadow-lg);
}

.filter-select {
  display: none;
  width: 100%;
  max-width: 420px;
  padding: 0.75rem 2.5rem 0.75rem 1.25rem;
  background: var(--bg-glass)
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23dc2626' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")
    no-repeat right 12px center / 18px;
  border: 2px solid var(--border-color);
  border-radius: 4px;
  color: var(--text-color);
  font-family: 'Montserrat', sans-serif;
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
}

.filter-select:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 2px rgba(220, 38, 38, 0.2), 0 0 15px rgba(220, 38, 38, 0.15);
}

.filter-select option {
  background: #1f1b17;
  color: var(--text-color);
}

/* Filter transitions */
.project-enter-active,
.project-leave-active,
.project-move {
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.project-enter-from {
  opacity: 0;
  transform: scale(0.8) translateY(20px);
}

.project-leave-to {
  opacity: 0;
  transform: scale(0.8) translateY(-20px);
}

@media (max-width: 768px) {
  .filter-buttons {
    display: none;
  }

  .filter-select {
    display: block;
  }
}
</style>
