import type { SkillGroup } from '~/types'

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    skills: [
      { id: 'nuxt', name: 'Nuxt / Vue' },
      { id: 'react', name: 'React / Next.js' },
      { id: 'typescript', name: 'TypeScript' },
      { id: 'tailwind', name: 'Tailwind CSS' },
    ],
  },
  {
    id: 'backend',
    skills: [
      { id: 'node', name: 'Node.js' },
      { id: 'php', name: 'PHP / Laravel' },
      { id: 'rest', name: 'REST APIs' },
      { id: 'webhooks', name: 'Webhooks' },
    ],
  },
  {
    id: 'database',
    skills: [
      { id: 'supabase', name: 'Supabase' },
      { id: 'postgres', name: 'PostgreSQL' },
      { id: 'mysql', name: 'MySQL' },
    ],
  },
  {
    id: 'cloud',
    skills: [
      { id: 'cloudflare', name: 'Cloudflare' },
      { id: 'vercel', name: 'Vercel' },
      { id: 'aws', name: 'AWS' },
      { id: 'cicd', name: 'CI/CD' },
    ],
  },
  {
    id: 'automation',
    skills: [
      { id: 'llm' },
      { id: 'agents' },
      { id: 'scraping', name: 'Web Scraping' },
      { id: 'seo' },
    ],
  },
]