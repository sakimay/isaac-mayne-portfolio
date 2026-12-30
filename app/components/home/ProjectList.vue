<script setup lang="ts">
import ExternalLink from '~/components/site/ExternalLink.vue'
import { projects } from '~/data/projects'

function domain(url: string): string {
  return new URL(url).hostname.replace(/^www\./, '')
}
</script>

<template>
  <section id="proyectos" class="shell section" aria-labelledby="proyectos-titulo">
    <h2 id="proyectos-titulo" class="mb-8">Proyectos</h2>

    <div class="grid gap-x-10 gap-y-14 md:grid-cols-12">
      <article
        v-for="(project, index) in projects"
        :key="project.id"
        class="border-t border-line pt-6"
        :class="[
          // El primero, a todo el ancho; el resto, en tres columnas en escritorio.
          index === 0 ? 'md:col-span-12' : 'md:col-span-12 lg:col-span-4',
          { 'md:grid md:grid-cols-12 md:items-start md:gap-x-10': index === 0 && project.image },
        ]"
      >
        <NuxtImg
          v-if="project.image"
          :src="project.image.src"
          :alt="project.image.alt"
          :width="project.image.width"
          :height="project.image.height"
          format="webp"
          loading="lazy"
          :sizes="index === 0 ? '100vw md:66vw' : '100vw lg:33vw'"
          class="mb-6 h-auto w-full border border-line"
          :class="{ 'md:col-span-8 md:mb-0': index === 0 }"
        />

        <div :class="{ 'md:col-span-4': index === 0 && project.image }">
          <h3 class="text-3xl md:text-4xl">{{ project.name }}</h3>
          <p v-if="project.role" class="mt-2 font-medium">{{ project.role }}</p>
          <p class="serif mt-3">{{ project.description }}</p>
          <p class="mt-3 text-sm text-muted">{{ project.tech.join(', ') }}</p>
          <p v-if="project.url" class="mt-4">
            <ExternalLink :href="project.url">Visitar {{ domain(project.url) }}</ExternalLink>
          </p>
        </div>
      </article>
    </div>
  </section>
</template>
