<script setup lang="ts">
import ExternalLink from '~/components/site/ExternalLink.vue'
import { useContactLinks } from '~/data/contact'

const links = useContactLinks()
const email = links.find(link => link.id === 'email')
const profiles = links.filter(link => link.id !== 'email')
</script>

<template>
  <footer id="contacto" class="shell section pb-5">
    <div class="tile gradient reveal !py-12 md:!px-12 md:!py-16">
      <h2>Hablemos.</h2>

      <p v-if="email" class="mt-6">
        <a :href="email.href" class="email inline-block underline-offset-8 hover:underline">{{ email.value }}</a>
      </p>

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
