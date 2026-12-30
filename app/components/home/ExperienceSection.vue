<script setup lang="ts">
import { education } from '~/data/education'
import { otherExperience, workExperience } from '~/data/experience'

// En los ciclos el título es genérico: la descripción dice de qué son.
const GENERIC_TITLE = 'Ciclo formativo de grado Superior'
</script>

<template>
  <section id="experiencia" class="shell section" aria-labelledby="experiencia-titulo">
    <h2 id="experiencia-titulo" class="mb-8">Experiencia</h2>

    <article
      v-for="job in workExperience"
      :id="`exp-${job.id}`"
      :key="job.id"
      class="grid gap-x-10 gap-y-3 border-t border-line py-8 md:grid-cols-12"
    >
      <div class="text-muted md:col-span-4">
        <p>{{ job.period }}</p>
        <p v-if="job.location" class="text-sm">{{ job.location }}</p>
      </div>

      <div class="md:col-span-8">
        <h3 class="text-2xl">{{ job.role }}</h3>
        <p class="mt-1 font-medium">{{ job.company }}</p>
        <ul class="mt-4 space-y-2">
          <li v-for="highlight in job.highlights" :key="highlight" class="serif">{{ highlight }}</li>
        </ul>
      </div>
    </article>

    <div id="formacion" class="border-t border-line pt-8">
      <h3 class="mb-6 text-2xl">Formación y otros oficios</h3>

      <ul>
        <li
          v-for="entry in education"
          :key="entry.id"
          class="grid gap-x-10 border-b border-line py-3 md:grid-cols-12"
        >
          <p class="text-muted md:col-span-4">{{ entry.period }}</p>
          <div class="md:col-span-8">
            <p class="font-medium">{{ entry.title }}</p>
            <p v-if="entry.title === GENERIC_TITLE && entry.description">{{ entry.description }}</p>
            <p class="text-sm text-muted">{{ entry.institution }}</p>
          </div>
        </li>
        <li
          v-for="entry in otherExperience"
          :key="entry.id"
          class="grid gap-x-10 border-b border-line py-3 md:grid-cols-12"
        >
          <p class="text-muted md:col-span-4">{{ entry.period }}</p>
          <p class="font-medium md:col-span-8">{{ entry.role }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
