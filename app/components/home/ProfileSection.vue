<script setup lang="ts">
import { profile } from '~/data/profile'
import { skillGroups } from '~/data/skills'
</script>

<template>
  <section id="perfil" class="shell section" aria-labelledby="perfil-titulo">
    <h2 id="perfil-titulo" class="mb-5">Perfil</h2>

    <div class="mosaic lg:grid-cols-4">
      <div class="tile reveal lg:col-span-3">
        <p class="bio">{{ profile.bio }}</p>
      </div>

      <div class="tile reveal">
        <h3 class="label">Especialidades</h3>
        <ul class="mt-4 space-y-3 text-xl leading-snug font-medium">
          <li v-for="specialty in profile.specialties" :key="specialty">{{ specialty }}</li>
        </ul>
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

/* Cinco grupos en dos columnas: el último ocupa la fila entera. */
@media (min-width: 48rem) and (max-width: 63.99rem) {
  .skills > li:last-child {
    grid-column: span 2;
  }
}
</style>
