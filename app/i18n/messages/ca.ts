import type { Messages } from '../types'

const ca: Messages = {
  seo: {
    title: 'Isaac Mayné, desenvolupador web full-stack',
    description: 'Portafolis d\'Isaac Mayné, desenvolupador web full-stack especialitzat en Nuxt, Vue, TypeScript, Supabase i Cloudflare. Projectes, experiència i contacte.',
    ogImageAlt: 'Isaac Mayné. Desenvolupador full-stack. Creo plataformes web de principi a fi.',
    jobTitle: 'Desenvolupador web full-stack',
  },
  ui: {
    skipToContent: 'Salta al contingut',
    newTab: 's\'obre en una pestanya nova',
  },
  nav: {
    label: 'Principal',
    languages: 'Idioma',
    projects: 'Projectes',
    profile: 'Perfil',
    experience: 'Experiència',
    contact: 'Contacte',
  },
  hero: {
    workingAt: companies => `Treballant a ${companies}`,
    greeting: 'Hola, soc l\'',
    headline: 'Desenvolupador full-stack. Creo plataformes web de principi a fi.',
    photoAlt: name => `Foto d'${name}`,
    idea: 'Tens una idea?',
    write: 'Escriu-me',
  },
  projects: {
    title: 'Projectes',
    technologies: 'Tecnologies',
    stackTitle: 'Amb què treballo',
    stackAi: 'IA i automatització',
    journeyTitle: 'Recorregut',
    journey: {
      music: 'Música i so',
      surveying: 'topografia',
      swimming: 'natació',
      web: 'desenvolupament web',
      product: 'producte propi',
    },
    items: {
      'rock-runners': {
        tagline: 'Comunitat de corredors: curses, rànquings i estadístiques.',
        role: 'Fundador. Producte, disseny i desenvolupament.',
        imageAlt: 'Portada de Rock Runners: cercador de curses i accessos al calendari i a la lliga.',
      },
      'kugat-studio': {
        tagline: 'Estudi digital: webs a mida, SEO i automatització.',
        role: 'Fundador. Disseny i desenvolupament.',
        imageAlt: 'Portada de KUGAT Studio: «Ideas hechas realidad digital».',
      },
      'padelnroll': {
        tagline: 'Anàlisis i comparatives de material de pàdel.',
        role: 'Cofundador. Producte, disseny i desenvolupament.',
        imageAlt: 'Portada de PadelnRoll: cercador de pales i anàlisis de material de pàdel.',
      },
      'luckyrunners': {
        tagline: 'El web d\'un club de running de Sant Cugat.',
        role: 'Disseny i desenvolupament.',
        imageAlt: 'Portada de Lucky Runners: club de running a Sant Cugat del Vallès.',
      },
    },
  },
  profile: {
    title: 'Perfil',
    about: 'Sobre mi',
    bio: 'Desenvolupador full-stack amb un perfil creatiu i orientat a producte. Porto una idea des del disseny fins a la publicació, cuidant l\'experiència d\'usuari, l\'accessibilitat, el disseny adaptable, el rendiment i el SEO. Treballo amb autonomia i en equip, i em recolzo en la IA per optimitzar els temps de desenvolupament.',
    specialtiesTitle: 'Especialitats',
    specialties: [
      'Arquitectura web full-stack',
      'Automatització i IA',
      'Cloudflare & Edge Computing',
      'SEO tècnic i rendiment web',
    ],
    storyTitle: 'De la música al codi',
    story: 'La meva primera vocació va ser la música i em vaig formar com a tècnic de so. Davant la dificultat d\'obrir-me camí en la indústria, vaig estudiar topografia, aprofitant la meva facilitat per al dibuix tècnic. En plena crisi immobiliària del 2008 vaig començar a treballar a la piscina com a socorrista i monitor, i vaig ser professor de natació durant anys. Més tard vaig apostar per una altra de les meves passions, la informàtica, i des d\'aleshores no he deixat d\'avançar. Cada etapa m\'ha aportat aprenentatge, maduresa i responsabilitat.',
    highlightTitle: 'Projecte destacat',
    highlight: {
      value: '+10.000',
      unit: 'visites al mes',
      text: 'Rock Runners va néixer com una calculadora de ritmes i ha evolucionat fins a convertir-se en una comunitat per a corredors.',
    },
    offCodeTitle: 'Fora del codi',
    offCode: 'Córrer m\'ajuda a aclarir la ment i a cuidar la salut, i també gaudeixo del pàdel. PadelnRoll va sorgir a proposta del meu millor amic, que volia un projecte com Rock Runners per a aquest esport: jo m\'ocupo del desenvolupament i ell, del blog i les xarxes socials.',
    languagesTitle: 'Idiomes',
    languages: [
      { name: 'Castellà i català', level: 'Natiu' },
      { name: 'Anglès i italià', level: 'Nivell intermedi' },
    ],
  },
  skills: {
    groups: {
      frontend: 'Frontend',
      backend: 'Backend i APIs',
      database: 'Dades',
      cloud: 'Cloud i desplegament',
      automation: 'IA i automatització',
    },
    items: {
      llm: 'Integració de LLM',
      agents: 'Automatització amb IA',
      seo: 'SEO tècnic',
    },
  },
  experience: {
    title: 'Experiència',
    currentJob: 'Lloc actual',
    now: 'Ara',
    personalProject: 'Projecte personal',
    present: 'Actualitat',
    months: ['Gen.', 'Febr.', 'Març', 'Abr.', 'Maig', 'Juny', 'Jul.', 'Ag.', 'Set.', 'Oct.', 'Nov.', 'Des.'],
    jobs: {
      'global-planing-solutions': {
        role: 'Desenvolupador web full-stack',
        location: 'Barcelona',
        highlights: [
          'Desenvolupament d\'aplicacions web amb Vue.js i Node.js, assegurant una arquitectura moderna i escalable.',
          'Desenvolupament d\'aplicacions mòbils natives en Swift i Java, adaptant les solucions a les necessitats específiques de cada client.',
          'Integració de Capacitor per crear aplicacions híbrides, cosa que permet desplegar-les en diverses plataformes amb una única base de codi.',
        ],
      },
      'rock-runners': {
        role: 'Fundador',
        location: 'Sant Cugat del Vallès, Catalunya, Espanya · En remot',
        highlights: [
          'Fundació i desenvolupament de Rock Runners, una comunitat per a corredors amb calendari de curses, rànquings, estadístiques i articles especialitzats.',
          'Disseny i desenvolupament full-stack de la plataforma amb Next.js, React i Supabase (PostgreSQL).',
          'Gestió integral del projecte com a propietari: producte, tecnologia i creixement de la comunitat.',
        ],
      },
      'padelnroll': {
        role: 'Cofundador',
        location: null,
        highlights: [
          'Portal especialitzat en pàdel amb anàlisis de productes, comparatives i recomanacions personalitzades.',
          'Disseny i desenvolupament de la plataforma amb Nuxt, Vue i Supabase (PostgreSQL).',
          'Responsable de producte i desenvolupament; el meu soci gestiona el blog i les xarxes socials.',
        ],
      },
      'depatro-sl': {
        role: 'Desenvolupador web full-stack',
        location: 'Sant Cugat del Vallès',
        highlights: [
          'Desenvolupament i manteniment d\'aplicacions web amb un framework propi basat en PHP.',
          'Disseny i optimització de bases de dades MySQL per garantir un rendiment eficient i escalabilitat.',
          'Integració de serveis d\'AWS, com ara S3 i CloudFront, per optimitzar l\'emmagatzematge i la distribució de contingut.',
        ],
      },
      'rica-design': {
        role: 'Desenvolupador web full-stack',
        location: 'Barcelona',
        highlights: [
          'Desenvolupament d\'aplicacions web a mida amb Laravel al backend i Vue.js al frontend, assegurant una arquitectura moderna i escalable.',
          'Implementació de pipelines de CI/CD per automatitzar el procés de desplegament i garantir lliuraments continus i d\'alta qualitat.',
          'Realització de proves automatitzades amb Cypress, millorant la cobertura de les proves i la fiabilitat del programari.',
        ],
      },
    },
    educationTitle: 'Formació i altres oficis',
    education: {
      'programacion-inteligente': { title: 'Programación Inteligente: domina el desarrollo asistido con IA', detail: null },
      'react-typescript': { title: 'Curs de React i TypeScript', detail: null },
      'vue-fernando-herrera': { title: 'Curs de Vue js - Fernando Herrera', detail: null },
      'grado-superior-dam': { title: 'Cicle formatiu de grau superior', detail: 'Desenvolupament d\'aplicacions web' },
      'grado-superior-topografia': { title: 'Cicle formatiu de grau superior', detail: 'Desenvolupament de projectes urbanístics i operacions topogràfiques' },
      'tecnico-sonido': { title: 'Tècnic de so especialitzat', detail: null },
    },
    others: {
      'tecnico-soporte': { role: 'Tècnic de suport informàtic' },
      'profesor-natacion': { role: 'Professor de natació i monitor de lleure' },
    },
  },
  contact: {
    title: 'Parlem.',
    emailFallback: 'Escriu-me un correu',
    copy: 'Copiar l\'email',
    copied: 'Email copiat',
    noScript: 'Per veure l\'adreça de correu cal JavaScript.',
  },
  error: {
    notFound: 'Aquesta pàgina no existeix',
    generic: 'Alguna cosa ha fallat',
    backHome: 'Torna a l\'inici',
  },
}

export default ca
