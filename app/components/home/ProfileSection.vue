<script setup lang="ts">
import { skillGroups } from '~/data/skills'
import { useI18n } from '~/i18n'

const { t } = useI18n()
</script>

<template>
  <section id="perfil" class="shell section" aria-labelledby="perfil-titulo">
    <h2 id="perfil-titulo" class="mb-5">{{ t.profile.title }}</h2>

    <div class="mosaic lg:grid-cols-4">
      <div class="tile reveal lg:col-span-3">
        <h3 class="label mb-4">{{ t.profile.about }}</h3>
        <p class="bio">{{ t.profile.bio }}</p>
      </div>

      <div class="tile reveal">
        <h3 class="label">{{ t.profile.specialtiesTitle }}</h3>
        <ul class="mt-4 space-y-3 text-xl leading-snug font-medium">
          <li v-for="specialty in t.profile.specialties" :key="specialty">{{ specialty }}</li>
        </ul>
      </div>
    </div>

    <div class="mosaic mt-5 md:grid-cols-2 lg:grid-cols-4">
      <div class="tile reveal md:col-span-2 lg:row-span-2">
        <h3 class="label">{{ t.profile.storyTitle }}</h3>
        <p class="mt-4 text-xl leading-relaxed">{{ t.profile.story }}</p>
      </div>

      <div class="tile reveal md:col-span-2">
        <h3 class="label">{{ t.profile.highlightTitle }}</h3>
        <p class="mt-3 text-accent">
          <strong class="figure">{{ t.profile.highlight.value }}</strong> <span class="text-xl">{{ t.profile.highlight.unit }}</span>
        </p>
        <p class="mt-2 text-muted">{{ t.profile.highlight.text }}</p>
      </div>

      <div class="tile reveal">
        <h3 class="label">{{ t.profile.offCodeTitle }}</h3>
        <p class="mt-4 text-muted">{{ t.profile.offCode }}</p>
      </div>

      <div class="tile reveal">
        <h3 class="label">{{ t.profile.languagesTitle }}</h3>
        <dl class="mt-4 space-y-3">
          <div v-for="language in t.profile.languages" :key="language.name">
            <dt class="font-medium">{{ language.name }}</dt>
            <dd class="text-muted">{{ language.level }}</dd>
          </div>
        </dl>
      </div>
    </div>

    <ul class="skills mosaic mt-5 md:grid-cols-2 lg:grid-cols-5">
      <li v-for="group in skillGroups" :key="group.id" class="tile reveal !p-5">
        <h3 class="text-lg text-accent">{{ t.skills.groups[group.id] }}</h3>
        <ul class="mt-2 text-muted">
          <li v-for="skill in group.skills" :key="skill.id">{{ skill.name === undefined ? t.skills.items[skill.id] : skill.name }}</li>
        </ul>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.bio {
  max-width: 48ch;
  font-size: clamp(1.25rem, 2.1vw, 1.75rem);
  line-height: 1.45;
}

.figure {
  font-size: clamp(2.5rem, 5vw, 4rem);
  line-height: 1;
  letter-spacing: -0.03em;
}

/* Cinco grupos en dos columnas: el último ocupa la fila entera. */
@media (min-width: 48rem) and (max-width: 63.99rem) {
  .skills > li:last-child {
    grid-column: span 2;
  }
}
</style>
