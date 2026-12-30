import tailwindcss from '@tailwindcss/vite'

const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'https://isaacmayne.netlify.app'

const title = 'Isaac Mayné, desarrollador web full-stack'
const description = 'Portfolio de Isaac Mayné, desarrollador web full-stack especializado en Nuxt, Vue, TypeScript, Supabase y Cloudflare. Proyectos, experiencia y contacto.'
const ogImage = `${siteUrl}/images/og.png`
const ogImageAlt = 'Isaac Mayné. Desarrollador full-stack. Creo plataformas web de principio a fin.'

// El email no viaja en claro (HTML, payload ni JS): se invierte y se pasa a base64.
// Se decodifica en el navegador (app/data/contact.ts). Frena a los rastreadores
// simples; no es cifrado.
const emailCode = Buffer.from([...(process.env.NUXT_PUBLIC_EMAIL ?? '')].reverse().join('')).toString('base64')

// Cabeceras de seguridad. Como `routeRules`, Nitro las aplica a las respuestas del
// servidor y, en Netlify, las escribe además en `_headers` para lo estático.
// 'unsafe-inline' es necesario: Nuxt inyecta scripts y estilos en línea.
const securityHeaders = {
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join('; '),
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()',
}

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  $development: {
    devtools: { enabled: true },
  },
  // Solo en producción: la CSP bloquearía la recarga en caliente de desarrollo.
  $production: {
    routeRules: {
      '/**': { headers: securityHeaders },
      // 7 días, sin `immutable`: el nombre no lleva hash y la foto puede cambiar.
      // Netlify traslada esta cabecera a las versiones de `/.netlify/images`.
      '/images/isaac-mayne.jpg': { headers: { 'Cache-Control': 'public, max-age=604800, stale-while-revalidate=86400' } },
    },
  },

  modules: [
    '@nuxt/fonts',
    '@nuxt/image',
    '@nuxtjs/robots',
    '@nuxtjs/sitemap',
  ],

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  fonts: {
    families: [
      { name: 'Outfit', provider: 'google', weights: [400, 500, 700] },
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
        { name: 'theme-color', content: '#0E1013' },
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
      emailCode,
      linkedinUrl: '',
      githubUrl: '',
    },
  },
})
