<template>
  <NuxtLayout>
    <section class="page-section error-page">
      <div class="container">
        <p class="error-code">{{ error?.statusCode || 500 }}</p>
        <h1>{{ is404 ? 'Page not found' : 'Something went wrong' }}</h1>
        <p class="page-intro">
          {{ is404 ? "The page you're looking for doesn't exist or has moved." : 'Please try again in a moment.' }}
        </p>
        <button type="button" class="btn" @click="clearError({ redirect: '/' })">← Back to home</button>
      </div>
    </section>
  </NuxtLayout>
</template>

<script setup>
const props = defineProps({
  error: { type: Object, default: null }
})

const is404 = computed(() => props.error?.statusCode === 404)

useHead({
  title: is404.value ? 'Page not found - Marius Ledig' : 'Error - Marius Ledig',
  meta: [{ name: 'robots', content: 'noindex' }]
})
</script>
