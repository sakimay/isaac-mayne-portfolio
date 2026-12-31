<script setup lang="ts">
import { useI18n } from '~/i18n'

defineProps<{ href: string }>()

const { t } = useI18n()
</script>

<template>
  <a :href="href" target="_blank" rel="noopener noreferrer" class="link inline-block py-1">
    <slot /><span class="sr-only"> ({{ t.ui.newTab }})</span><span aria-hidden="true">&nbsp;↗</span>
  </a>
</template>
