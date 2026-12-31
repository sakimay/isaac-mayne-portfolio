export interface Project {
  id: string
  name: string
  description: string
  /** Una línea, visible en la tarjeta. */
  tagline: string
  tech: string[]
  status: 'online' | 'offline' | 'in-development'
  url?: string
  repoUrl?: string
  role?: string
  image?: {
    src: string
    alt: string
    width: number
    height: number
  }
}

export interface Skill {
  id: string
  name: string
}

export interface SkillGroup {
  id: string
  label: string
  skills: Skill[]
}

export interface WorkExperienceEntry {
  id: string
  role: string
  company: string
  location?: string
  period: string
  current?: boolean
  featured?: boolean
  highlights: string[]
}

export interface OtherExperienceEntry {
  id: string
  role: string
  company?: string
  period: string
  description: string
}

export interface EducationEntry {
  id: string
  title: string
  institution: string
  period: string
  description?: string
}

export interface Profile {
  name: string
  photo: string
  role: string
  headline: string
  stack: string[]
  journey: string[]
  bio: string
  story: string
  highlight: { value: string, unit: string, text: string }
  offCode: string
  languages: { name: string, level: string }[]
  tech: string[]
  specialties: string[]
}

export interface ContactLink {
  id: string
  label: string
  value: string
  href: string
}
