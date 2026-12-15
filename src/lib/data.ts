export type Lang = 'es' | 'en'

export const PERFIL = {
  nombre: 'Thiago Vazquez',
  marca: 'TM Soluciones Digitales',
  ciudad: 'Salta, Argentina',
}

export const CV_URL = '/CV_ThiagoVazquez.pdf'

export const CONTACTO = {
  email: 'mailto:thiagovazquezalm@gmail.com',
  instagram: 'https://instagram.com/tmsolucionesdigitales',
  linkedin: 'https://www.linkedin.com/in/thiago-vazquez-09a749351',
}

export const whatsapp = (msg: string) => `https://wa.me/5493875875001?text=${encodeURIComponent(msg)}`

const es = {
  nav: {
    secciones: 'Secciones',
    proyectos: 'Proyectos',
    sobre: 'Sobre mí',
    servicios: 'Servicios',
    contacto: 'Contacto',
    cv: 'Descargar CV',
    hablemos: 'Hablemos',
    otro: { texto: 'EN', href: '/en', lang: 'en', label: 'Read in English' },
  },
  hero: {
    titulo: ['Sitios web que', 'trabajan por vos.'],
    sub: 'Soy Thiago Vazquez, desarrollador web full stack en Salta. Diseño y desarrollo sitios y sistemas que reservan, cobran y se administran solos.',
    verProyectos: 'Ver proyectos',
    tocar: 'Tocá la forma',
  },
  // las palabras entre *asteriscos* se iluminan con el acento
  manifiesto:
    'No hago sitios que solo se vean bien. Los hago para que *reserven turnos,* *cobren señas* y le ahorren horas de trabajo a quien los usa.',
  proyectos: {
    titulo: 'Proyectos en producción',
    deslizar: 'Seguí bajando',
    verSitio: 'Ver sitio en vivo',
    privado: 'Proyecto privado',
    captura: 'Captura de',
    tecnologias: 'Tecnologías',
  },
  sobre: {
    titulo: 'Hola, soy Thiago',
    parrafos: [
      'Soy de Salta, Argentina y armo sitios y sistemas para negocios reales: desde la landing de un estudio jurídico hasta el turnero de una barbería que cobra la seña solo.',
      'Pasé por Campy, haciendo software para sitios remotos, y hoy trabajo por mi cuenta con TM Soluciones Digitales. Me gusta hablar directo con quien tiene el negocio, entender cómo trabaja y entregar algo que pueda usar desde el primer día.',
    ],
    datos: ['proyectos en producción', 'tecnologías en mi stack', 'servicios de punta a punta'],
  },
  servicios: {
    titulo: 'Servicios',
    sub: 'De la idea al deploy, con Next.js, React y Supabase.',
    lista: [
      { t: 'Sitios institucionales', d: 'Landing rápidas, responsive y pensadas para posicionar en Google y convertir consultas.' },
      { t: 'Reservas y pagos', d: 'Turneros y tiendas con Mercado Pago, webhooks y confirmación automática.' },
      { t: 'Paneles de administración', d: 'Backoffice con login para que el cliente cargue y gestione su contenido sin depender de nadie.' },
      { t: 'Sistemas a medida', d: 'APIs, bases de datos y automatizaciones para ordenar procesos que hoy se hacen a mano.' },
    ],
  },
  contacto: {
    titulo: '¿Tenés un proyecto en mente?',
    sub: 'Contame qué necesitás y te respondo con una propuesta. Trabajo con clientes de Salta, Argentina y de todo el país.',
    whatsapp: 'Escribime por WhatsApp',
    mensaje: 'Hola Thiago, vi tu portafolio y quiero consultarte por un proyecto.',
  },
}

const en: typeof es = {
  nav: {
    secciones: 'Sections',
    proyectos: 'Projects',
    sobre: 'About',
    servicios: 'Services',
    contacto: 'Contact',
    cv: 'Download CV',
    hablemos: "Let's talk",
    otro: { texto: 'ES', href: '/', lang: 'es', label: 'Ver en español' },
  },
  hero: {
    titulo: ['Websites that', 'work for you.'],
    sub: "I'm Thiago Vazquez, a full stack web developer in Salta, Argentina. I design and build sites and systems that take bookings, collect payments and run themselves.",
    verProyectos: 'View projects',
    tocar: 'Tap the shape',
  },
  manifiesto:
    "I don't build sites that just look good. I build them to *take bookings,* *collect deposits* and save hours of work for the people who use them.",
  proyectos: {
    titulo: 'Projects in production',
    deslizar: 'Keep scrolling',
    verSitio: 'View live site',
    privado: 'Private project',
    captura: 'Screenshot of',
    tecnologias: 'Technologies',
  },
  sobre: {
    titulo: "Hi, I'm Thiago",
    parrafos: [
      "I'm from Salta, Argentina, and I build sites and systems for real businesses: from a law firm's landing page to a barbershop booking system that collects the deposit on its own.",
      'I worked at Campy, building software for remote sites, and today I work independently as TM Soluciones Digitales. I like talking directly with the business owner, understanding how they work and delivering something they can use from day one.',
    ],
    datos: ['projects in production', 'technologies in my stack', 'end-to-end services'],
  },
  servicios: {
    titulo: 'Services',
    sub: 'From idea to deploy, with Next.js, React and Supabase.',
    lista: [
      { t: 'Business websites', d: 'Fast, responsive landing pages built to rank on Google and turn visits into inquiries.' },
      { t: 'Bookings and payments', d: 'Booking systems and online stores with Mercado Pago, webhooks and automatic confirmation.' },
      { t: 'Admin dashboards', d: 'Back offices with login so clients can manage their own content without depending on anyone.' },
      { t: 'Custom systems', d: 'APIs, databases and automations for processes that are still done by hand.' },
    ],
  },
  contacto: {
    titulo: 'Got a project in mind?',
    sub: "Tell me what you need and I'll get back to you with a proposal. I work with clients in Salta and across Argentina.",
    whatsapp: 'Message me on WhatsApp',
    mensaje: "Hi Thiago, I saw your portfolio and I'd like to ask about a project.",
  },
}

