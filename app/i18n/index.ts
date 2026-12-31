import type { Period } from '~/types'
import { localeFromPath, type Locale } from './locales'
import ca from './messages/ca'
import en from './messages/en'
import es from './messages/es'
import it from './messages/it'
import type { Messages } from './types'

const messages: Record<Locale, Messages> = { es, ca, en, it }

/** No es reactivo: cambiar de idioma recarga la página. */
export function useI18n() {
  const locale = localeFromPath(useRoute().path)
  return { locale, t: messages[locale] }
}

// Sin `Intl.DateTimeFormat`: servidor y navegador podrían no coincidir al hidratar.
export function formatPeriod(period: Period, t: Messages): string {
  const format = (date: string) => {
    if (date === 'present') return t.experience.present
    const [year, month] = date.split('-')
    return month ? `${t.experience.months[Number(month) - 1]} ${year}` : date
  }

  return [period.from, period.to].filter(date => date !== undefined).map(format).join(' - ')
}
