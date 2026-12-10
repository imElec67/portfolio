<template>
  <!-- A screenshot placed inside the article; renders nothing if the image file is missing -->
  <figure v-if="shot" class="screenshot inline-figure">
    <button type="button" class="screenshot-open" :aria-label="`Enlarge: ${shot.label}`" @click="viewer.openFile(file)">
      <img :src="shot.src" :alt="shot.label" width="1600" height="1000" loading="lazy" decoding="async" />
    </button>
    <figcaption>{{ shot.label }}</figcaption>
  </figure>
</template>

<script setup>
const props = defineProps({
  file: { type: String, required: true }
})

// Provided by pages/projects/[id].vue: the project's images and its lightbox
const viewer = inject('projectViewer')
const shot = computed(() => viewer.shots.find((s) => s.file === props.file))
</script>
