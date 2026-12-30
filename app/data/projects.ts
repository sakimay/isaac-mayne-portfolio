import type { Project } from '~/types'

export const projects: Project[] = [
  {
    id: 'rock-runners',
    name: 'Rock Runners',
    role: 'Fundador. Producto, diseño y desarrollo.',
    description: 'Comunidad para corredores que combina calendario de carreras, rankings, estadísticas, artículos especializados y herramientas para mejorar el rendimiento deportivo.',
    tech: ['Next', 'React', 'PostgreSQL', 'Supabase'],
    status: 'online',
    url: 'https://www.rockrunners.es',
    image: { src: '/images/projects/rock-runners.png', alt: 'Portada de Rock Runners: buscador de carreras y accesos a calendario y liga.', width: 1440, height: 900 },
  },
  {
    id: 'kugat-studio',
    name: 'KUGAT Studio',
    description: 'Estudio digital independiente de Sant Cugat del Vallès que diseña y desarrolla webs a medida, plataformas y productos digitales, con servicios de SEO y automatización de procesos.',
    tech: ['Nuxt', 'Vue', 'TypeScript'],
    status: 'online',
    url: 'https://kugatstudio.com',
    image: { src: '/images/projects/kugat-studio.png', alt: 'Portada de KUGAT Studio: «Ideas hechas realidad digital».', width: 1440, height: 900 },
  },
  {
    id: 'luckyrunners',
    name: 'Lucky Runners',
    description: 'Web corporativa para un club de running de Sant Cugat. Presenta entrenamientos, coaching y la filosofía del club mediante una experiencia rápida, responsive y optimizada para móviles.',
    tech: ['Astro', 'React'],
    status: 'online',
    url: 'https://luckyrunners.net',
    image: { src: '/images/projects/luckyrunners.png', alt: 'Portada de Lucky Runners: club de running en Sant Cugat del Vallès.', width: 1440, height: 900 },
  },
  {
    id: 'padelnroll',
    name: 'PadelnRoll',
    description: 'Portal especializado en pádel con análisis de productos, comparativas, recomendaciones personalizadas y contenido para ayudar a los jugadores a elegir el mejor equipamiento.',
    tech: ['Nuxt', 'Vue', 'PostgreSQL', 'Supabase'],
    status: 'online',
    url: 'https://padelnroll.es',
    image: { src: '/images/projects/padelnroll.png', alt: 'Portada de PadelnRoll: buscador de palas y análisis de material de pádel.', width: 1440, height: 900 },
  },
]
