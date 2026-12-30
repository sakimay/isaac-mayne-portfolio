<script setup lang="ts">
import ExternalLink from '~/components/site/ExternalLink.vue'
import { useContactLinks } from '~/data/contact'

const links = useContactLinks()
const email = links.find(link => link.id === 'email')
const profiles = links.filter(link => link.id !== 'email')
</script>

<template>
  <footer id="contacto" class="contact section bg-accent py-16 text-white md:py-24">
    <div class="shell">
      <h2>Hablemos.</h2>

      <p v-if="email" class="mt-6">
        <a :href="email.href" class="email link inline-block">{{ email.value }}</a>
      </p>

      <ul v-if="profiles.length" class="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-lg">
        <li v-for="link in profiles" :key="link.id">
          <ExternalLink :href="link.href">{{ link.label }}</ExternalLink>
        </li>
      </ul>
    </div>
  </footer>
</template>

<style scoped>
.contact :deep(:focus-visible) {
  outline-color: #fff;
}

.email {
  max-width: 100%;
  font-size: clamp(1.5rem, 4.5vw, 4rem);
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
}
</style>
