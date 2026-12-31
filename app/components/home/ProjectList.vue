<script setup lang="ts">
import { profile } from '~/data/profile'
import { projects } from '~/data/projects'
import { useI18n } from '~/i18n'
import type { Project } from '~/types'

// Posición de cada proyecto en la rejilla. Uno nuevo ocupa una celda pequeña.
const layouts: Record<string, { tile: string, media: string, sizes: string }> = {
  'rock-runners': { tile: 'md:col-span-2 lg:col-span-3', media: 'aspect-[16/10]', sizes: '100vw lg:75vw' },
  'kugat-studio': { tile: 'md:col-span-2 lg:row-span-2', media: 'aspect-[16/10]', sizes: '100vw lg:50vw' },
}
const small = { tile: '', media: 'aspect-[16/10]', sizes: '100vw md:50vw lg:25vw' }
// El logotipo de Lucky Runners está centrado en su portada: se recorta por los lados.
layouts.luckyrunners = { ...small, media: 'aspect-[16/10] media--center' }
const layout = (project: Project) => layouts[project.id] ?? small

const { t } = useI18n()

const lead = projects[0]!
const rest = projects.slice(1)
</script>

<template>
  <section id="proyectos" class="shell mt-5" aria-labelledby="proyectos-titulo">
    <h2 id="proyectos-titulo" class="sr-only">{{ t.projects.title }}</h2>

    <div class="mosaic md:grid-cols-2 lg:grid-cols-4">
      <template v-for="(group, index) in [[lead], rest]" :key="index">
        <article
          v-for="project in group"
          :key="project.id"
          class="card lift"
          :class="[layout(project).tile, { reveal: index > 0 }]"
        >
          <div v-if="project.image" class="media" :class="layout(project).media">
            <NuxtImg
              :src="project.image.src"
              :alt="t.projects.items[project.id].imageAlt"
              :width="project.image.width"
              :height="project.image.height"
              format="webp"
              :loading="index === 0 ? 'eager' : 'lazy'"
              :sizes="layout(project).sizes"
            />
          </div>

          <div class="p-5">
            <h3 class="text-2xl">
              <a v-if="project.url" :href="project.url" target="_blank" rel="noopener noreferrer" class="stretched">
                {{ project.name }}<span class="sr-only"> ({{ t.ui.newTab }})</span><span aria-hidden="true">&nbsp;↗</span>
              </a>
              <template v-else>{{ project.name }}</template>
            </h3>
            <p class="mt-1 text-muted">{{ t.projects.items[project.id].tagline }}</p>
            <p class="mt-2 text-sm text-accent">{{ t.projects.items[project.id].role }}</p>
            <ul class="mt-3 flex flex-wrap gap-1.5" :aria-label="t.projects.technologies">
              <li v-for="tech in project.tech" :key="tech" class="pill">{{ tech }}</li>
            </ul>
          </div>
        </article>

        <!-- La maqueta intercala el stack justo después del proyecto principal. -->
        <div v-if="index === 0" class="tile md:col-span-2 lg:col-span-1">
          <h3 class="label">{{ t.projects.stackTitle }}</h3>
          <ul class="stack">
            <li v-for="item in profile.stack" :key="item">{{ item }}</li>
            <li>{{ t.projects.stackAi }}</li>
          </ul>
        </div>
      </template>

      <div class="tile journey reveal flex flex-col justify-between gap-4 md:col-span-2">
        <h3 class="label">{{ t.projects.journeyTitle }}</h3>
        <ol>
          <li v-for="(step, index) in profile.journey" :key="step">
            <component :is="step === 'web' ? 'strong' : 'span'">{{ t.projects.journey[step] }}</component>
            <span v-if="index < profile.journey.length - 1" aria-hidden="true"> →</span>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped>
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--color-line);
  border-radius: 28px;
  background: var(--color-surface);
}

/* Si la fila es más alta que la tarjeta, la imagen ocupa el sobrante. */
.media {
  position: relative;
  flex: 1 0 auto;
  width: 100%;
  border-bottom: 1px solid var(--color-line);
}

.media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: left top;
}

.media--center img {
  object-position: center top;
}

/* El enlace del título cubre toda la tarjeta. */
.stretched::after {
  content: '';
  position: absolute;
  inset: 0;
}

.card:has(a:focus-visible) {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}

.card:has(a:focus-visible) a {
  outline: none;
}

.stack {
  display: flex;
  flex-wrap: wrap;
  column-gap: 1.5rem;
  row-gap: 0.5rem;
  margin-top: 1rem;
  font-size: 1.5rem;
  font-weight: 500;
  line-height: 1.25;
}

.stack li:last-child {
  color: var(--color-accent);
}

@media (min-width: 64rem) {
  .stack {
    flex-direction: column;
    row-gap: 0.875rem;
    font-size: clamp(1.25rem, 2vw, 1.75rem);
  }
}

.journey {
  border-color: var(--color-ink);
  background: var(--color-ink);
  color: var(--color-ground);
}

.journey .label {
  color: #4C545E;
}

.journey ol {
  display: flex;
  flex-wrap: wrap;
  column-gap: 0.35em;
  font-size: clamp(1.375rem, 2.4vw, 1.875rem);
  font-weight: 500;
  line-height: 1.25;
}

.journey li {
  white-space: nowrap;
}
</style>
