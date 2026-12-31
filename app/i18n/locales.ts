// Sin alias ni APIs de Nuxt: este archivo también lo importa nuxt.config.
export const locales = ['es', 'ca', 'en', 'it'] as const

export type Locale = typeof locales[number]

export const defaultLocale: Locale = 'es'

export const localeNames: Record<Locale, string> = {
  es: 'Castellano',
  ca: 'Català',
  en: 'English',
  it: 'Italiano',
}

export const localeTags: Record<Locale, string> = {
  es: 'es-ES',
  ca: 'ca-ES',
  en: 'en-GB',
  it: 'it-IT',
}

export function localePath(locale: Locale): string {
  return locale === defaultLocale ? '/' : `/${locale}`
}

/** El idioma es el primer segmento de la ruta; si no lo es, el castellano. */
export function localeFromPath(path: string): Locale {
  const segment = path.split(/[/?#]/)[1]?.toLowerCase()
  return locales.find(locale => locale === segment) ?? defaultLocale
}

/** Enlaces `hreflang` de la portada, para la cabecera y el sitemap. */
export function alternates(siteUrl: string): { hreflang: Locale | 'x-default', href: string }[] {
  return [
    ...locales.map(locale => ({ hreflang: locale, href: `${siteUrl}${localePath(locale)}` })),
    { hreflang: 'x-default', href: `${siteUrl}/` },
  ]
}
