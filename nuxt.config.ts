import tailwindcss from '@tailwindcss/vite'
import { alternates, localePath, locales } from './app/i18n/locales'

const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'https://isaacmayne.netlify.app'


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
      // Título, descripción y textos de redes dependen del idioma: ver `pages/index.vue`.
      htmlAttrs: { lang: 'es' },
      meta: [
        { name: 'theme-color', content: '#0E1013' },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:site_name', content: 'Isaac Mayné' },
        { property: 'og:type', content: 'website' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
    },
  },

  typescript: {
    strict: true,
  },

  sitemap: {
    // Solo las cuatro portadas, cada una con sus equivalentes en otros idiomas.
    excludeAppSources: true,
    urls: locales.map(locale => ({ loc: localePath(locale), alternatives: alternates(siteUrl) })),
  },

  // Sirve HTML, JS y CSS precomprimidos (gzip y brotli).
  nitro: {
    compressPublicAssets: true,
    // Genera `ca.html` y no `ca/index.html`: así Netlify no redirige `/ca` a `/ca/`.
    prerender: { autoSubfolderIndex: false },
  },

  routeRules: {
    ...Object.fromEntries(locales.map(locale => [localePath(locale), { prerender: true }])),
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
