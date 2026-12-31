import type { Messages } from '../types'

const es: Messages = {
  seo: {
    title: 'Isaac Mayné, desarrollador web full-stack',
    description: 'Portfolio de Isaac Mayné, desarrollador web full-stack especializado en Nuxt, Vue, TypeScript, Supabase y Cloudflare. Proyectos, experiencia y contacto.',
    ogImageAlt: 'Isaac Mayné. Desarrollador full-stack. Creo plataformas web de principio a fin.',
    jobTitle: 'Desarrollador web full-stack',
  },
  ui: {
    skipToContent: 'Saltar al contenido',
    newTab: 'se abre en una nueva pestaña',
  },
  nav: {
    label: 'Principal',
    languages: 'Idioma',
    projects: 'Proyectos',
    profile: 'Perfil',
    experience: 'Experiencia',
    contact: 'Contacto',
  },
  hero: {
    workingAt: companies => `Trabajando en ${companies}`,
    greeting: 'Hola, soy ',
    headline: 'Desarrollador full-stack. Creo plataformas web de principio a fin.',
    photoAlt: name => `Foto de ${name}`,
    idea: '¿Tienes una idea?',
    write: 'Escríbeme',
  },
  projects: {
    title: 'Proyectos',
    technologies: 'Tecnologías',
    stackTitle: 'Con qué trabajo',
    stackAi: 'IA y automatización',
    journeyTitle: 'Recorrido',
    journey: {
      music: 'Música y sonido',
      surveying: 'topografía',
      swimming: 'natación',
      web: 'desarrollo web',
      product: 'producto propio',
    },
    items: {
      'rock-runners': {
        tagline: 'Comunidad de corredores: carreras, rankings y estadísticas.',
        role: 'Fundador. Producto, diseño y desarrollo.',
        imageAlt: 'Portada de Rock Runners: buscador de carreras y accesos a calendario y liga.',
      },
      'kugat-studio': {
        tagline: 'Estudio digital: webs a medida, SEO y automatización.',
        role: 'Fundador. Diseño y desarrollo.',
        imageAlt: 'Portada de KUGAT Studio: «Ideas hechas realidad digital».',
      },
      'padelnroll': {
        tagline: 'Análisis y comparativas de material de pádel.',
        role: 'Cofundador. Producto, diseño y desarrollo.',
        imageAlt: 'Portada de PadelnRoll: buscador de palas y análisis de material de pádel.',
      },
      'luckyrunners': {
        tagline: 'La web de un club de running de Sant Cugat.',
        role: 'Diseño y desarrollo.',
        imageAlt: 'Portada de Lucky Runners: club de running en Sant Cugat del Vallès.',
      },
    },
  },
  profile: {
    title: 'Perfil',
    about: 'Sobre mí',
    bio: 'Desarrollador full-stack con perfil creativo y orientado a producto. Llevo una idea desde el diseño hasta su publicación, cuidando la experiencia de usuario, la accesibilidad, el diseño adaptable, el rendimiento y el SEO. Trabajo con autonomía y en equipo, y me apoyo en la IA para optimizar los tiempos de desarrollo.',
    specialtiesTitle: 'Especialidades',
    specialties: [
      'Arquitectura web full-stack',
      'Automatización e IA',
      'Cloudflare & Edge Computing',
      'SEO técnico y rendimiento web',
    ],
    storyTitle: 'De la música al código',
    story: 'Mi primera vocación fue la música y me formé como técnico de sonido. Ante la dificultad de abrirme camino en la industria, estudié topografía, aprovechando mi facilidad para el dibujo técnico. En plena crisis inmobiliaria de 2008 empecé a trabajar en la piscina como socorrista y monitor, y fui profesor de natación durante años. Más tarde aposté por otra de mis pasiones, la informática, y desde entonces no he dejado de avanzar. Cada etapa me ha aportado aprendizaje, madurez y responsabilidad.',
    highlightTitle: 'Proyecto destacado',
    highlight: {
      value: '+10.000',
      unit: 'visitas al mes',
      text: 'Rock Runners nació como una calculadora de ritmos y ha evolucionado hasta convertirse en una comunidad para corredores.',
    },
    offCodeTitle: 'Fuera del código',
    offCode: 'Correr me ayuda a despejar la mente y a cuidar la salud, y también disfruto del pádel. PadelnRoll surgió a propuesta de mi mejor amigo, que quería un proyecto como Rock Runners para este deporte: yo me ocupo del desarrollo y él, del blog y las redes sociales.',
    languagesTitle: 'Idiomas',
    languages: [
      { name: 'Castellano y catalán', level: 'Nativo' },
      { name: 'Inglés e italiano', level: 'Nivel intermedio' },
    ],
  },
  skills: {
    groups: {
      frontend: 'Frontend',
      backend: 'Backend y APIs',
      database: 'Datos',
      cloud: 'Cloud y despliegue',
      automation: 'IA y automatización',
    },
    items: {
      llm: 'Integración de LLM',
      agents: 'Automatización con IA',
      seo: 'SEO técnico',
    },
  },
  experience: {
    title: 'Experiencia',
    currentJob: 'Puesto actual',
    now: 'Ahora',
    personalProject: 'Proyecto personal',
    present: 'Actualidad',
    months: ['Ene.', 'Feb.', 'Mar.', 'Abr.', 'May.', 'Jun.', 'Jul.', 'Ago.', 'Sept.', 'Oct.', 'Nov.', 'Dic.'],
    jobs: {
      'global-planing-solutions': {
        role: 'Desarrollador web Fullstack',
        location: 'Barcelona',
        highlights: [
          'Desarrollo de aplicaciones web utilizando Vue.js y Node.js, asegurando una arquitectura moderna y escalable.',
          'Desarrollo de aplicaciones móviles nativas en Swift y Java, adaptando soluciones a las necesidades específicas de cada cliente.',
          'Integración de Capacitor para crear aplicaciones híbridas, permitiendo el despliegue en múltiples plataformas con un único código base.',
        ],
      },
      'rock-runners': {
        role: 'Fundador',
        location: 'Sant Cugat del Vallès, Cataluña, España · En remoto',
        highlights: [
          'Fundación y desarrollo de Rock Runners, una comunidad para corredores con calendario de carreras, rankings, estadísticas y artículos especializados.',
          'Diseño y desarrollo full-stack de la plataforma con Next.js, React y Supabase (PostgreSQL).',
          'Gestión integral del proyecto como propietario: producto, tecnología y crecimiento de la comunidad.',
        ],
      },
      'padelnroll': {
        role: 'Cofundador',
        location: null,
        highlights: [
          'Portal especializado en pádel con análisis de productos, comparativas y recomendaciones personalizadas.',
          'Diseño y desarrollo de la plataforma con Nuxt, Vue y Supabase (PostgreSQL).',
          'Responsable de producto y desarrollo; mi socio gestiona el blog y las redes sociales.',
        ],
      },
      'depatro-sl': {
        role: 'Desarrollador web Fullstack',
        location: 'Sant Cugat del Vallés',
        highlights: [
          'Desarrollo y mantenimiento de aplicaciones web utilizando un framework propio basado en PHP.',
          'Diseño y optimización de bases de datos MySQL para garantizar un rendimiento eficiente y escalabilidad.',
          'Integración de servicios de AWS, como S3 y CloudFront, para optimizar el almacenamiento y la distribución de contenido.',
        ],
      },
      'rica-design': {
        role: 'Desarrollador web Fullstack',
        location: 'Barcelona',
        highlights: [
          'Desarrollo de aplicaciones web a medida con Laravel en el backend y Vue.js en el front, asegurando una arquitectura moderna y escalable.',
          'Implementación de pipelines de CI/CD para automatizar el proceso de despliegue y garantizar entregas continuas y de alta calidad.',
          'Realización de pruebas automatizadas con Cypress, mejorando la cobertura de pruebas y la fiabilidad del software.',
        ],
      },
    },
    educationTitle: 'Formación y otros oficios',
    education: {
      'programacion-inteligente': { title: 'Programación Inteligente: domina el desarrollo asistido con IA', detail: null },
      'react-typescript': { title: 'Curso de React y TypeScript', detail: null },
      'vue-fernando-herrera': { title: 'Curso de Vue js - Fernando Herrera', detail: null },
      'grado-superior-dam': { title: 'Ciclo formativo de grado Superior', detail: 'Desarrollo de aplicaciones web' },
      'grado-superior-topografia': { title: 'Ciclo formativo de grado Superior', detail: 'Desarrollo de proyectos urbanísticos y operaciones topográficas' },
      'tecnico-sonido': { title: 'Técnico de sonido especializado', detail: null },
    },
    others: {
      'tecnico-soporte': { role: 'Técnico de soporte informático' },
      'profesor-natacion': { role: 'Profesor de natación y monitor de tiempo libre' },
    },
  },
  contact: {
    title: 'Hablemos.',
    emailFallback: 'Escríbeme por email',
    copy: 'Copiar email',
    copied: 'Email copiado',
    noScript: 'Para ver la dirección de email hace falta JavaScript.',
  },
  error: {
    notFound: 'Esta página no existe',
    generic: 'Algo ha fallado',
    backHome: 'Volver al inicio',
  },
}

export default es
