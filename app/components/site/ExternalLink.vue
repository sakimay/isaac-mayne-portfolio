<script setup lang="ts">
defineProps<{ href: string }>()
</script>

<template>
  <a :href="href" target="_blank" rel="noopener noreferrer" class="link inline-block py-1">
    <slot /><span class="sr-only"> (se abre en una nueva pestaña)</span><span aria-hidden="true">&nbsp;↗</span>
  </a>
</template>
