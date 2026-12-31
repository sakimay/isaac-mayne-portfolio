<script setup lang="ts">
import { useI18n } from '~/i18n'
import { localeNames, localePath, locales } from '~/i18n/locales'

const { locale, t } = useI18n()
</script>

<template>
  <nav :aria-label="t.nav.languages">
    <ul class="flex gap-1">
      <li v-for="option in locales" :key="option">
        <!-- <a> nativo: cambiar de idioma recarga la página. -->
        <a
          :href="localePath(option)"
          :hreflang="option"
          :lang="option"
          :aria-current="option === locale ? 'page' : undefined"
          class="pill inline-block !px-2 !text-[0.8125rem] py-1 hover:border-accent hover:text-ink"
          :class="{ 'border-accent text-ink': option === locale }"
        >{{ option.toUpperCase() }}<span class="sr-only"> {{ localeNames[option] }}</span></a>
      </li>
    </ul>
  </nav>
</template>
