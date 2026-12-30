<script setup lang="ts">
import { profile } from '~/data/profile'
import { skillGroups } from '~/data/skills'
</script>

<template>
  <section id="perfil" class="shell section" aria-labelledby="perfil-titulo">
    <h2 id="perfil-titulo" class="mb-8">Perfil</h2>

    <div class="grid gap-x-10 gap-y-12 border-t border-line pt-6 md:grid-cols-12">
      <div class="md:col-span-7">
        <p class="bio">{{ profile.bio }}</p>

        <ul class="mt-8 space-y-1">
          <li v-for="specialty in profile.specialties" :key="specialty">{{ specialty }}</li>
        </ul>
      </div>

      <dl class="md:col-span-5">
        <div v-for="group in skillGroups" :key="group.id" class="border-b border-line py-4 first:pt-0">
          <dt class="font-semibold">{{ group.label }}</dt>
          <dd class="mt-1 text-muted">{{ group.skills.map(skill => skill.name).join(', ') }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.bio {
  max-width: 62ch;
  font-family: var(--font-serif);
  font-size: clamp(1.25rem, 1.8vw, 1.625rem);
  line-height: 1.5;
}
</style>
