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
  <main class="shell py-8">
    <div class="tile !py-16">
      <p class="text-xl text-accent">{{ error.statusCode }}</p>
      <h1 class="mt-4 text-5xl">{{ message }}</h1>
      <p class="mt-8">
        <a href="/" class="pill inline-block !px-5 !py-2 !text-base hover:border-accent">Volver al inicio</a>
      </p>
    </div>
  </main>
</template>
