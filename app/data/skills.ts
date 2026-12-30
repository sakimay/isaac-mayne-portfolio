import type { SkillGroup } from '~/types'

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    skills: [
      { id: 'nuxt', name: 'Nuxt / Vue' },
      { id: 'react', name: 'React / Next.js' },
      { id: 'typescript', name: 'TypeScript' },
      { id: 'tailwind', name: 'Tailwind CSS' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend y APIs',
    skills: [
      { id: 'node', name: 'Node.js' },
      { id: 'php', name: 'PHP / Laravel' },
      { id: 'rest', name: 'REST APIs' },
      { id: 'webhooks', name: 'Webhooks' },
    ],
  },
  {
    id: 'database',
    label: 'Datos',
    skills: [
      { id: 'supabase', name: 'Supabase' },
      { id: 'postgres', name: 'PostgreSQL' },
      { id: 'mysql', name: 'MySQL' },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud y despliegue',
    skills: [
      { id: 'cloudflare', name: 'Cloudflare' },
      { id: 'vercel', name: 'Vercel' },
      { id: 'aws', name: 'AWS' },
      { id: 'cicd', name: 'CI/CD' },
    ],
  },
  {
    id: 'automation',
    label: 'IA y automatización',
    skills: [
      { id: 'llm', name: 'Integración de LLM' },
      { id: 'agents', name: 'Automatización con IA' },
      { id: 'scraping', name: 'Web Scraping' },
      { id: 'seo', name: 'SEO técnico' },
    ],
  },
]