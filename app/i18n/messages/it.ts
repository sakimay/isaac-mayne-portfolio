import type { Messages } from '../types'

const it: Messages = {
  seo: {
    title: 'Isaac Mayné, sviluppatore web full-stack',
    description: 'Portfolio di Isaac Mayné, sviluppatore web full-stack specializzato in Nuxt, Vue, TypeScript, Supabase e Cloudflare. Progetti, esperienza e contatti.',
    ogImageAlt: 'Isaac Mayné. Sviluppatore full-stack. Creo piattaforme web dall\'inizio alla fine.',
    jobTitle: 'Sviluppatore web full-stack',
  },
  ui: {
    skipToContent: 'Vai al contenuto',
    newTab: 'si apre in una nuova scheda',
  },
  nav: {
    label: 'Principale',
    languages: 'Lingua',
    projects: 'Progetti',
    profile: 'Profilo',
    experience: 'Esperienza',
    contact: 'Contatti',
  },
  hero: {
    workingAt: companies => `Lavoro presso ${companies}`,
    greeting: 'Ciao, sono ',
    headline: 'Sviluppatore full-stack. Creo piattaforme web dall\'inizio alla fine.',
    photoAlt: name => `Foto di ${name}`,
    idea: 'Hai un\'idea?',
    write: 'Scrivimi',
  },
  projects: {
    title: 'Progetti',
    technologies: 'Tecnologie',
    stackTitle: 'Con cosa lavoro',
    stackAi: 'IA e automazione',
    journeyTitle: 'Percorso',
    journey: {
      music: 'Musica e suono',
      surveying: 'topografia',
      swimming: 'nuoto',
      web: 'sviluppo web',
      product: 'un prodotto mio',
    },
    items: {
      'rock-runners': {
        tagline: 'Community di runner: gare, classifiche e statistiche.',
        role: 'Fondatore. Prodotto, design e sviluppo.',
        imageAlt: 'Home page di Rock Runners: ricerca di gare e accesso al calendario e al campionato.',
      },
      'kugat-studio': {
        tagline: 'Studio digitale: siti su misura, SEO e automazione.',
        role: 'Fondatore. Design e sviluppo.',
        imageAlt: 'Home page di KUGAT Studio: «Ideas hechas realidad digital».',
      },
      'padelnroll': {
        tagline: 'Recensioni e confronti di attrezzatura da padel.',
        role: 'Cofondatore. Prodotto, design e sviluppo.',
        imageAlt: 'Home page di PadelnRoll: ricerca di racchette e recensioni di attrezzatura da padel.',
      },
      'luckyrunners': {
        tagline: 'Il sito di un running club di Sant Cugat.',
        role: 'Design e sviluppo.',
        imageAlt: 'Home page di Lucky Runners: running club a Sant Cugat del Vallès.',
      },
    },
  },
  profile: {
    title: 'Profilo',
    about: 'Chi sono',
    bio: 'Sviluppatore full-stack con un profilo creativo e orientato al prodotto. Porto un\'idea dal design alla pubblicazione, curando l\'esperienza utente, l\'accessibilità, il design responsive, le prestazioni e la SEO. Lavoro in autonomia e in team, e mi affido all\'IA per ottimizzare i tempi di sviluppo.',
    specialtiesTitle: 'Specializzazioni',
    specialties: [
      'Architettura web full-stack',
      'Automazione e IA',
      'Cloudflare & Edge Computing',
      'SEO tecnica e prestazioni web',
    ],
    storyTitle: 'Dalla musica al codice',
    story: 'La mia prima vocazione è stata la musica e mi sono formato come tecnico del suono. Di fronte alla difficoltà di farmi strada nel settore, ho studiato topografia, sfruttando la mia predisposizione per il disegno tecnico. In piena crisi immobiliare del 2008 ho iniziato a lavorare in piscina come bagnino e animatore, e per anni sono stato istruttore di nuoto. In seguito ho puntato su un\'altra delle mie passioni, l\'informatica, e da allora non ho mai smesso di andare avanti. Ogni tappa mi ha dato conoscenze, maturità e senso di responsabilità.',
    highlightTitle: 'Progetto in evidenza',
    highlight: {
      value: '+10.000',
      unit: 'visite al mese',
      text: 'Rock Runners è nato come calcolatore di ritmo ed è diventato una community per runner.',
    },
    offCodeTitle: 'Oltre il codice',
    offCode: 'Correre mi aiuta a liberare la mente e a prendermi cura della salute, e mi diverto anche con il padel. PadelnRoll è nato su proposta del mio migliore amico, che voleva un progetto come Rock Runners per questo sport: io mi occupo dello sviluppo e lui del blog e dei social.',
    languagesTitle: 'Lingue',
    languages: [
      { name: 'Spagnolo e catalano', level: 'Madrelingua' },
      { name: 'Inglese e italiano', level: 'Livello intermedio' },
    ],
  },
  skills: {
    groups: {
      frontend: 'Frontend',
      backend: 'Backend e API',
      database: 'Dati',
      cloud: 'Cloud e distribuzione',
      automation: 'IA e automazione',
    },
    items: {
      llm: 'Integrazione di LLM',
      agents: 'Automazione con IA',
      seo: 'SEO tecnica',
    },
  },
  experience: {
    title: 'Esperienza',
    currentJob: 'Ruolo attuale',
    now: 'Ora',
    personalProject: 'Progetto personale',
    present: 'Presente',
    months: ['Gen.', 'Feb.', 'Mar.', 'Apr.', 'Mag.', 'Giu.', 'Lug.', 'Ago.', 'Set.', 'Ott.', 'Nov.', 'Dic.'],
    jobs: {
      'global-planing-solutions': {
        role: 'Sviluppatore web full-stack',
        location: 'Barcellona',
        highlights: [
          'Sviluppo di applicazioni web con Vue.js e Node.js, garantendo un\'architettura moderna e scalabile.',
          'Sviluppo di applicazioni mobili native in Swift e Java, adattando le soluzioni alle esigenze specifiche di ogni cliente.',
          'Integrazione di Capacitor per creare applicazioni ibride, distribuibili su più piattaforme da un unico codice sorgente.',
        ],
      },
      'rock-runners': {
        role: 'Fondatore',
        location: 'Sant Cugat del Vallès, Catalogna, Spagna · Da remoto',
        highlights: [
          'Fondazione e sviluppo di Rock Runners, una community per runner con calendario gare, classifiche, statistiche e articoli specializzati.',
          'Design e sviluppo full-stack della piattaforma con Next.js, React e Supabase (PostgreSQL).',
          'Gestione completa del progetto in qualità di proprietario: prodotto, tecnologia e crescita della community.',
        ],
      },
      'padelnroll': {
        role: 'Cofondatore',
        location: null,
        highlights: [
          'Portale specializzato nel padel con recensioni di prodotti, confronti e consigli personalizzati.',
          'Design e sviluppo della piattaforma con Nuxt, Vue e Supabase (PostgreSQL).',
          'Responsabile di prodotto e sviluppo; il mio socio gestisce il blog e i social.',
        ],
      },
      'depatro-sl': {
        role: 'Sviluppatore web full-stack',
        location: 'Sant Cugat del Vallès',
        highlights: [
          'Sviluppo e manutenzione di applicazioni web con un framework proprietario basato su PHP.',
          'Progettazione e ottimizzazione di database MySQL per garantire prestazioni efficienti e scalabilità.',
          'Integrazione di servizi AWS, come S3 e CloudFront, per ottimizzare l\'archiviazione e la distribuzione dei contenuti.',
        ],
      },
      'rica-design': {
        role: 'Sviluppatore web full-stack',
        location: 'Barcellona',
        highlights: [
          'Sviluppo di applicazioni web su misura con Laravel nel backend e Vue.js nel frontend, garantendo un\'architettura moderna e scalabile.',
          'Implementazione di pipeline CI/CD per automatizzare il processo di rilascio e garantire consegne continue e di alta qualità.',
          'Esecuzione di test automatizzati con Cypress, migliorando la copertura dei test e l\'affidabilità del software.',
        ],
      },
    },
    educationTitle: 'Formazione e altri mestieri',
    education: {
      'programacion-inteligente': { title: 'Programación Inteligente: domina el desarrollo asistido con IA', detail: null },
      'react-typescript': { title: 'Corso di React e TypeScript', detail: null },
      'vue-fernando-herrera': { title: 'Corso di Vue js - Fernando Herrera', detail: null },
      'grado-superior-dam': { title: 'Formazione professionale superiore (CFGS, Spagna)', detail: 'Sviluppo di applicazioni web' },
      'grado-superior-topografia': { title: 'Formazione professionale superiore (CFGS, Spagna)', detail: 'Sviluppo di progetti urbanistici e operazioni topografiche' },
      'tecnico-sonido': { title: 'Tecnico del suono specializzato', detail: null },
    },
    others: {
      'tecnico-soporte': { role: 'Tecnico di supporto informatico' },
      'profesor-natacion': { role: 'Istruttore di nuoto e animatore per il tempo libero' },
    },
  },
  contact: {
    title: 'Parliamone.',
    emailFallback: 'Scrivimi un\'email',
    copy: 'Copia email',
    copied: 'Email copiata',
    noScript: 'Per vedere l\'indirizzo email è necessario JavaScript.',
  },
  error: {
    notFound: 'Questa pagina non esiste',
    generic: 'Qualcosa è andato storto',
    backHome: 'Torna alla home',
  },
}

export default it
