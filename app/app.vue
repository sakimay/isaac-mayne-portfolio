<script setup lang="ts">
import SiteHeader from '~/components/site/SiteHeader.vue'
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <a href="#contenido" class="sr-only z-10 bg-surface px-4 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
      Saltar al contenido
    </a>
    <SiteHeader />
    <NuxtPage />
  </div>
</template>
