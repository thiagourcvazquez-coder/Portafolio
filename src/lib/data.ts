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

/*
 * Voz: rioplatense, primera persona, frases cortas. Se habla de lo que hace cada sitio,
 * no de adjetivos. Todo dato sale de los proyectos reales o del CV: nada de cifras ni clientes inventados.
 */
const es = {
  nav: {
    secciones: 'Secciones',
    trabajos: 'Trabajos',
    sobre: 'Quién soy',
    servicios: 'Qué armo',
    cv: 'Bajar el CV',
    hablemos: 'Escribime',
    idioma: 'Idioma',
  },
  hero: {
    hola: 'Hola, soy Thiago.',
    titulo: 'Hago sitios que toman turnos, cobran y avisan solos.',
    intro:
      'Programo desde Salta, por mi cuenta, con TM Soluciones Digitales. Vos atendés tu negocio; el sitio reserva, cobra la seña y te manda el mail. Yo me ocupo de que no se rompa.',
    verTrabajos: 'Ver los trabajos',
    foto: 'Thiago Vazquez',
    base: 'Desde',
    hora: 'Acá son las',
    estudio: 'Laburo como',
    redes: 'Me encontrás en',
    escena: 'Una compu y un celular en 3D mostrando mis sitios. Tocá la pantalla para pasar al siguiente.',
  },
  trabajos: {
    label: 'Trabajos',
    titulo: 'Sitios que ya están en la calle.',
    sub: 'Clientes reales, con el sitio andando hoy. Arrastralos o usá las flechas: el del centro te cuenta qué resolví.',
    resolvi: 'Qué resolví',
    anterior: 'Sitio anterior',
    siguiente: 'Sitio siguiente',
    arrastrar: 'Arrastrá',
    carrusel: 'Carrusel de trabajos',
    de: 'de',
    hizo: 'Lo que hace',
    con: 'Hecho con',
    verSitio: 'Abrir el sitio',
    abrir: 'Ver el caso',
  },
  sobre: {
    label: 'Quién soy',
    titulo: 'Salteño, programador y bastante obsesivo con los detalles.',
    parrafos: [
      'Tengo título universitario en Programación y trabajo por mi cuenta con TM Soluciones Digitales. Antes pasé por Campy, una plataforma con IA para operar sitios remotos.',
      'Hablo directo con quien tiene el negocio. Entiendo cómo trabaja, armo algo que pueda usar desde el primer día y después lo ajustamos juntos. Sin intermediarios y sin presentaciones eternas.',
    ],
    recorrido: 'Dónde estuve',
    etapas: [
      { cuando: 'Antes', donde: 'Campy', que: 'Software para una plataforma con IA que opera sitios remotos.' },
      { cuando: 'Hoy', donde: 'TM Soluciones Digitales', que: 'Lo mío: sitios y sistemas para negocios de Salta y del resto del país.' },
    ],
    stack: 'Con qué laburo',
    grupos: ['Lo que ves', 'Lo que no ves', 'Cobros y deploy'],
  },
  servicios: {
    label: 'Qué armo',
    titulo: 'Lo que te puedo armar.',
    lista: [
      { t: 'Tu sitio, bien hecho', d: 'Rápido, prolijo en el celular y armado para que te encuentren en Google. Nada de plantillas pesadas.' },
      { t: 'Turnos y cobros', d: 'Reservas con seña por Mercado Pago que se confirman solas. Te enterás cuando ya está pago.' },
      { t: 'Tu propio panel', d: 'Entrás con tu usuario y cargás novedades, fotos o consultas sin depender de mí. Prefiero que no me necesites para eso.' },
      { t: 'Sistemas a medida', d: 'APIs, bases de datos y automatizaciones para eso que hoy hacés a mano en una planilla.' },
    ],
  },
  contacto: {
    label: 'Contacto',
    titulo: '¿Tu negocio todavía anota los turnos en un cuaderno?',
    sub: 'Contame qué hacés y qué te está comiendo tiempo. Te respondo con una propuesta concreta, sin vueltas. Trabajo con gente de Salta y de todo el país.',
    whatsapp: 'Escribime por WhatsApp',
    mail: 'O por mail',
    mensaje: 'Hola Thiago, vi tu portafolio y quiero consultarte por un proyecto.',
    hecho: 'Hecho a mano en Salta.',
    arriba: 'Volver arriba',
  },
}

