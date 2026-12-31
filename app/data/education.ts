import type { EducationEntry } from '~/types'

export const education: EducationEntry[] = [
  {
    id: 'programacion-inteligente',
    institution: 'Training IT',
    period: { from: '2026' },
    // No se muestra: no se traduce.
    description: 'Spec-Driven Development',
  },
  {
    id: 'react-typescript',
    institution: 'Udemy',
    period: { from: '2024' },
    // No se muestra: no se traduce.
    description: 'Hooks y State hasta TypeScript, Zod, Zustand, React Query, Next.js, React Router, MERN y PERN',
  },
  {
    id: 'vue-fernando-herrera',
    institution: 'Udemy',
    period: { from: '2022' },
    // No se muestra: no se traduce.
    description: 'Pinia, unit test, composition api, autenticación, composables, deployment, file structure, lazy load, vitest y más',
  },
  {
    id: 'grado-superior-dam',
    institution: 'Linkia FP - Barcelona',
    period: { from: '2016', to: '2019' },
  },
  {
    id: 'grado-superior-topografia',
    institution: 'Escola del Treball - Barcelona',
    period: { from: '2008', to: '2010' },
  },
  {
    id: 'tecnico-sonido',
    institution: 'Microfusa - Barcelona',
    period: { from: '2003', to: '2006' },
    // No se muestra: no se traduce.
    description: 'Especializado en estudio de grabación, directos y música avanzada',
  },
]
