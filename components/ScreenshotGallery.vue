<template>
  <div class="screenshot-grid">
    <figure v-for="(shot, i) in shots" :key="shot.file" class="screenshot">
      <button type="button" class="screenshot-open" :aria-label="`Enlarge: ${shot.label}`" @click="open(i)">
        <img :src="shot.src" :alt="shot.label" width="1600" height="1000" loading="lazy" decoding="async" />
      </button>
      <figcaption>{{ shot.label }}</figcaption>
    </figure>
  </div>

  <!-- Native modal dialog: Escape closes it, focus stays inside, the page behind is inert -->
  <dialog ref="dialog" class="lightbox" aria-label="Screenshot viewer" @click.self="close" @close="current = -1" @keydown="onKey">
    <figure v-if="shot" class="lightbox-figure">
      <img :src="shot.src" :alt="shot.label" width="1600" height="1000" />
      <figcaption>{{ shot.label }} <span class="lightbox-count">{{ current + 1 }} / {{ shots.length }}</span></figcaption>
    </figure>
    <button type="button" class="lightbox-btn lightbox-close" aria-label="Close" @click="close">✕</button>
    <template v-if="shots.length > 1">
      <button type="button" class="lightbox-btn lightbox-prev" aria-label="Previous screenshot" @click="step(-1)">‹</button>
      <button type="button" class="lightbox-btn lightbox-next" aria-label="Next screenshot" @click="step(1)">›</button>
    </template>
  </dialog>
</template>

<script setup>
const props = defineProps({
  shots: { type: Array, required: true }
})

const dialog = ref(null)
const current = ref(-1)
const shot = computed(() => props.shots[current.value])

const open = (i) => {
  current.value = i
  dialog.value.showModal()
}
const close = () => dialog.value.close()
const step = (delta) => {
  current.value = (current.value + delta + props.shots.length) % props.shots.length
}
const onKey = (e) => {
  if (e.key === 'ArrowRight') step(1)
  else if (e.key === 'ArrowLeft') step(-1)
}
</script>
