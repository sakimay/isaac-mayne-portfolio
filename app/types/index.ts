export type TimelineKind = 'propio' | 'empleo' | 'otros' | 'formacion'

export interface TimelineSpan {
  label: string
  /** 'YYYY-MM' */
  start: string
  /** 'YYYY-MM', inclusivo. Sin `end` = actualidad. */
  end?: string
}

export interface TimelineItem extends TimelineSpan {
  id: string
  kind: TimelineKind
  period: string
  href: string
}

export interface Project {
  id: string
  name: string
  description: string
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
  kind: 'propio' | 'empleo'
  role: string
  company: string
  location?: string
  period: string
  span: TimelineSpan
  highlights: string[]
}

export interface OtherExperienceEntry {
  id: string
  role: string
  period: string
  span: TimelineSpan
  description: string
}

export interface EducationEntry {
  id: string
  title: string
  institution: string
  period: string
  span: TimelineSpan
  description?: string
}

export interface Profile {
  name: string
  role: string
  headline: string
  bio: string
  tech: string[]
  specialties: string[]
}

export interface ContactLink {
  id: string
  label: string
  value: string
  href: string
}
