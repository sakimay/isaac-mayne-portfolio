<script setup lang="ts">
import { education } from '~/data/education'
import { otherExperience, workExperience } from '~/data/experience'
import { formatPeriod, useI18n } from '~/i18n'

const { t } = useI18n()

const extras = [
  ...education.map(entry => ({
    id: entry.id,
    title: t.experience.education[entry.id].title,
    detail: t.experience.education[entry.id].detail,
    place: entry.institution,
    period: formatPeriod(entry.period, t),
  })),
  ...otherExperience.map(entry => ({
    id: entry.id,
    title: t.experience.others[entry.id].role,
    detail: null,
    place: entry.company,
    period: formatPeriod(entry.period, t),
  })),
]
</script>

<template>
  <section id="experiencia" class="shell section" aria-labelledby="experiencia-titulo">
    <h2 id="experiencia-titulo" class="mb-5">{{ t.experience.title }}</h2>

    <div class="mosaic lg:grid-cols-2">
      <article
        v-for="job in workExperience"
        :id="`exp-${job.id}`"
        :key="job.id"
        class="tile reveal"
        :class="{ '!border-accent lg:col-span-2': job.featured }"
      >
        <p class="flex flex-wrap items-center gap-2 text-muted">
          <span v-if="job.current" class="now">{{ job.featured ? t.experience.currentJob : t.experience.now }}</span>
          {{ formatPeriod(job.period, t) }}
        </p>
        <h3 class="mt-4 text-2xl">{{ job.personal ? `${job.company} · ${t.experience.personalProject}` : job.company }}</h3>
        <p class="mt-1 text-lg text-accent">{{ t.experience.jobs[job.id].role }}</p>
        <p v-if="t.experience.jobs[job.id].location" class="mt-1 text-sm text-faint">{{ t.experience.jobs[job.id].location }}</p>
        <ul class="mt-4 space-y-2 text-muted">
          <li v-for="highlight in t.experience.jobs[job.id].highlights" :key="highlight" class="highlight">{{ highlight }}</li>
        </ul>
      </article>
    </div>

    <div id="formacion" class="mt-10">
      <h3 class="mb-4 text-2xl">{{ t.experience.educationTitle }}</h3>

      <ul class="mosaic md:grid-cols-2 lg:grid-cols-4">
        <li v-for="entry in extras" :key="entry.id" class="tile reveal flex flex-col !p-5">
          <p class="text-sm text-accent">{{ entry.period }}</p>
          <p class="mt-2 text-lg leading-snug font-medium">{{ entry.title }}</p>
          <p v-if="entry.detail" class="mt-1 leading-snug">{{ entry.detail }}</p>
          <p v-if="entry.place" class="mt-auto pt-2 text-sm text-faint">{{ entry.place }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.now {
  border-radius: 99px;
  background: var(--color-accent);
  color: var(--color-on-accent);
  padding: 0.1rem 0.75rem;
  font-size: 0.875rem;
  font-weight: 700;
}

.highlight {
  position: relative;
  padding-left: 1.1rem;
  line-height: 1.45;
}

.highlight::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.55em;
  width: 6px;
  height: 6px;
  border-radius: 99px;
  background: var(--color-faint);
}
</style>
