<script setup lang="ts">
import { profile } from '~/data/profile'

const links = [
  { href: '/#proyectos', label: 'Proyectos' },
  { href: '/#experiencia', label: 'Experiencia' },
  { href: '/#contacto', label: 'Contacto' },
]
</script>

<template>
  <header class="shell flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:justify-between">
    <NuxtLink to="/" class="self-start py-1 text-lg font-semibold">
      {{ profile.name }}
    </NuxtLink>

    <nav aria-label="Principal">
      <ul class="flex flex-wrap gap-x-6">
        <li v-for="link in links" :key="link.href">
          <!-- <a> nativo: al saltar a un ancla el foco de teclado sigue a la sección. -->
          <a :href="link.href" class="inline-block py-1 underline-offset-4 hover:underline">
            {{ link.label }}
          </a>
        </li>
      </ul>
    </nav>
  </header>
</template>
