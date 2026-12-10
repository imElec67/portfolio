<template>
  <div class="screenshot-grid">
    <figure v-for="shot in shots" :key="shot.file" class="screenshot">
      <button type="button" class="screenshot-open" :aria-label="`Enlarge: ${shot.label}`" @click="emit('open', shot.file)">
        <img :src="shot.src" :alt="shot.label" width="1600" height="1000" loading="lazy" decoding="async" />
      </button>
      <figcaption>{{ shot.label }}</figcaption>
    </figure>
  </div>
</template>

<script setup>
defineProps({
  shots: { type: Array, required: true }
})

const emit = defineEmits(['open'])
</script>