const en: typeof es = {
  nav: {
    secciones: 'Sections',
    trabajos: 'Work',
    sobre: 'About',
    servicios: 'What I build',
    cv: 'Get my CV',
    hablemos: 'Message me',
    idioma: 'Language',
  },
  hero: {
    hola: "Hi, I'm Thiago.",
    titulo: 'I build sites that book, charge and follow up on their own.',
    intro:
      "I'm a developer in Salta, Argentina, working on my own as TM Soluciones Digitales. You run your business; the site books the slot, collects the deposit and emails you. My job is making sure it doesn't break.",
    verTrabajos: 'See the work',
    foto: 'Thiago Vazquez',
    base: 'Based in',
    hora: 'Time here',
    estudio: 'Working as',
    redes: 'Find me on',
    escena: 'A 3D laptop and phone showing my sites. Tap the screen to see the next one.',
  },
  trabajos: {
    label: 'Work',
    titulo: 'Sites already out in the wild.',
    sub: 'Real clients, sites running today. Drag them or use the arrows: the one in the middle tells you what I solved.',
    resolvi: 'What I solved',
    anterior: 'Previous site',
    siguiente: 'Next site',
    arrastrar: 'Drag',
    carrusel: 'Work carousel',
    de: 'of',
    hizo: 'What it does',
    con: 'Built with',
    verSitio: 'Open the site',
    abrir: 'See the case',
  },
  sobre: {
    label: 'About',
    titulo: 'From Salta, a developer, and a bit obsessive about the details.',
    parrafos: [
      'I have a university degree in Programming and work on my own as TM Soluciones Digitales. Before that I built software at Campy, an AI platform for running remote sites.',
      'I talk directly to whoever owns the business. I learn how they work, build something they can use from day one, then we fine-tune it together. No middlemen, no endless slide decks.',
    ],
    recorrido: 'Where I have been',
    etapas: [
      { cuando: 'Before', donde: 'Campy', que: 'Software for an AI platform that runs remote sites.' },
      { cuando: 'Now', donde: 'TM Soluciones Digitales', que: 'My own thing: sites and systems for businesses in Salta and across Argentina.' },
    ],
    stack: 'What I work with',
    grupos: ['What you see', "What you don't", 'Payments and deploy'],
  },
  servicios: {
    label: 'What I build',
    titulo: 'What I can build for you.',
    lista: [
      { t: 'Your website, done right', d: 'Fast, tidy on a phone and set up so people find you on Google. No bloated templates.' },
      { t: 'Bookings and payments', d: 'Bookings with a Mercado Pago deposit that confirm themselves. You hear about it once it is paid.' },
      { t: 'Your own panel', d: "Log in and update news, photos or inquiries without waiting on me. Truth is, I'd rather you didn't need me for that." },
      { t: 'Custom systems', d: 'APIs, databases and automations for the stuff you still do by hand in a spreadsheet.' },
    ],
  },
  contacto: {
    label: 'Contact',
    titulo: 'Does your business still write bookings down in a notebook?',
    sub: "Tell me what you do and what's eating your time. I'll reply with a concrete proposal, no runaround. I work with people in Salta and all over Argentina.",
    whatsapp: 'Message me on WhatsApp',
    mail: 'Or by email',
    mensaje: "Hi Thiago, I saw your portfolio and I'd like to ask about a project.",
    hecho: 'Handmade in Salta.',
    arriba: 'Back to top',
  },
}

export const TEXTOS = { es, en }

type TextoProyecto = {
  /** qué es, en pocas palabras */
  tipo: string
  /** qué resolvió, en voz propia */
  resumen: string
  puntos: string[]
}

