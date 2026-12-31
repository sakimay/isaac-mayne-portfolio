<script setup lang="ts">
import type { NuxtError } from '#app'
import { useI18n } from '~/i18n'
import { localePath } from '~/i18n/locales'

const props = defineProps<{ error: NuxtError }>()

const notFound = props.error.statusCode === 404
const { locale, t } = useI18n()
const message = notFound ? t.error.notFound : t.error.generic

useHead({
  htmlAttrs: { lang: locale },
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
        <a :href="localePath(locale)" class="pill inline-block !px-5 !py-2 !text-base hover:border-accent">{{ t.error.backHome }}</a>
      </p>
    </div>
  </main>
</template>
