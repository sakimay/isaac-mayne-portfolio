<script setup lang="ts">
import SiteHeader from '~/components/site/SiteHeader.vue'
import { useI18n } from '~/i18n'

const { locale, t } = useI18n()

useHead({ htmlAttrs: { lang: locale } })
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <a href="#contenido" class="sr-only z-10 bg-surface px-4 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
      {{ t.ui.skipToContent }}
    </a>
    <SiteHeader />
    <NuxtPage />
  </div>
</template>
