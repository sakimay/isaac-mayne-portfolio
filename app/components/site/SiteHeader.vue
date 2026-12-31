<script setup lang="ts">
import LanguageSwitcher from '~/components/site/LanguageSwitcher.vue'
import { profile } from '~/data/profile'
import { useI18n } from '~/i18n'
import { localePath } from '~/i18n/locales'

const { locale, t } = useI18n()
const home = localePath(locale)

const links = [
  { href: `${home}#proyectos`, label: t.nav.projects },
  { href: `${home}#perfil`, label: t.nav.profile },
  { href: `${home}#experiencia`, label: t.nav.experience },
  { href: `${home}#contacto`, label: t.nav.contact },
]
</script>

<template>
  <header class="shell flex flex-wrap items-center gap-3 py-5">
    <NuxtLink :to="home" class="py-1 text-xl font-bold">
      {{ profile.name }}
    </NuxtLink>

    <LanguageSwitcher class="ml-auto" />

    <nav :aria-label="t.nav.label" class="w-full md:w-auto">
      <ul class="flex flex-wrap gap-1 sm:gap-2">
        <li v-for="link in links" :key="link.href">
          <!-- <a> nativo: al saltar a un ancla el foco de teclado sigue a la sección. -->
          <a :href="link.href" class="pill inline-block !px-2 !text-[0.8125rem] py-1 sm:!px-3 sm:!text-sm hover:border-accent hover:text-ink">
            {{ link.label }}
          </a>
        </li>
      </ul>
    </nav>
  </header>
</template>
