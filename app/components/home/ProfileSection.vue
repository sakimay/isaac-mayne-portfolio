<script setup lang="ts">
import { profile } from '~/data/profile'
import { skillGroups } from '~/data/skills'
</script>

<template>
  <section id="perfil" class="shell section" aria-labelledby="perfil-titulo">
    <h2 id="perfil-titulo" class="mb-5">Perfil</h2>

    <div class="mosaic lg:grid-cols-4">
      <div class="tile reveal lg:col-span-3">
        <h3 class="label mb-4">Sobre mí</h3>
        <p class="bio">{{ profile.bio }}</p>
      </div>

      <div class="tile reveal">
        <h3 class="label">Especialidades</h3>
        <ul class="mt-4 space-y-3 text-xl leading-snug font-medium">
          <li v-for="specialty in profile.specialties" :key="specialty">{{ specialty }}</li>
        </ul>
      </div>
    </div>

    <div class="mosaic mt-5 md:grid-cols-2 lg:grid-cols-4">
      <div class="tile reveal md:col-span-2 lg:row-span-2">
        <h3 class="label">De la música al código</h3>
        <p class="mt-4 text-xl leading-relaxed">{{ profile.story }}</p>
      </div>

      <div class="tile reveal md:col-span-2">
        <h3 class="label">Proyecto destacado</h3>
        <p class="mt-3 text-accent">
          <strong class="figure">{{ profile.highlight.value }}</strong> <span class="text-xl">{{ profile.highlight.unit }}</span>
        </p>
        <p class="mt-2 text-muted">{{ profile.highlight.text }}</p>
      </div>

      <div class="tile reveal">
        <h3 class="label">Fuera del código</h3>
        <p class="mt-4 text-muted">{{ profile.offCode }}</p>
      </div>

      <div class="tile reveal">
        <h3 class="label">Idiomas</h3>
        <dl class="mt-4 space-y-3">
          <div v-for="language in profile.languages" :key="language.name">
            <dt class="font-medium">{{ language.name }}</dt>
            <dd class="text-muted">{{ language.level }}</dd>
          </div>
        </dl>
      </div>
    </div>

    <ul class="skills mosaic mt-5 md:grid-cols-2 lg:grid-cols-5">
      <li v-for="group in skillGroups" :key="group.id" class="tile reveal !p-5">
        <h3 class="text-lg text-accent">{{ group.label }}</h3>
        <ul class="mt-2 text-muted">
          <li v-for="skill in group.skills" :key="skill.id">{{ skill.name }}</li>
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
