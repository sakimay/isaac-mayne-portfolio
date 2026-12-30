import type { EducationEntry } from '~/types'

export const education: EducationEntry[] = [
  {
    id: 'programacion-inteligente',
    title: 'Programación Inteligente: domina el desarrollo asistido con IA',
    institution: 'Training IT',
    period: '2026',
    span: { label: 'Desarrollo asistido con IA', start: '2026-01', end: '2026-12' },
    description: 'Spec-Driven Development',
  },
  {
    id: 'react-typescript',
    title: 'Curso de React y TypeScript',
    institution: 'Udemy',
    period: '2024',
    span: { label: 'Curso de React y TypeScript', start: '2024-01', end: '2024-12' },
    description: 'Hooks y State hasta TypeScript, Zod, Zustand, React Query, Next.js, React Router, MERN y PERN',
  },
  {
    id: 'vue-fernando-herrera',
    title: 'Curso de Vue js - Fernando Herrera',
    institution: 'Udemy',
    period: '2022',
    span: { label: 'Curso de Vue', start: '2022-01', end: '2022-12' },
    description: 'Pinia, unit test, composition api, autenticación, composables, deployment, file structure, lazy load, vitest y más',
  },
  {
    id: 'grado-superior-dam',
    title: 'Ciclo formativo de grado Superior',
    institution: 'Linkia FP - Barcelona',
    period: '2016 - 2019',
    span: { label: 'Desarrollo de aplicaciones web', start: '2016-01', end: '2019-12' },
    description: 'Desarrollo de aplicaciones web',
  },
  {
    id: 'grado-superior-topografia',
    title: 'Ciclo formativo de grado Superior',
    institution: 'Escola del Treball - Barcelona',
    period: '2008 - 2010',
    span: { label: 'Topografía', start: '2008-01', end: '2010-12' },
    description: 'Desarrollo de proyectos urbanísticos y operaciones topográficas',
  },
  {
    id: 'tecnico-sonido',
    title: 'Técnico de sonido especializado',
    institution: 'Microfusa - Barcelona',
    period: '2003 - 2006',
    span: { label: 'Técnico de sonido', start: '2003-01', end: '2006-12' },
    description: 'Especializado en estudio de grabación, directos y música avanzada',
  },
]
