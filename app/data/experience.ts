import type { OtherExperienceEntry, WorkExperienceEntry } from '~/types'

export const workExperience: WorkExperienceEntry[] = [
  {
    id: 'global-planing-solutions',
    company: 'Global Planing Solutions',
    period: { from: '2025-04', to: 'present' },
    current: true,
    featured: true,
  },
  {
    id: 'rock-runners',
    company: 'Rock Runners',
    personal: true,
    period: { from: '2024-08', to: 'present' },
    current: true,
  },
  {
    id: 'padelnroll',
    company: 'PadelnRoll',
    personal: true,
    period: { from: '2026-07', to: 'present' },
    current: true,
  },
  {
    id: 'depatro-sl',
    company: 'Depatro SL (Hockerty/Sumissura)',
    period: { from: '2022-01', to: '2025-04' },
  },
  {
    id: 'rica-design',
    company: 'Rica Design',
    period: { from: '2020-01', to: '2022-01' },
  },
]

export const otherExperience: OtherExperienceEntry[] = [
  {
    id: 'tecnico-soporte',
    company: 'Maristes Sants-Les Corts',
    period: { from: '2020-09', to: '2021-09' },
    // No se muestra: no se traduce.
    description: 'Soporte a usuarios, mantenimiento de equipos y colaboración en proyectos educativos.',
  },
  {
    id: 'profesor-natacion',
    company: 'Maristes Sants-Les Corts',
    period: { from: '2008', to: '2021' },
    // No se muestra: no se traduce.
    description: 'Enseñanza y organización de actividades, desarrollo de liderazgo y trabajo en equipo.',
  },
]