export const TEXTOS = { es, en }

type TextoProyecto = { tipo: string; resumen: string; puntos: string[] }

export type Proyecto = {
  id: string
  nombre: string
  anio: string
  stack: string[]
  captura: string | null
  logo: string
  url: string | null
} & Record<Lang, TextoProyecto>

export const PROYECTOS: Proyecto[] = [
  {
    id: 'estudio-penal',
    nombre: 'Vazquez Estudio Penal',
    anio: '2026',
    stack: ['Next.js 16', 'React 19', 'Tailwind 4', 'Supabase', 'Nodemailer', 'Vercel'],
    captura: '/proyectos/estudio.png',
    logo: '/proyectos/estudio-logo.webp',
    url: 'https://vazquezestudiopenal.com.ar',
    es: {
      tipo: 'Sitio institucional + backoffice',
      resumen:
        'Presencia web para un estudio jurídico penal de Salta: landing con SEO local, formulario de consultas y un panel para publicar novedades.',
      puntos: [
        'Formulario de consultas: se guarda en la base y avisa por mail al instante.',
        'Backoffice protegido: ABM de novedades con imágenes y bandeja de consultas.',
        'SEO técnico con datos estructurados (schema.org LegalService).',
      ],
    },
    en: {
      tipo: 'Business website + back office',
      resumen:
        'Web presence for a criminal law firm in Salta: a landing page with local SEO, an inquiry form and a panel to publish news.',
      puntos: [
        'Inquiry form: saved to the database with an instant email notification.',
        'Protected back office: news management with images and an inquiry inbox.',
        'Technical SEO with structured data (schema.org LegalService).',
      ],
    },
  },
  {
    id: 'don-valdez',
    nombre: 'Don Valdez Barber Studio',
    anio: '2026',
    stack: ['Next.js 16', 'React 19', 'Supabase', 'Mercado Pago', 'Tailwind 4', 'zod'],
    captura: '/proyectos/donvaldez.png',
    logo: '/proyectos/donvaldez-logo.png',
    url: 'https://don-valdez.vercel.app',
    es: {
      tipo: 'Turnero online + pagos',
      resumen:
        'Sistema de reservas para una barbería: el cliente elige servicio y horario, paga la seña online y el turno queda confirmado solo.',
      puntos: [
        'Turnero con disponibilidad por horario y servicio.',
        'Seña con Mercado Pago Checkout Pro y confirmación por webhook.',
        'Comentarios de clientes y panel de administración para el dueño.',
      ],
    },
    en: {
      tipo: 'Online booking + payments',
      resumen:
        'Booking system for a barbershop: clients pick a service and a time slot, pay the deposit online and the booking confirms itself.',
      puntos: [
        'Booking calendar with availability by time slot and service.',
        'Deposit through Mercado Pago Checkout Pro, confirmed by webhook.',
        'Customer reviews and an admin panel for the owner.',
      ],
    },
  },
  {
    id: 'punto-norte',
    nombre: 'Punto Norte',
    anio: '2026',
    stack: ['Next.js', 'React', 'Fastify', 'Prisma', 'Supabase', 'Mercado Pago', 'Vite'],
    captura: '/proyectos/puntonorte.png',
    logo: '/proyectos/puntonorte-logo.png',
    url: 'https://punto-norte-frontend.vercel.app',
    es: {
      tipo: 'Plataforma para colectivo musical',
      resumen:
        'Plataforma para un colectivo de productores y artistas de la escena urbana: producción, beats, mezcla y mastering, con backend propio.',
      puntos: [
        'Frontend en Next.js con componentes shadcn/ui.',
        'API propia en Fastify + Prisma con integración de Mercado Pago y Spotify.',
        'Backoffice separado en React + Vite para la gestión interna.',
      ],
    },
    en: {
      tipo: 'Platform for a music collective',
      resumen:
        'Platform for a collective of producers and artists from the urban music scene: production, beats, mixing and mastering, with its own backend.',
      puntos: [
        'Next.js frontend with shadcn/ui components.',
        'Custom Fastify + Prisma API with Mercado Pago and Spotify integrations.',
        'Separate React + Vite back office for internal management.',
      ],
    },
  },
]

export const STACK = [
  'Next.js', 'React', 'TypeScript', 'Node.js', 'Supabase', 'PostgreSQL', 'Mercado Pago',
  'Tailwind', 'Three.js', 'Prisma', 'Fastify', 'Vercel',
]
