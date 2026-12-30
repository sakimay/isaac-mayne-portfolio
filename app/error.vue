<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const notFound = props.error.statusCode === 404
const message = notFound ? 'Esta página no existe' : 'Algo ha fallado'

useHead({
  title: message,
  meta: [{ name: 'robots', content: 'noindex' }],
})
</script>

<template>
  <main class="shell py-24">
    <p class="text-xl text-muted">{{ error.statusCode }}</p>
    <h1 class="mt-4">{{ message }}</h1>
    <p class="mt-8">
      <a href="/" class="link inline-block py-1">Volver al inicio</a>
    </p>
  </main>
</template>
