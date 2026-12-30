import type { TimelineItem, TimelineSpan } from '~/types'
import { education } from '~/data/education'
import { otherExperience, workExperience } from '~/data/experience'

export const CHART_START = 2003
// Constante de compilación (y no `new Date()`): ver `nuxt.config.ts`.
export const CHART_END = __CHART_END__

export const timeline: TimelineItem[] = [
  ...workExperience.map(e => ({ ...e.span, id: e.id, kind: e.kind, period: e.period, href: `#exp-${e.id}` })),
  ...otherExperience.map(e => ({ ...e.span, id: e.id, kind: 'otros' as const, period: e.period, href: '#formacion' })),
  ...education.map(e => ({ ...e.span, id: e.id, kind: 'formacion' as const, period: e.period, href: '#formacion' })),
].sort((a, b) => a.start.localeCompare(b.start))

/** 'YYYY-MM' a año decimal. `monthOffset` 0 = inicio del mes, 1 = final. */
function toYear(date: string, monthOffset: 0 | 1): number {
  const [year, month] = date.split('-').map(Number) as [number, number]
  return year + (month - 1 + monthOffset) / 12
}

export function yearToPercent(year: number): number {
  return ((year - CHART_START) / (CHART_END - CHART_START)) * 100
}

export function spanToPercent(span: TimelineSpan): { left: number, width: number } {
  const left = yearToPercent(toYear(span.start, 0))
  // Un `end` posterior a la compilación se recorta al borde.
  const end = span.end ? Math.min(toYear(span.end, 1), CHART_END) : CHART_END
  return { left, width: yearToPercent(end) - left }
}
