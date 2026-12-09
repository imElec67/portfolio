<template>
  <div class="particles-container" aria-hidden="true">
    <div v-for="p in particles" :key="p.id" class="particle" :style="p.style" />
  </div>
</template>

<script setup>
// Embers rising in the background. Kept cheap for the GPU:
// - the glow is a radial-gradient painted once, not a box-shadow;
// - only transform and opacity animate, so the browser never repaints them;
// - fewer embers on small screens.
const PARTICLE_COUNT_DESKTOP = 22
const PARTICLE_COUNT_MOBILE = 10
const COLORS = ['220, 38, 38', '245, 158, 11', '239, 68, 68', '251, 191, 36']

const particles = ref([])

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const count = window.matchMedia('(max-width: 768px)').matches ? PARTICLE_COUNT_MOBILE : PARTICLE_COUNT_DESKTOP

  particles.value = Array.from({ length: count }, (_, i) => {
    const size = Math.round(Math.random() * 6 + 6) // glow included
    const rgb = COLORS[i % COLORS.length]
    const drift = Math.round((Math.random() - 0.5) * 120)

    return {
      id: i,
      style: {
        left: `${(Math.random() * 100).toFixed(2)}%`,
        width: `${size}px`,
        height: `${size}px`,
        background: `radial-gradient(circle, rgba(${rgb}, 1) 0 18%, rgba(${rgb}, 0.35) 35%, transparent 70%)`,
        animationDuration: `${Math.round(Math.random() * 30 + 30)}s`,
        animationDelay: `-${Math.round(Math.random() * 40)}s`,
        '--drift': `${drift}px`
      }
    }
  })
})
</script>

<style scoped>
.particles-container {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
  contain: strict;
}

.particle {
  position: absolute;
  top: 100%;
  border-radius: 50%;
  opacity: 0;
  will-change: transform, opacity;
  animation-name: particle-rise;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

@keyframes particle-rise {
  0% {
    transform: translate3d(0, 0, 0);
    opacity: 0;
  }
  10%,
  85% {
    opacity: 0.8;
  }
  100% {
    transform: translate3d(var(--drift), calc(-100vh - 40px), 0);
    opacity: 0;
  }
}
</style>
