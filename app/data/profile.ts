import type { Profile } from '~/types'

export const profile: Profile = {
  name: 'Isaac Mayné',
  photo: '/images/isaac-mayne.jpg',
  role: 'Desarrollador web full-stack',
  headline: 'Desarrollador full-stack. Creo plataformas web de principio a fin.',
  stack: ['Nuxt · Vue', 'React · Next', 'TypeScript', 'Supabase', 'PostgreSQL', 'Cloudflare', 'IA y automatización'],
  journey: ['Música y sonido', 'topografía', 'natación', 'desarrollo web', 'producto propio'],
  bio: 'Desarrollador full-stack con perfil creativo y orientado a producto. Llevo una idea desde el diseño hasta su publicación, cuidando la experiencia de usuario, la accesibilidad, el diseño adaptable, el rendimiento y el SEO. Trabajo con autonomía y en equipo, y me apoyo en la IA para optimizar los tiempos de desarrollo.',
  story: 'Mi primera vocación fue la música y me formé como técnico de sonido. Ante la dificultad de abrirme camino en la industria, estudié topografía, aprovechando mi facilidad para el dibujo técnico. En plena crisis inmobiliaria de 2008 empecé a trabajar en la piscina como socorrista y monitor, y fui profesor de natación durante años. Más tarde aposté por otra de mis pasiones, la informática, y desde entonces no he dejado de avanzar. Cada etapa me ha aportado aprendizaje, madurez y responsabilidad.',
  highlight: {
    value: '+10.000',
    unit: 'visitas al mes',
    text: 'Rock Runners nació como una calculadora de ritmos y ha evolucionado hasta convertirse en una comunidad para corredores.',
  },
  offCode: 'Correr me ayuda a despejar la mente y a cuidar la salud, y también disfruto del pádel. PadelnRoll surgió a propuesta de mi mejor amigo, que quería un proyecto como Rock Runners para este deporte: yo me ocupo del desarrollo y él, del blog y las redes sociales.',
  languages: [
    { name: 'Castellano y catalán', level: 'Nativo' },
    { name: 'Inglés e italiano', level: 'Nivel intermedio' },
  ],

  tech: [
    'Nuxt',
    'Vue',
    'TypeScript',
    'Tailwind CSS',
    'Cloudflare',
    'Supabase',
    'PostgreSQL',
    'Node.js'
  ],

  specialties: [
    'Arquitectura web full-stack',
    'Automatización e IA',
    'Cloudflare & Edge Computing',
    'SEO técnico y rendimiento web',
  ],
}