export type Proyecto = {
  id: string
  nombre: string
  anio: string
  stack: string[]
  captura: string
  /** la misma home a ancho de celular (390x844): va en la pantalla del celular 3D */
  capturaMobile: string
  /** logo del cliente, si lo hay (hoy no se muestra) */
  logo?: string
  url: string
} & Record<Lang, TextoProyecto>

/** sitio oficial del club: cambiar acá si se muda de dominio */
export const URL_JUVENTUD = 'https://juventudantoniana.com.ar'

export const PROYECTOS: Proyecto[] = [
  {
    id: 'juventud-antoniana',
    nombre: 'Centro Juventud Antoniana',
    anio: '2026',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Supabase', 'zod', 'Resend', 'Vercel'],
    captura: '/proyectos/juventud.webp',
    capturaMobile: '/proyectos/juventud-mobile.webp',
    logo: '/proyectos/juventud-logo.png',
    url: URL_JUVENTUD,
    es: {
      tipo: 'Club de fútbol · sitio oficial y panel',
      resumen:
        'El sitio oficial del club. Fixture, tabla y resultados del Federal A se cargan solos; la prensa del club sube noticias y fotos sin pedirme nada.',
      puntos: [
        'Una Edge Function de Supabase trae partidos y posiciones desde Promiedos.',
        'Panel con roles: admin y prensa, cada uno ve lo suyo.',
        'Formulario propio con antispam: guarda la consulta y avisa por mail.',
      ],
    },
    en: {
      tipo: 'Football club · official site and panel',
      resumen:
        "The club's official site. Federal A fixtures, standings and results load on their own; the club's press team posts news and photos without asking me.",
      puntos: [
        'A Supabase Edge Function pulls matches and standings from Promiedos.',
        'Role-based panel: admin and press, each sees what they need.',
        'Custom form with anti-spam: stores the inquiry and sends an email.',
      ],
    },
  },
  {
    id: 'norte-aventura',
    nombre: 'Norte Aventura',
    anio: '2026',
    stack: ['React 19', 'Vite', 'TypeScript', 'Tailwind 4', 'Express', 'Supabase', 'Mercado Pago'],
    captura: '/proyectos/norteaventura.webp',
    capturaMobile: '/proyectos/norteaventura-mobile.webp',
    url: 'https://www.norteaventura.com.ar',
    es: {
      tipo: 'Agencia de turismo · reservas y panel',
      resumen:
        'Excursiones por Salta y Jujuy que se reservan desde el sitio: el cliente elige excursión y fecha, paga con Mercado Pago o sigue por WhatsApp. La agencia maneja cupos, precios y reservas desde su panel.',
      puntos: [
        'Reservas guardadas en Supabase, con pago por Mercado Pago o aviso por WhatsApp.',
        'Panel con calendario de fechas sin cupo, aumentos de precio y estadísticas en Excel y PDF.',
        'Migración desde WordPress: redirecciones de las URLs viejas y SEO por página.',
      ],
    },
    en: {
      tipo: 'Travel agency · bookings and panel',
      resumen:
        'Tours across Salta and Jujuy booked straight from the site: the client picks a tour and a date, then pays with Mercado Pago or carries on over WhatsApp. The agency handles availability, prices and bookings from its panel.',
      puntos: [
        'Bookings stored in Supabase, paid through Mercado Pago or sent over WhatsApp.',
        'Panel with a calendar for sold-out dates, price increases and stats exported to Excel and PDF.',
        'Migrated from WordPress: redirects for the old URLs and per-page SEO.',
      ],
    },
  },
  {
    id: 'estudio-penal',
    nombre: 'Vazquez Estudio Penal',
    anio: '2026',
    stack: ['Next.js 16', 'React 19', 'Tailwind 4', 'Supabase', 'Nodemailer', 'Vercel'],
    captura: '/proyectos/estudio.webp',
    capturaMobile: '/proyectos/estudio-mobile.webp',
    logo: '/proyectos/estudio-logo.webp',
    url: 'https://vazquezestudiopenal.com.ar',
    es: {
      tipo: 'Estudio jurídico · sitio y backoffice',
      resumen:
        'Un estudio penal de Salta que aparece cuando lo buscan en Google y se entera en el momento cuando le escriben. Las novedades las publica el estudio desde su panel.',
      puntos: [
        'Cada consulta queda guardada en la base y llega por mail al instante.',
        'Backoffice con login: novedades con imágenes y bandeja de consultas.',
        'SEO técnico con datos estructurados schema.org LegalService.',
      ],
    },
    en: {
      tipo: 'Law firm · website and back office',
      resumen:
        'A criminal law firm in Salta that shows up when people search for it and hears about every inquiry the moment it arrives. The firm posts its own news from its panel.',
      puntos: [
        'Every inquiry is stored in the database and emailed right away.',
        'Back office with login: news with images and an inquiry inbox.',
        'Technical SEO with schema.org LegalService structured data.',
      ],
    },
  },
  {
    id: 'don-valdez',
    nombre: 'Don Valdez Barber Studio',
    anio: '2026',
    stack: ['Next.js 16', 'React 19', 'Supabase', 'Mercado Pago', 'Tailwind 4', 'zod'],
    captura: '/proyectos/donvaldez.webp',
    capturaMobile: '/proyectos/donvaldez-mobile.webp',
    logo: '/proyectos/donvaldez-logo.png',
    url: 'https://don-valdez.vercel.app',
    es: {
      tipo: 'Barbería · turnero con seña',
      resumen:
        'El turno se saca solo: el cliente elige servicio y horario, paga la seña con Mercado Pago y queda confirmado. Menos mensajes de "¿tenés lugar mañana?".',
      puntos: [
        'Disponibilidad por horario y por servicio.',
        'Seña con Mercado Pago Checkout Pro, confirmada por webhook.',
        'Reseñas de clientes y un panel para el dueño.',
      ],
    },
    en: {
      tipo: 'Barbershop · bookings with a deposit',
      resumen:
        'Bookings run themselves: the client picks a service and a time, pays the deposit with Mercado Pago and the slot is confirmed. Fewer "got anything tomorrow?" messages.',
      puntos: [
        'Availability by time slot and by service.',
        'Deposit through Mercado Pago Checkout Pro, confirmed by webhook.',
        'Customer reviews and a panel for the owner.',
      ],
    },
  },
  {
    id: 'punto-norte',
    nombre: 'Punto Norte',
    anio: '2026',
    stack: ['Next.js', 'React', 'Fastify', 'Prisma', 'Supabase', 'Mercado Pago', 'Vite'],
    captura: '/proyectos/puntonorte.webp',
    capturaMobile: '/proyectos/puntonorte-mobile.webp',
    logo: '/proyectos/puntonorte-logo.png',
    url: 'https://punto-norte-frontend.vercel.app',
    es: {
      tipo: 'Colectivo musical · plataforma y API',
      resumen:
        'Una plataforma para productores y artistas de la escena urbana: producción, beats, mezcla y mastering. Acá el backend es todo mío.',
      puntos: [
        'Frontend en Next.js con componentes shadcn/ui.',
        'API propia en Fastify y Prisma, con Mercado Pago y Spotify.',
        'Backoffice aparte en React y Vite para el equipo.',
      ],
    },
    en: {
      tipo: 'Music collective · platform and API',
      resumen:
        'A platform for producers and artists from the urban music scene: production, beats, mixing and mastering. Here the whole backend is mine.',
      puntos: [
        'Next.js frontend with shadcn/ui components.',
        'Custom Fastify and Prisma API, with Mercado Pago and Spotify.',
        'Separate React and Vite back office for the team.',
      ],
    },
  },
]

/** mismo stack de siempre, agrupado: el orden coincide con TEXTOS[lang].sobre.grupos */
export const STACK = [
  ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Three.js'],
  ['Node.js', 'Fastify', 'Prisma', 'Supabase', 'PostgreSQL'],
  ['Mercado Pago', 'Vercel'],
]
