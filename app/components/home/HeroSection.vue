<script setup lang="ts">
import { useContactLinks } from '~/data/contact'
import { workExperience } from '~/data/experience'
import { profile } from '~/data/profile'

const current = workExperience
  .filter(job => job.current)
  .map(job => job.company.split(' · ')[0])
  .join(' y ')

const [firstName, ...lastNames] = profile.name.split(' ')

// «full-stack» no debe partirse por el guion al final de una línea.
const headline = profile.headline.split(/(full-stack)/)

// Sin contactos configurados, el bloque no enlaza a ningún sitio.
const hasContact = useContactLinks().length > 0
</script>

<template>
  <div class="shell mosaic lg:grid-cols-4">
    <div class="tile hero flex flex-col justify-between gap-10 lg:col-span-3">
      <p v-if="current" class="flex items-start gap-2.5 text-lg text-muted">
        <span class="dot" aria-hidden="true" />
        Trabajando en {{ current }}
      </p>

      <h1>
        Hola, soy {{ firstName }}<span class="sr-only">{{ ` ${lastNames.join(' ')}` }}</span>.
        <span class="block text-faint">
          <template v-for="(part, index) in headline" :key="index"><span v-if="part === 'full-stack'" class="whitespace-nowrap">{{ part }}</span><template v-else>{{ part }}</template></template>
        </span>
      </h1>
    </div>

    <component
      :is="hasContact ? 'a' : 'div'"
      :href="hasContact ? '#contacto' : undefined"
      class="tile gradient flex flex-col justify-between gap-8"
      :class="{ lift: hasContact }"
    >
      <span class="text-xl font-medium lg:text-lg xl:text-xl">Desarrollador web<br>full-stack</span>
      <span v-if="hasContact" class="write leading-none font-bold">Escríbeme <span aria-hidden="true">↗</span></span>
    </component>
  </div>
</template>

<style scoped>
.hero {
  padding: clamp(1.5rem, 4vw, 2.75rem);
}

h1 {
  font-size: clamp(2.25rem, 4.8vw, 4rem);
  line-height: 1.02;
  letter-spacing: -0.03em;
}

/* Cabe en una línea también en la columna estrecha de 1024px. */
.write {
  font-size: clamp(1.625rem, 2.7vw, 2.25rem);
  white-space: nowrap;
}

.dot {
  flex: none;
  width: 10px;
  height: 10px;
  margin-top: 0.55rem;
  border-radius: 99px;
  background: #4ADE9A;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  50% {
    opacity: 0.35;
  }
}
</style>
