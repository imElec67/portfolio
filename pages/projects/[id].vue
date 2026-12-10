<template>
  <article v-if="project">
    <div class="project-hero">
      <button v-if="cover" type="button" class="project-hero-open" :aria-label="`Enlarge: ${project.title}`" @click="openFile('cover.webp')">
        <img
          :src="cover"
          :alt="`${project.title} screenshot`"
          class="project-hero-image"
          width="1600"
          height="900"
          fetchpriority="high"
        />
      </button>
      <img v-else-if="icon" :src="icon" alt="" class="project-hero-icon" width="128" height="128" />
    </div>

    <header class="project-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <NuxtLink to="/projects">Projects</NuxtLink>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{{ project.title }}</span>
        </nav>
        <h1 class="project-title">{{ project.title }}</h1>
        <p class="project-lead">{{ project.description }}</p>
        <div class="project-meta">
          <ul class="project-tech" aria-label="Technologies">
            <li v-for="tech in project.technologies" :key="tech" class="tech-tag">{{ tech }}</li>
          </ul>
          <a v-if="project.url" :href="project.url" class="btn btn-outline btn-small" target="_blank" rel="noopener">
            Visit {{ hostname }}
          </a>
        </div>
      </div>
    </header>

    <div class="project-body">
      <div class="container">
        <div class="project-content">
          <component :is="detailComponent" />

          <div v-if="galleryShots.length" class="detail-section">
            <h2>Screenshots</h2>
            <ScreenshotGallery :shots="galleryShots" @open="openFile" />
          </div>
        </div>
      </div>
    </div>

    <!-- One viewer for the cover and the screenshots, so arrows go through all of them -->
    <ScreenshotLightbox v-if="viewerShots.length" ref="viewer" :shots="viewerShots" />

    <!-- Not a <nav>: these are contextual content links, not site navigation -->
    <div class="project-related container">
      <h2 id="related-title" class="project-related-title">Related projects</h2>
      <ul class="project-related-list">
        <li v-for="item in related" :key="item.id">
          <NuxtLink :to="`/projects/${item.id}`" class="project-related-card">
            <img :src="iconFor(item)" alt="" class="project-related-icon" width="44" height="44" loading="lazy" />
            <span>
              <span class="project-related-name">{{ item.title }}</span>
              <span class="project-related-desc">{{ item.metaDescription }}</span>
            </span>
          </NuxtLink>
        </li>
      </ul>
    </div>

    <div class="project-back">
      <NuxtLink to="/projects" class="btn">← All projects</NuxtLink>
    </div>
  </article>
</template>

<script setup>
import { findProject } from '~/data/projects.js'
import { site } from '~/data/site.js'
import AffluenceDashboard from '~/components/projects/AffluenceDashboard.vue'
import AffluenceWebsite from '~/components/projects/AffluenceWebsite.vue'
import Proxcop from '~/components/projects/Proxcop.vue'
import Pokecop from '~/components/projects/Pokecop.vue'
import Monitors from '~/components/projects/Monitors.vue'
import MonitorManager from '~/components/projects/MonitorManager.vue'
import PitchIt from '~/components/projects/PitchIt.vue'
import PlomberieMrz from '~/components/projects/PlomberieMrz.vue'

const detailComponents = {
  'affluence-dashboard': AffluenceDashboard,
  'affluence-website': AffluenceWebsite,
  proxcop: Proxcop,
  pokecop: Pokecop,
  monitors: Monitors,
  'monitor-manager': MonitorManager,
  'pitch-it': PitchIt,
  'plomberie-mrz': PlomberieMrz
}

// Re-create the page when navigating between two projects.
definePageMeta({ key: (route) => route.fullPath })

const route = useRoute()
const project = findProject(route.params.id)

// Real 404 (status code + Nuxt error page) instead of a "soft 404" page.
if (!project) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}

const detailComponent = detailComponents[project.id]
const related = project.related.map(findProject).filter(Boolean)
const { coverFor, iconFor, screenshotsFor } = useProjectImages()
const cover = coverFor(project)
const icon = iconFor(project)
const screenshots = screenshotsFor(project)
const viewer = ref(null)
const viewerShots = [...(cover ? [{ file: 'cover.webp', src: cover, label: project.title }] : []), ...screenshots]
// Screenshots marked inline are placed in the article with <ProjectFigure>; the rest close the page
const galleryShots = screenshots.filter((shot) => !shot.inline)
const openFile = (file) => viewer.value.open(viewerShots.findIndex((shot) => shot.file === file))
provide('projectViewer', { shots: viewerShots, openFile })
const hostname = project.url ? new URL(project.url).hostname : ''

const path = `/projects/${project.id}`
const siteUrl = useRuntimeConfig().public.siteUrl

usePageSeo({
  title: `${project.title} - Marius Ledig`,
  description: project.metaDescription,
  path,
  type: 'article',
  ...(cover ? { image: cover, imageWidth: 1600, imageHeight: 900 } : {})
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CreativeWork',
            name: project.title,
            description: project.description,
            url: `${siteUrl}${path}`,
            keywords: project.technologies.join(', '),
            creator: { '@type': 'Person', '@id': `${siteUrl}/#person`, name: site.name, url: `${siteUrl}/` },
            ...(project.url ? { sameAs: project.url } : {})
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: site.name, item: `${siteUrl}/` },
              { '@type': 'ListItem', position: 2, name: 'Projects', item: `${siteUrl}/projects` },
              { '@type': 'ListItem', position: 3, name: project.title, item: `${siteUrl}${path}` }
            ]
          }
        ]
      })
    }
  ]
})
</script>
