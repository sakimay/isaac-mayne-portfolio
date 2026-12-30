import tailwindcss from '@tailwindcss/vite'

const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'https://isaacmayne.netlify.app'

const title = 'Isaac Mayné, desarrollador web full-stack'
const description = 'Portfolio de Isaac Mayné, desarrollador web full-stack especializado en Nuxt, Vue, TypeScript, Supabase y Cloudflare. Proyectos, experiencia y contacto.'
const ogImage = `${siteUrl}/images/og.png`
const ogImageAlt = `${title}: de la arquitectura al despliegue.`

// «Hoy» en el gráfico: fin del mes en que se compila, como año decimal. Se fija
// aquí para que servidor y cliente pinten lo mismo.
const buildDate = new Date()
const chartEnd = buildDate.getFullYear() + (buildDate.getMonth() + 1) / 12

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxt/fonts',
    '@nuxt/image',
    '@nuxtjs/robots',
    '@nuxtjs/sitemap',
  ],

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
    define: {
      __CHART_END__: JSON.stringify(chartEnd),
    },
  },

  fonts: {
    families: [
      { name: 'Schibsted Grotesk', provider: 'google', weights: [400, 500, 600] },
      { name: 'Source Serif 4', provider: 'google', weights: [400, 600] },
    ],
  },

  site: {
    url: siteUrl,
    name: 'Isaac Mayné',
  },

  app: {
    head: {
      title,
      htmlAttrs: { lang: 'es' },
      meta: [
        { name: 'description', content: description },
        { name: 'theme-color', content: '#ECEEEB' },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:site_name', content: 'Isaac Mayné' },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:type', content: 'website' },
        { property: 'og:image', content: ogImage },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: ogImageAlt },
        { property: 'og:locale', content: 'es_ES' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: description },
        { name: 'twitter:image', content: ogImage },
        { name: 'twitter:image:alt', content: ogImageAlt },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
    },
  },

  typescript: {
    strict: true,
  },

  // Sirve HTML, JS y CSS precomprimidos (gzip y brotli).
  nitro: {
    compressPublicAssets: true,
  },

  routeRules: {
    '/': { prerender: true },
  },

  runtimeConfig: {
    public: {
      siteUrl,
      // Vacíos a propósito: se rellenan con NUXT_PUBLIC_*; nunca publicar un contacto falso.
      email: '',
      linkedinUrl: '',
      githubUrl: '',
    },
  },
})
