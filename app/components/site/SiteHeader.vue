<script setup lang="ts">
import { profile } from '~/data/profile'

const links = [
  { href: '/#proyectos', label: 'Proyectos' },
  { href: '/#perfil', label: 'Perfil' },
  { href: '/#experiencia', label: 'Experiencia' },
  { href: '/#contacto', label: 'Contacto' },
]
</script>

<template>
  <header class="shell flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
    <NuxtLink to="/" class="self-start py-1 text-xl font-bold">
      {{ profile.name }}
    </NuxtLink>

    <nav aria-label="Principal">
      <ul class="flex flex-wrap gap-1 sm:gap-2">
        <li v-for="link in links" :key="link.href">
          <!-- <a> nativo: al saltar a un ancla el foco de teclado sigue a la sección. -->
          <a :href="link.href" class="pill inline-block !px-2 !text-[0.8125rem] py-1 sm:!px-3 sm:!text-sm hover:border-accent hover:text-ink">
            {{ link.label }}
          </a>
        </li>
      </ul>
    </nav>
  </header>
</template>
