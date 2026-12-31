<script setup lang="ts">
import ExternalLink from '~/components/site/ExternalLink.vue'
import { useContactLinks, useEmail } from '~/data/contact'
import { useI18n } from '~/i18n'

const { t } = useI18n()

const profiles = useContactLinks()
const { hasEmail, address } = useEmail()

// Para quien no tiene una aplicación de correo asociada a «mailto».
const copied = ref(false)
async function copyEmail() {
  if (!address.value) return
  try {
    await navigator.clipboard.writeText(address.value)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2500)
  }
  catch {
    // Sin permiso para el portapapeles: la dirección sigue visible para copiarla a mano.
  }
}

// Con `v-html`: un <noscript> escrito en la plantilla provoca avisos de hidratación.
const noScript = `<noscript><p class="mt-3 text-lg">${t.contact.noScript}</p></noscript>`
</script>

<template>
  <footer id="contacto" class="shell section pb-5">
    <div class="tile gradient reveal !py-12 md:!px-12 md:!py-16">
      <h2>{{ t.contact.title }}</h2>

      <template v-if="hasEmail">
        <p class="mt-6">
          <a v-if="address" :href="`mailto:${address}`" class="email inline-block underline-offset-8 hover:underline">{{ address }}</a>
          <span v-else class="email inline-block">{{ t.contact.emailFallback }}</span>
        </p>
        <p v-if="address" class="mt-4">
          <button type="button" class="copy text-lg font-medium" @click="copyEmail">{{ copied ? t.contact.copied : t.contact.copy }}</button>
          <span class="sr-only" aria-live="polite">{{ copied ? t.contact.copied : '' }}</span>
        </p>
        <div v-html="noScript" />
      </template>

      <ul v-if="profiles.length" class="mt-8 flex flex-wrap gap-3 text-lg font-medium">
        <li v-for="link in profiles" :key="link.id" class="profile">
          <ExternalLink :href="link.href">{{ link.label }}</ExternalLink>
        </li>
      </ul>
    </div>
  </footer>
</template>

<style scoped>
.email {
  max-width: 100%;
  font-size: clamp(1.375rem, 5.8vw, 4.5rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
}

.copy {
  cursor: pointer;
  border: 1.5px solid currentColor;
  border-radius: 99px;
  padding: 0.5rem 1.4rem;
}

.copy:hover {
  text-decoration: underline;
}

.profile :deep(a) {
  border-radius: 99px;
  background: var(--color-ground);
  color: var(--color-ink);
  padding: 0.6rem 1.4rem;
  text-decoration: none;
}

.profile :deep(a:hover) {
  text-decoration: underline;
}

.profile :deep(a:focus-visible) {
  outline-offset: 3px;
}
</style>
