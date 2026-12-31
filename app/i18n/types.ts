import type {
  EducationId,
  JobId,
  JourneyId,
  OtherExperienceId,
  ProjectId,
  SkillGroupId,
  TranslatedSkillId,
} from '~/types'

/** Todo el texto visible y accesible. Si falta una clave en un idioma, no compila. */
export interface Messages {
  seo: {
    title: string
    description: string
    ogImageAlt: string
    jobTitle: string
  }
  ui: {
    skipToContent: string
    newTab: string
  }
  nav: {
    label: string
    languages: string
    projects: string
    profile: string
    experience: string
    contact: string
  }
  hero: {
    workingAt: (companies: string) => string
    /** Va seguido del nombre: incluye el espacio final si hace falta. */
    greeting: string
    /** Debe contener «full-stack». */
    headline: string
    photoAlt: (name: string) => string
    idea: string
    /** Máximo 9 caracteres: va en una sola línea. */
    write: string
  }
  projects: {
    title: string
    technologies: string
    stackTitle: string
    stackAi: string
    journeyTitle: string
    journey: Record<JourneyId, string>
    items: Record<ProjectId, { tagline: string, role: string, imageAlt: string }>
  }
  profile: {
    title: string
    about: string
    bio: string
    specialtiesTitle: string
    specialties: [string, string, string, string]
    storyTitle: string
    story: string
    highlightTitle: string
    highlight: { value: string, unit: string, text: string }
    offCodeTitle: string
    offCode: string
    languagesTitle: string
    languages: [{ name: string, level: string }, { name: string, level: string }]
  }
  skills: {
    groups: Record<SkillGroupId, string>
    items: Record<TranslatedSkillId, string>
  }
  experience: {
    title: string
    currentJob: string
    now: string
    personalProject: string
    present: string
    months: [string, string, string, string, string, string, string, string, string, string, string, string]
    jobs: Record<JobId, { role: string, location: string | null, highlights: [string, string, string] }>
    educationTitle: string
    education: Record<EducationId, { title: string, detail: string | null }>
    others: Record<OtherExperienceId, { role: string }>
  }
  contact: {
    title: string
    emailFallback: string, copy: string, copied: string
    noScript: string
  }
  error: {
    notFound: string
    generic: string
    backHome: string
  }
}
