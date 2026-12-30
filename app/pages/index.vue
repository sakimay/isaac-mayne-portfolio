<script setup lang="ts">
import CareerTimeline from '~/components/home/CareerTimeline.vue'
import ContactSection from '~/components/home/ContactSection.vue'
import ExperienceSection from '~/components/home/ExperienceSection.vue'
import ProfileSection from '~/components/home/ProfileSection.vue'
import ProjectList from '~/components/home/ProjectList.vue'
import { profile } from '~/data/profile'

const { public: { siteUrl, linkedinUrl, githubUrl } } = useRuntimeConfig()

// «full-stack» no debe partirse por el guion al final de una línea.
const headline = profile.headline.split(/(full-stack)/)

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
      <div class="shell pt-4 md:pt-8">
        <h1>
          <template v-for="(part, index) in headline" :key="index"><span v-if="part === 'full-stack'" class="whitespace-nowrap">{{ part }}</span><template v-else>{{ part }}</template></template>
        </h1>
      </div>
      <CareerTimeline />
      <ProjectList />
      <ProfileSection />
      <ExperienceSection />
    </main>
    <ContactSection />
  </div>
</template>
