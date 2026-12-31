<script setup lang="ts">
import { useContactLinks, useEmail } from '~/data/contact'
import { workExperience } from '~/data/experience'
import { profile } from '~/data/profile'
import { useI18n } from '~/i18n'
import { localeTags } from '~/i18n/locales'

const { locale, t } = useI18n()

const current = new Intl.ListFormat(localeTags[locale]).format(
  workExperience.filter(job => job.featured).map(job => job.company),
)

const [firstName, ...lastNames] = profile.name.split(' ')

// «full-stack» no debe partirse por el guion al final de una línea.
// Las posiciones impares del resultado son las coincidencias.
const headline = t.hero.headline.split(/(full-stack)/i)

// Sin contactos configurados, el bloque no enlaza a ningún sitio.
const hasContact = useEmail().hasEmail || useContactLinks().length > 0
</script>

<template>
  <div class="shell mosaic lg:grid-cols-4">
    <div class="tile hero flex flex-col justify-between gap-10 lg:col-span-3">
      <p v-if="current" class="flex items-start gap-2.5 text-lg text-muted">
        <span class="dot" aria-hidden="true" />
        {{ t.hero.workingAt(current) }}
      </p>

      <h1>
        {{ t.hero.greeting }}{{ firstName }}<span class="sr-only">{{ ` ${lastNames.join(' ')}` }}</span>.
        <span class="block text-faint">
          <template v-for="(part, index) in headline" :key="index"><span v-if="index % 2" class="whitespace-nowrap">{{ part }}</span><template v-else>{{ part }}</template></template>
        </span>
      </h1>
    </div>

    <!-- Móvil: foto y debajo el bloque. Tablet: en paralelo. Escritorio: columna derecha. -->
    <div class="grid gap-5 sm:grid-cols-2 lg:flex lg:flex-col">
      <div class="photo">
        <NuxtImg
          :src="profile.photo"
          :alt="t.hero.photoAlt(profile.name)"
          width="400"
          height="400"
          densities="1x 2x"
          format="webp"
          loading="eager"
          fetchpriority="high"
        />
      </div>

      <component
        :is="hasContact ? 'a' : 'div'"
        :href="hasContact ? '#contacto' : undefined"
        class="tile gradient flex flex-1 flex-col justify-between gap-8"
        :class="{ lift: hasContact }"
      >
        <span class="text-xl font-medium lg:text-lg xl:text-xl">{{ t.hero.idea }}</span>
        <span v-if="hasContact" class="write leading-none font-bold">{{ t.hero.write }} <span aria-hidden="true">↗</span></span>
      </component>
    </div>
  </div>
</template>

<style scoped>
.hero {
  padding: clamp(1.5rem, 4vw, 2.75rem);
}

h1 {
  /* En pantallas muy estrechas baja para que quepa la palabra más larga. */
  font-size: clamp(min(2.25rem, 10vw), 4.8vw, 4rem);
  overflow-wrap: break-word;
  line-height: 1.02;
  letter-spacing: -0.03em;
}

/* Cabe en una línea también en la columna estrecha de 1024px. */
.write {
  font-size: clamp(1.625rem, 2.7vw, 2.25rem);
  white-space: nowrap;
}

/* Nunca se muestra a más de 400px de ancho (el archivo mide 800, para pantallas densas). */
.photo {
  justify-self: center;
  width: 100%;
  max-width: 400px;
  aspect-ratio: 5 / 4;
  overflow: hidden;
  border: 1px solid var(--color-line);
  border-radius: 28px;
}

/* El recorte sale por abajo: la cabeza queda entera. */
.photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
}

@media (min-width: 64rem) {
  .photo {
    flex: none;
  }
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
