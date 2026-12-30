<script setup lang="ts">
import ContactSection from '~/components/home/ContactSection.vue'
import ExperienceSection from '~/components/home/ExperienceSection.vue'
import HeroSection from '~/components/home/HeroSection.vue'
import ProfileSection from '~/components/home/ProfileSection.vue'
import ProjectList from '~/components/home/ProjectList.vue'
import { profile } from '~/data/profile'

const { public: { siteUrl, linkedinUrl, githubUrl } } = useRuntimeConfig()

useHead({
  link: [{ rel: 'canonical', href: `${siteUrl}/` }],
  meta: [{ property: 'og:url', content: `${siteUrl}/` }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: profile.name,
        jobTitle: profile.role,
        description: profile.bio,
        url: `${siteUrl}/`,
        image: `${siteUrl}/images/isaac-image.jpg`,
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
