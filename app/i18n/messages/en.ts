import type { Messages } from '../types'

const en: Messages = {
  seo: {
    title: 'Isaac Mayné, full-stack web developer',
    description: 'Portfolio of Isaac Mayné, a full-stack web developer specialising in Nuxt, Vue, TypeScript, Supabase and Cloudflare. Projects, experience and contact.',
    ogImageAlt: 'Isaac Mayné. Full-stack developer. I build web platforms from start to finish.',
    jobTitle: 'Full-stack web developer',
  },
  ui: {
    skipToContent: 'Skip to content',
    newTab: 'opens in a new tab',
  },
  nav: {
    label: 'Main',
    languages: 'Language',
    projects: 'Projects',
    profile: 'Profile',
    experience: 'Experience',
    contact: 'Contact',
  },
  hero: {
    workingAt: companies => `Working at ${companies}`,
    greeting: 'Hi, I\'m ',
    headline: 'Full-stack developer. I build web platforms from start to finish.',
    photoAlt: name => `Photo of ${name}`,
    idea: 'Got an idea?',
    write: 'Email me',
  },
  projects: {
    title: 'Projects',
    technologies: 'Technologies',
    stackTitle: 'What I work with',
    stackAi: 'AI and automation',
    journeyTitle: 'My path',
    journey: {
      music: 'Music and sound',
      surveying: 'surveying',
      swimming: 'swimming',
      web: 'web development',
      product: 'my own product',
    },
    items: {
      'rock-runners': {
        tagline: 'A running community: races, rankings and statistics.',
        role: 'Founder. Product, design and development.',
        imageAlt: 'Rock Runners home page: race search and links to the calendar and league.',
      },
      'kugat-studio': {
        tagline: 'Digital studio: bespoke websites, SEO and automation.',
        role: 'Founder. Design and development.',
        imageAlt: 'KUGAT Studio home page: ‘Ideas hechas realidad digital’.',
      },
      'padelnroll': {
        tagline: 'Padel gear reviews and comparisons.',
        role: 'Co-founder. Product, design and development.',
        imageAlt: 'PadelnRoll home page: racket finder and padel gear reviews.',
      },
      'luckyrunners': {
        tagline: 'The website of a running club in Sant Cugat.',
        role: 'Design and development.',
        imageAlt: 'Lucky Runners home page: running club in Sant Cugat del Vallès.',
      },
    },
  },
  profile: {
    title: 'Profile',
    about: 'About me',
    bio: 'Full-stack developer with a creative, product-minded profile. I take an idea from design to launch, paying close attention to user experience, accessibility, responsive design, performance and SEO. I work both independently and as part of a team, and I rely on AI to speed up development.',
    specialtiesTitle: 'Specialities',
    specialties: [
      'Full-stack web architecture',
      'Automation and AI',
      'Cloudflare & Edge Computing',
      'Technical SEO and web performance',
    ],
    storyTitle: 'From music to code',
    story: 'My first calling was music, and I trained as a sound technician. As it was hard to break into the industry, I studied surveying, making the most of my flair for technical drawing. At the height of the 2008 property crisis I started working at a swimming pool as a lifeguard and activity leader, and I taught swimming for years. Later I committed to another of my passions, computing, and I have not stopped moving forward since. Every stage has brought me learning, maturity and responsibility.',
    highlightTitle: 'Featured project',
    highlight: {
      value: '10,000+',
      unit: 'visits a month',
      text: 'Rock Runners started out as a pace calculator and has grown into a community for runners.',
    },
    offCodeTitle: 'Away from code',
    offCode: 'Running helps me clear my head and look after my health, and I enjoy padel too. PadelnRoll came about when my best friend suggested building a project like Rock Runners for the sport: I handle development, and he looks after the blog and social media.',
    languagesTitle: 'Languages',
    languages: [
      { name: 'Spanish and Catalan', level: 'Native' },
      { name: 'English and Italian', level: 'Intermediate' },
    ],
  },
  skills: {
    groups: {
      frontend: 'Frontend',
      backend: 'Backend and APIs',
      database: 'Data',
      cloud: 'Cloud and deployment',
      automation: 'AI and automation',
    },
    items: {
      llm: 'LLM integration',
      agents: 'AI automation',
      seo: 'Technical SEO',
    },
  },
  experience: {
    title: 'Experience',
    currentJob: 'Current role',
    now: 'Now',
    personalProject: 'Personal project',
    present: 'Present',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'],
    jobs: {
      'global-planing-solutions': {
        role: 'Full-stack web developer',
        location: 'Barcelona',
        highlights: [
          'Building web applications with Vue.js and Node.js, ensuring a modern, scalable architecture.',
          'Building native mobile apps in Swift and Java, tailoring solutions to each client\'s specific needs.',
          'Integrating Capacitor to create hybrid apps, enabling deployment to multiple platforms from a single codebase.',
        ],
      },
      'rock-runners': {
        role: 'Founder',
        location: 'Sant Cugat del Vallès, Catalonia, Spain · Remote',
        highlights: [
          'Founding and building Rock Runners, a community for runners with a race calendar, rankings, statistics and specialist articles.',
          'Full-stack design and development of the platform with Next.js, React and Supabase (PostgreSQL).',
          'End-to-end management of the project as its owner: product, technology and community growth.',
        ],
      },
      'padelnroll': {
        role: 'Co-founder',
        location: null,
        highlights: [
          'A portal dedicated to padel, with product reviews, comparisons and personalised recommendations.',
          'Designing and building the platform with Nuxt, Vue and Supabase (PostgreSQL).',
          'In charge of product and development; my partner manages the blog and social media.',
        ],
      },
      'depatro-sl': {
        role: 'Full-stack web developer',
        location: 'Sant Cugat del Vallès',
        highlights: [
          'Developing and maintaining web applications using an in-house PHP framework.',
          'Designing and optimising MySQL databases to ensure efficient performance and scalability.',
          'Integrating AWS services such as S3 and CloudFront to optimise content storage and delivery.',
        ],
      },
      'rica-design': {
        role: 'Full-stack web developer',
        location: 'Barcelona',
        highlights: [
          'Building bespoke web applications with Laravel on the back end and Vue.js on the front end, ensuring a modern, scalable architecture.',
          'Implementing CI/CD pipelines to automate deployment and ensure continuous, high-quality delivery.',
          'Writing automated tests with Cypress, improving test coverage and software reliability.',
        ],
      },
    },
    educationTitle: 'Education and other jobs',
    education: {
      'programacion-inteligente': { title: 'Programación Inteligente: domina el desarrollo asistido con IA', detail: null },
      'react-typescript': { title: 'React and TypeScript course', detail: null },
      'vue-fernando-herrera': { title: 'Vue js course - Fernando Herrera', detail: null },
      'grado-superior-dam': { title: 'Higher vocational training (Spanish CFGS)', detail: 'Web application development' },
      'grado-superior-topografia': { title: 'Higher vocational training (Spanish CFGS)', detail: 'Urban development projects and surveying operations' },
      'tecnico-sonido': { title: 'Specialist sound technician', detail: null },
    },
    others: {
      'tecnico-soporte': { role: 'IT support technician' },
      'profesor-natacion': { role: 'Swimming instructor and youth activity leader' },
    },
  },
  contact: {
    title: 'Let\'s talk.',
    emailFallback: 'Email me',
    copy: 'Copy email',
    copied: 'Email copied',
    noScript: 'JavaScript is required to view the email address.',
  },
  error: {
    notFound: 'This page does not exist',
    generic: 'Something went wrong',
    backHome: 'Back to home',
  },
}

export default en
