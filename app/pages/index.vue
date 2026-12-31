<script setup lang="ts">
import ContactSection from '~/components/home/ContactSection.vue'
import ExperienceSection from '~/components/home/ExperienceSection.vue'
import HeroSection from '~/components/home/HeroSection.vue'
import ProfileSection from '~/components/home/ProfileSection.vue'
import ProjectList from '~/components/home/ProjectList.vue'
import { profile } from '~/data/profile'
import { useI18n } from '~/i18n'
import { alternates, defaultLocale, localePath, localeTags, locales } from '~/i18n/locales'

// Una sola página para los cuatro idiomas; el castellano va sin prefijo.
definePageMeta({ path: '/:locale(ca|en|it)?' })

const { public: { siteUrl, linkedinUrl, githubUrl } } = useRuntimeConfig()

const { locale, t } = useI18n()

const url = `${siteUrl}${localePath(locale)}`
const { title, description, ogImageAlt, jobTitle } = t.seo
const ogImage = `${siteUrl}/images/og${locale === defaultLocale ? '' : `-${locale}`}.png`
const ogLocale = (tag: string) => tag.replace('-', '_')

useHead({
  title,
  link: [
    { rel: 'canonical', href: url },
    ...alternates(siteUrl).map(link => ({ key: `alternate-${link.hreflang}`, rel: 'alternate' as const, ...link })),
  ],
  meta: [
    { name: 'description', content: description },
    { property: 'og:url', content: url },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:image', content: ogImage },
    { property: 'og:image:alt', content: ogImageAlt },
    { property: 'og:locale', content: ogLocale(localeTags[locale]) },
    ...locales.filter(other => other !== locale).map(other => (
      { key: `og-locale-${other}`, property: 'og:locale:alternate', content: ogLocale(localeTags[other]) }
    )),
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: ogImage },
    { name: 'twitter:image:alt', content: ogImageAlt },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name: profile.name,
        jobTitle,
        description: t.profile.bio,
        url: `${siteUrl}/`,
        image: `${siteUrl}${profile.photo}`,
        knowsAbout: profile.tech,
        sameAs: [linkedinUrl, githubUrl].filter(Boolean),
      }),
    },
  ],
})
</script>

<template>
  <div>
    <main id="contenido" tabindex="-1" class="outline-none">
      <HeroSection />
      <ProjectList />
      <ProfileSection />
      <ExperienceSection />
    </main>
    <ContactSection />
  </div>
</template>
