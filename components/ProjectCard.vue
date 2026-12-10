<template>
  <article class="project-card">
    <div class="project-card-image">
      <img
        v-if="cover"
        :src="cover"
        :alt="`${project.title} screenshot`"
        class="project-card-cover"
        width="1600"
        height="900"
        loading="lazy"
        decoding="async"
      />
      <img v-else-if="icon" :src="icon" alt="" class="card-icon" width="128" height="128" loading="lazy" />
      <span class="card-year">{{ project.year }}</span>
    </div>

    <div class="project-card-content">
      <h2 class="project-card-title">
        <!-- The ::after of this link stretches over the whole card -->
        <NuxtLink :to="`/projects/${project.id}`" class="project-card-link">{{ project.title }}</NuxtLink>
      </h2>
      <p>{{ project.shortDescription }}</p>

      <!-- Pinned to the bottom of the card, whatever the description length -->
      <div class="project-card-footer">
        <ul class="project-tech" aria-label="Technologies">
          <li v-for="tech in project.technologies" :key="tech" class="tech-tag">{{ tech }}</li>
        </ul>

        <a
          v-if="project.url"
          :href="project.url"
          class="visit-link project-card-visit"
          target="_blank"
          rel="noopener"
        >
          Visit {{ hostname }}
          <ExternalLinkIcon />
        </a>
      </div>
    </div>
  </article>
</template>

<script setup>
const props = defineProps({
  project: { type: Object, required: true }
})

const { coverFor, iconFor } = useProjectImages()
const cover = computed(() => coverFor(props.project))
const icon = computed(() => iconFor(props.project))
const hostname = computed(() => (props.project.url ? new URL(props.project.url).hostname : ''))
</script>
