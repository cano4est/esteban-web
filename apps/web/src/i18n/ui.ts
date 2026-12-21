// Textos del sitio en inglés y español.
// Para cambiar un texto, edítalo aquí: las dos versiones del sitio se generan desde este archivo.

export const languages = { en: 'English', es: 'Español' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export interface Achievement {
  context: string;
  figure: string;
  title: string;
  body: string;
  bullets?: string[];
  tags?: string[];
  featured?: boolean;
}

export interface Step {
  title: string;
  body: string;
}

export interface Row {
  title: string;
  date: string;
  detail: string;
}

export interface Dictionary {
  meta: { title: string; description: string; ogAlt: string };
  nav: { about: string; achievements: string; process: string; experience: string; contact: string };
  skip: string;
  langSwitch: { label: string; other: string };
  hero: { role: string; title: string; intro: string; contact: string; portraitAlt: string };
  about: { title: string; paragraphs: string[] };
  achievements: { title: string; lead: string; items: Achievement[] };
  process: { title: string; lead: string; steps: Step[] };
  experience: { title: string; jobs: Row[]; education: Row[]; languages: Row };
  contact: { title: string; lead: string; phone: string; location: string };
  notFound: { title: string; body: string; back: string };
}

const en: Dictionary = {
  meta: {
    title: 'Esteban Cano · AI Engineer',
    description:
      'AI product builder with strong technical and business skills. I turn client requirements into reliable AI solutions: agents, document intelligence and workflows.',
    ogAlt: 'Esteban Cano, AI Engineer. Building the future with AI.',
  },
  nav: { about: 'About', achievements: 'Achievements', process: 'Process', experience: 'Experience', contact: 'Contact' },
  skip: 'Skip to content',
  langSwitch: { label: 'Language', other: 'Ver en español' },
  hero: {
    role: 'Esteban Cano · AI Engineer',
    title: 'Building the future with AI',
    intro: 'AI product builder with strong technical and business skills. I turn client requirements into reliable AI solutions.',
    contact: 'Contact me',
    portraitAlt: 'Portrait of Esteban Cano',
  },
  about: {
    title: 'About',
    paragraphs: [
      "Hey, I'm Esteban. I'm from Medellín, Colombia, and I build AI workflows that take the slow, manual work off a team's plate, so people can spend their time on the decisions that actually matter.",
      "I didn't start in engineering. I studied innovation and entrepreneurship, and for a while I thought my path was starting companies, not building software. Somewhere along the way I realized I enjoyed building the product more than pitching it, so I went back to school for AI and never really stopped.",
      "Since then I've helped a fingerprint payments startup get to its seed round, and I built a multi-agent system that took a two-day review process down to about 15 minutes. Today I build agent systems and platforms that replace processes that no longer keep up.",
      'That mix still shapes how I work. I like sitting with the people who run a process and understanding where their day goes. Having one foot in business and one in engineering helps me turn that into something people can trust.',
    ],
  },
  achievements: {
    title: 'Achievements',
    lead: "What I've built and what it changed for the teams that use it.",
    items: [
      {
        featured: true,
        context: 'Dr. Mortgage · AI Developer · 2025–2026',
        figure: '2 days → 15 min',
        title: 'Multi-agent case review with document intelligence',
        body: 'A full case review used to take two days of manual work. I designed and built a multi-agent workflow that does it in about 15 minutes.',
        bullets: [
          "A main agent guides the advisor through each case, using RAG and tools over the lenders' guidelines to recommend the right program.",
          'A document agent reads every file, extracts the key data, runs the calculations and returns a complete report.',
        ],
        tags: ['LangGraph', 'RAG', 'OCR', 'FastAPI', 'Azure'],
      },
      {
        context: 'Dr. Mortgage · AI Principal Engineer · 2026',
        figure: 'Teams → Web',
        title: 'From chat app to shared platform',
        body: "Moved the multi-agent system out of Microsoft Teams into a web platform on Azure, as one module of a platform shared by the group's companies.",
      },
      {
        context: 'The Kid Company · AI Engineer · 2026',
        figure: 'Idea → video',
        title: 'End-to-end AI video platform',
        body: 'Turns a one-line idea into a finished video: script, voice, images and edit.',
      },
      {
        context: 'Tugu · Solutions Architect · 2024–2025',
        figure: 'USD 90K',
        title: 'Seed round for a payments startup',
        body: 'Worked with the founding team on a fingerprint-based payments platform, from MVP validation and early customers to a seed round of about USD 90,000.',
      },
      {
        context: 'Accenture · Technology Delivery Associate · 2023–2024',
        figure: '2 h / day',
        title: 'Internal AI tools',
        body: "Tools that saved the product management team up to 2 hours of manual work a day. Also worked as a prompt engineer with human-in-the-loop review for one of the world's largest retailers.",
      },
      {
        context: 'Accenture · Technology Trainee · 2023',
        figure: '5,000+ users',
        title: 'Cloud migration',
        body: "Moved the procurement platform of one of Latin America's largest oil companies to the cloud, critical roles included, keeping it secure so contracts never stopped.",
      },
      {
        context: 'Universidad EIA · 2024–2025',
        figure: '4.6 / 5.0',
        title: 'Graduate specialization in AI',
        body: "Final project: sentiment analysis of statements from Colombia's central bank, using Hugging Face models.",
      },
    ],
  },
  process: {
    title: 'How I work',
    lead: 'What happens after the demo is what matters.',
    steps: [
      { title: 'Understand', body: 'What the business needs, who does what today, with which data and rules.' },
      { title: 'Prototype', body: 'A working version on real cases, so the team can judge it early.' },
      { title: 'Make it reliable', body: "I test it with real cases and keep an eye on it once it's live." },
      { title: 'Keep improving', body: 'I look at how the team uses it day to day and adjust it as their needs change.' },
    ],
  },
  experience: {
    title: 'Experience',
    jobs: [
      { title: 'AI Engineer · The Kid Company', date: 'Oct 2026 – present', detail: 'Contract · AI agents, WhatsApp assistants and AI video' },
      { title: 'AI Principal Engineer · Dr. Mortgage', date: 'Jul – Oct 2026', detail: 'Hybrid · platform migration on Azure' },
      { title: 'AI Developer · Dr. Mortgage', date: 'Jul 2025 – Jun 2026', detail: 'Hybrid · multi-agent workflows and document intelligence' },
      { title: 'Solutions Architect · Tugu', date: 'Oct 2024 – Jun 2025', detail: 'Early-stage fintech · MVP and seed round' },
      { title: 'Technology Delivery Associate · Accenture', date: 'Jul 2023 – Aug 2024', detail: 'AI tools and prompt engineering' },
      { title: 'Technology Trainee · Accenture', date: 'Jan – Jul 2023', detail: 'Cloud migration' },
    ],
    education: [
      { title: 'Specialization in Artificial Intelligence', date: '2024 – 2025', detail: 'Universidad EIA' },
      { title: 'Innovation and Entrepreneurship Management', date: '2019 – 2023', detail: 'Universidad Pontificia Bolivariana' },
    ],
    languages: { title: 'Languages', date: '', detail: 'Spanish (native) · English (B2)' },
  },
  contact: {
    title: "Let's build something reliable",
    lead: 'Open to AI Engineer roles and select projects. Tell me what you need.',
    phone: 'Phone',
    location: 'Location',
  },
  notFound: { title: 'Page not found', body: "This page doesn't exist or was moved.", back: 'Back to home' },
};

const es: Dictionary = {
  meta: {
    title: 'Esteban Cano · AI Engineer',
    description:
      'Construyo productos de IA con una base técnica y de negocio sólida. Convierto lo que el cliente necesita en soluciones de IA confiables: agentes, document intelligence y workflows.',
    ogAlt: 'Esteban Cano, AI Engineer. Construyendo el futuro con IA.',
  },
  nav: { about: 'Sobre mí', achievements: 'Logros', process: 'Proceso', experience: 'Experiencia', contact: 'Contacto' },
  skip: 'Ir al contenido',
  langSwitch: { label: 'Idioma', other: 'View in English' },
  hero: {
    role: 'Esteban Cano · AI Engineer',
    title: 'Construyendo el futuro con IA',
    intro: 'Construyo productos de IA con una base técnica y de negocio sólida. Convierto lo que el cliente necesita en soluciones de IA confiables.',
    contact: 'Contáctame',
    portraitAlt: 'Retrato de Esteban Cano',
  },
  about: {
    title: 'Sobre mí',
    paragraphs: [
      'Hola, soy Esteban. Soy de Medellín, Colombia, y construyo workflows de IA que le quitan a un equipo el trabajo lento y manual, para que la gente dedique su tiempo a las decisiones que de verdad importan.',
      'No empecé en la ingeniería. Estudié emprendimiento e innovación, y por un tiempo pensé que mi camino era crear empresas, no software. En algún momento me di cuenta de que disfrutaba más construir el producto que venderlo, así que volví a estudiar, esta vez IA, y desde entonces no he parado.',
      'Después ayudé a una startup de pagos con huella a llegar a su ronda semilla, y construí un sistema multiagente que llevó un proceso de revisión de dos días a unos 15 minutos. Hoy construyo sistemas de agentes y plataformas que reemplazan procesos que ya no dan abasto.',
      'Esa mezcla todavía define cómo trabajo. Me gusta sentarme con quienes llevan un proceso y entender en qué se les va el día. Tener un pie en el negocio y otro en la ingeniería me ayuda a convertir eso en algo en lo que la gente pueda confiar.',
    ],
  },
  achievements: {
    title: 'Logros',
    lead: 'Lo que he construido y lo que cambió para los equipos que lo usan.',
    items: [
      {
        featured: true,
        context: 'Dr. Mortgage · AI Developer · 2025–2026',
        figure: '2 días → 15 min',
        title: 'Revisión de casos multiagente con document intelligence',
        body: 'Una revisión completa tomaba dos días de trabajo manual. Diseñé y construí un workflow multiagente que la hace en unos 15 minutos.',
        bullets: [
          'Un agente principal guía al asesor en cada caso, con RAG y tools sobre las guías de las entidades, para recomendar el programa correcto.',
          'Un agente de documentos lee cada archivo, extrae los datos clave, hace los cálculos y entrega un informe completo.',
        ],
        tags: ['LangGraph', 'RAG', 'OCR', 'FastAPI', 'Azure'],
      },
      {
        context: 'Dr. Mortgage · AI Principal Engineer · 2026',
        figure: 'Teams → Web',
        title: 'De app de chat a plataforma compartida',
        body: 'Saqué el sistema multiagente de Microsoft Teams y lo llevé a una plataforma web en Azure, como un módulo de la plataforma que comparten las empresas del grupo.',
      },
      {
        context: 'The Kid Company · AI Engineer · 2026',
        figure: 'Idea → video',
        title: 'Plataforma de video con IA de punta a punta',
        body: 'Convierte una idea de una línea en un video terminado: guion, voz, imágenes y edición.',
      },
      {
        context: 'Tugu · Solutions Architect · 2024–2025',
        figure: 'USD 90K',
        title: 'Ronda semilla de una startup de pagos',
        body: 'Trabajé con el equipo fundador en una plataforma de pagos con huella, desde la validación del MVP y los primeros clientes hasta una ronda semilla de unos USD 90.000.',
      },
      {
        context: 'Accenture · Technology Delivery Associate · 2023–2024',
        figure: '2 h / día',
        title: 'Herramientas internas de IA',
        body: 'Herramientas que le ahorraron al equipo de producto hasta 2 horas de trabajo manual al día. También fui prompt engineer con revisión human-in-the-loop para uno de los mayores retailers del mundo.',
      },
      {
        context: 'Accenture · Technology Trainee · 2023',
        figure: '5.000+ usuarios',
        title: 'Migración a la nube',
        body: 'Llevé a la nube la plataforma de abastecimiento de una de las mayores petroleras de Latinoamérica, incluidos roles críticos, manteniéndola segura para que los contratos no se detuvieran.',
      },
      {
        context: 'Universidad EIA · 2024–2025',
        figure: '4.6 / 5.0',
        title: 'Especialización en Inteligencia Artificial',
        body: 'Proyecto final: análisis de sentimiento de los comunicados del Banco de la República, con modelos de Hugging Face.',
      },
    ],
  },
  process: {
    title: 'Cómo trabajo',
    lead: 'Lo que importa es lo que pasa después del demo.',
    steps: [
      { title: 'Entender', body: 'Qué necesita el negocio, quién hace qué hoy, con qué datos y reglas.' },
      { title: 'Prototipar', body: 'Una versión funcional con casos reales, para que el equipo la evalúe pronto.' },
      { title: 'Hacerlo confiable', body: 'Lo pruebo con casos reales y lo acompaño cuando ya está en uso.' },
      { title: 'Seguir mejorando', body: 'Reviso cómo lo usa el equipo en el día a día y lo ajusto a medida que cambian sus necesidades.' },
    ],
  },
  experience: {
    title: 'Experiencia',
    jobs: [
      { title: 'AI Engineer · The Kid Company', date: 'oct 2026 – hoy', detail: 'Contrato · agentes de IA, asistentes de WhatsApp y video con IA' },
      { title: 'AI Principal Engineer · Dr. Mortgage', date: 'jul – oct 2026', detail: 'Híbrido · migración de plataforma en Azure' },
      { title: 'AI Developer · Dr. Mortgage', date: 'jul 2025 – jun 2026', detail: 'Híbrido · workflows multiagente y document intelligence' },
      { title: 'Solutions Architect · Tugu', date: 'oct 2024 – jun 2025', detail: 'Fintech temprana · MVP y ronda semilla' },
      { title: 'Technology Delivery Associate · Accenture', date: 'jul 2023 – ago 2024', detail: 'Herramientas de IA y prompt engineering' },
      { title: 'Technology Trainee · Accenture', date: 'ene – jul 2023', detail: 'Migración a la nube' },
    ],
    education: [
      { title: 'Especialización en Inteligencia Artificial', date: '2024 – 2025', detail: 'Universidad EIA' },
      { title: 'Gestión del Emprendimiento y la Innovación', date: '2019 – 2023', detail: 'Universidad Pontificia Bolivariana' },
    ],
    languages: { title: 'Idiomas', date: '', detail: 'Español (nativo) · Inglés (B2)' },
  },
  contact: {
    title: 'Construyamos algo confiable',
    lead: 'Abierto a roles de AI Engineer y a algunos proyectos. Cuéntame qué necesitas.',
    phone: 'Teléfono',
    location: 'Ubicación',
  },
  notFound: { title: 'Página no encontrada', body: 'Esta página no existe o cambió de lugar.', back: 'Volver al inicio' },
};

export const ui: Record<Lang, Dictionary> = { en, es };

export function useTranslations(lang: Lang): Dictionary {
  return ui[lang];
}

/** Ruta de la página de inicio en cada idioma. */
export function homePath(lang: Lang): string {
  return lang === defaultLang ? '/' : `/${lang}/`;
}
