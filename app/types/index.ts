// Uniones explícitas: una entrada nueva obliga a traducirla en `app/i18n/messages`.
export type ProjectId = 'rock-runners' | 'kugat-studio' | 'padelnroll' | 'luckyrunners'
export type JobId = 'global-planing-solutions' | 'rock-runners' | 'padelnroll' | 'depatro-sl' | 'rica-design'
export type OtherExperienceId = 'tecnico-soporte' | 'profesor-natacion'
export type EducationId =
  | 'programacion-inteligente'
  | 'react-typescript'
  | 'vue-fernando-herrera'
  | 'grado-superior-dam'
  | 'grado-superior-topografia'
  | 'tecnico-sonido'
export type SkillGroupId = 'frontend' | 'backend' | 'database' | 'cloud' | 'automation'
export type TranslatedSkillId = 'llm' | 'agents' | 'seo'
export type JourneyId = 'music' | 'surveying' | 'swimming' | 'web' | 'product'

/** 'AAAA' o 'AAAA-MM'. `to: 'present'` es la actualidad; sin `to`, fecha única. */
export interface Period {
  from: string
  to?: string
}

export interface Project {
  id: ProjectId
  name: string
  description: string
  tech: string[]
  status: 'online' | 'offline' | 'in-development'
  url?: string
  repoUrl?: string
  image?: {
    src: string
    width: number
    height: number
  }
}

/** Sin `name`, el nombre se traduce. */
export type Skill =
  | { id: string, name: string }
  | { id: TranslatedSkillId, name?: undefined }

export interface SkillGroup {
  id: SkillGroupId
  skills: Skill[]
}

export interface WorkExperienceEntry {
  id: JobId
  company: string
  personal?: boolean
  period: Period
  current?: boolean
  featured?: boolean
}

export interface OtherExperienceEntry {
  id: OtherExperienceId
  company?: string
  period: Period
  description: string
}

export interface EducationEntry {
  id: EducationId
  institution: string
  period: Period
  description?: string
}

export interface Profile {
  name: string
  photo: string
  stack: string[]
  journey: JourneyId[]
  tech: string[]
}

export interface ContactLink {
  id: string
  label: string
  value: string
  href: string
}
