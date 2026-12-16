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
 * Voz: rioplatense, primera persona, profesional, clara y cercana, en línea con TM Soluciones Digitales.
 * Sin lunfardo ni chistes. Se habla de lo que hace cada sitio, no de adjetivos.
 * Todo dato sale de los proyectos reales o del CV: nada de cifras ni clientes inventados.
 */
const es = {
  nav: {
    secciones: 'Secciones',
    trabajos: 'Trabajos',
    sobre: 'Sobre mí',
    servicios: 'Servicios',
    cv: 'Descargar CV',
    hablemos: 'Contacto',
    idioma: 'Idioma',
  },
  hero: {
    hola: 'Hola, soy Thiago.',
    titulo: 'Diseño y programo webs que trabajan por tu negocio.',
    intro:
      'Soy desarrollador full stack en Salta y trabajo con TM Soluciones Digitales. Armo sitios rápidos, prolijos y fáciles de usar, con reservas, pagos y paneles para que gestiones todo sin depender de nadie.',
    verTrabajos: 'Ver proyectos',
    foto: 'Thiago Vazquez',
    base: 'Desde',
    hora: 'Hora local',
    estudio: 'Trabajo con',
    redes: 'Redes',
    escena: 'Una computadora y un celular en 3D que muestran mis proyectos. Tocá la pantalla para ver el siguiente.',
  },
  trabajos: {
    label: 'Trabajos',
    titulo: 'Proyectos en funcionamiento.',
    sub: 'Sitios de clientes reales, en línea hoy. Deslizá o usá las flechas para recorrerlos: el proyecto del centro muestra qué resolví.',
    resolvi: 'Qué resolví',
    anterior: 'Proyecto anterior',
    siguiente: 'Proyecto siguiente',
    arrastrar: 'Deslizá',
    carrusel: 'Carrusel de proyectos',
    de: 'de',
    hizo: 'Funcionalidades',
    con: 'Tecnologías',
    verSitio: 'Visitar el sitio',
    abrir: 'Ver el caso',
  },
  sobre: {
    label: 'Sobre mí',
    titulo: 'Desarrollador full stack en Salta, atento a cada detalle.',
    parrafos: [
      'Tengo título universitario en Programación y trabajo con TM Soluciones Digitales. Antes desarrollé software en Campy, una plataforma con IA para operar sitios remotos.',
      'Trabajo en contacto directo con cada cliente. Primero entiendo cómo funciona su negocio, después desarrollo una solución que pueda usar desde el primer día y la seguimos mejorando juntos.',
    ],
    recorrido: 'Trayectoria',
    etapas: [
      { cuando: 'Antes', donde: 'Campy', que: 'Desarrollo de software para una plataforma con IA que opera sitios remotos.' },
      { cuando: 'Hoy', donde: 'TM Soluciones Digitales', que: 'Sitios web y sistemas a medida para negocios de Salta y de todo el país.' },
    ],
    stack: 'Tecnologías',
    grupos: ['Frontend', 'Backend', 'Pagos y despliegue'],
  },
  servicios: {
    label: 'Servicios',
    titulo: 'Cómo puedo ayudarte.',
    lista: [
      { t: 'Desarrollo web', d: 'Sitios rápidos, adaptados al celular y optimizados para aparecer en Google. Código propio, sin plantillas pesadas.' },
      { t: 'Reservas y pagos online', d: 'Turnos y reservas con seña por Mercado Pago, que se confirman automáticamente cuando se acredita el pago.' },
      { t: 'Paneles de administración', d: 'Un acceso propio para cargar novedades, fotos y consultas, y gestionar tu sitio sin depender de terceros.' },
      { t: 'Sistemas a medida', d: 'APIs, bases de datos y automatizaciones que reemplazan tareas manuales y planillas.' },
    ],
  },
  contacto: {
    label: 'Contacto',
    titulo: '¿Tenés un proyecto? Hablemos.',
    sub: 'Contame sobre tu negocio y qué necesitás resolver. Te respondo con una propuesta concreta y a medida. Trabajo con clientes de Salta y de todo el país.',
    whatsapp: 'Escribime por WhatsApp',
    mail: 'O por correo electrónico',
    mensaje: 'Hola Thiago, vi tu portafolio y quiero consultarte por un proyecto.',
    hecho: 'Diseñado y desarrollado en Salta.',
    arriba: 'Volver arriba',
  },
}

const en: typeof es = {
  nav: {
    secciones: 'Sections',
    trabajos: 'Work',
    sobre: 'About',
    servicios: 'Services',
    cv: 'Download CV',
    hablemos: 'Contact',
    idioma: 'Language',
  },
  hero: {
    hola: "Hi, I'm Thiago.",
    titulo: 'I design and build websites that work for your business.',
    intro:
      "I'm a full stack developer based in Salta, working with TM Soluciones Digitales. I build fast, clean, easy-to-use websites with bookings, payments and admin panels so you can run everything on your own.",
    verTrabajos: 'View projects',
    foto: 'Thiago Vazquez',
    base: 'Based in',
    hora: 'Local time',
    estudio: 'Working with',
    redes: 'Social',
    escena: 'A 3D laptop and phone showing my projects. Tap the screen to see the next one.',
  },
  trabajos: {
    label: 'Work',
    titulo: 'Projects in production.',
    sub: 'Websites for real clients, live today. Swipe or use the arrows to browse them: the project in the center shows what I solved.',
    resolvi: 'What I solved',
    anterior: 'Previous project',
    siguiente: 'Next project',
    arrastrar: 'Swipe',
    carrusel: 'Project carousel',
    de: 'of',
    hizo: 'Features',
    con: 'Technologies',
    verSitio: 'Visit the site',
    abrir: 'See the case',
  },
  sobre: {
    label: 'About',
    titulo: 'Full stack developer in Salta, focused on every detail.',
    parrafos: [
      'I hold a university degree in Programming and work with TM Soluciones Digitales. Before that, I developed software at Campy, an AI platform for operating remote sites.',
      'I work directly with each client. First I learn how their business runs, then I build a solution they can use from day one, and we keep improving it together.',
    ],
    recorrido: 'Experience',
    etapas: [
      { cuando: 'Before', donde: 'Campy', que: 'Software development for an AI platform that operates remote sites.' },
      { cuando: 'Now', donde: 'TM Soluciones Digitales', que: 'Websites and custom systems for businesses in Salta and across Argentina.' },
    ],
    stack: 'Technologies',
    grupos: ['Frontend', 'Backend', 'Payments and deployment'],
  },
  servicios: {
    label: 'Services',
    titulo: 'How I can help.',
    lista: [
      { t: 'Web development', d: 'Fast, mobile-friendly websites optimized to show up on Google. Custom code, no heavy templates.' },
      { t: 'Online bookings and payments', d: 'Appointments and bookings with a Mercado Pago deposit, confirmed automatically once the payment clears.' },
      { t: 'Admin panels', d: 'Your own login to post news, photos and inquiries, and manage your site without relying on anyone else.' },
      { t: 'Custom systems', d: 'APIs, databases and automations that replace manual tasks and spreadsheets.' },
    ],
  },
  contacto: {
    label: 'Contact',
    titulo: "Have a project? Let's talk.",
    sub: "Tell me about your business and what you need to solve. I'll reply with a concrete, tailored proposal. I work with clients in Salta and across Argentina.",
    whatsapp: 'Message me on WhatsApp',
    mail: 'Or by email',
    mensaje: "Hi Thiago, I saw your portfolio and I'd like to ask about a project.",
    hecho: 'Designed and built in Salta.',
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
        'El sitio oficial del club. El fixture, la tabla y los resultados del Federal A se actualizan automáticamente, y el área de prensa publica noticias y fotos de forma autónoma.',
      puntos: [
        'Una Edge Function de Supabase trae partidos y posiciones desde Promiedos.',
        'Panel con roles de administración y prensa, cada uno con sus permisos.',
        'Formulario propio con antispam: guarda cada consulta y envía un aviso por correo.',
      ],
    },
    en: {
      tipo: 'Football club · official site and panel',
      resumen:
        "The club's official site. Federal A fixtures, standings and results update automatically, and the press team publishes news and photos independently.",
      puntos: [
        'A Supabase Edge Function pulls matches and standings from Promiedos.',
        'Role-based panel for admin and press, each with its own permissions.',
        'Custom form with anti-spam: stores each inquiry and sends an email notification.',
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
        'Excursiones por Salta y Jujuy que se reservan desde el sitio: el cliente elige excursión y fecha, y paga con Mercado Pago o continúa por WhatsApp. La agencia gestiona cupos, precios y reservas desde su panel.',
      puntos: [
        'Reservas guardadas en Supabase, con pago por Mercado Pago o aviso por WhatsApp.',
        'Panel con calendario de fechas sin cupo, aumentos de precio y estadísticas en Excel y PDF.',
        'Migración desde WordPress: redirecciones de las URLs viejas y SEO por página.',
      ],
    },
    en: {
      tipo: 'Travel agency · bookings and panel',
      resumen:
        'Tours across Salta and Jujuy booked directly from the site: the client chooses a tour and a date, then pays with Mercado Pago or continues over WhatsApp. The agency manages availability, prices and bookings from its panel.',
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
        'Sitio para un estudio penal de Salta, optimizado para aparecer en Google y recibir cada consulta al instante. El estudio publica sus novedades desde su propio panel.',
      puntos: [
        'Cada consulta queda guardada en la base y llega por mail al instante.',
        'Backoffice con login: novedades con imágenes y bandeja de consultas.',
        'SEO técnico con datos estructurados schema.org LegalService.',
      ],
    },
    en: {
      tipo: 'Law firm · website and back office',
      resumen:
        'Website for a criminal law firm in Salta, optimized to show up on Google and receive every inquiry instantly. The firm publishes its news from its own panel.',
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
      tipo: 'Barbería · turnos online con seña',
      resumen:
        'Turnos online sin intermediarios: el cliente elige servicio y horario, paga la seña con Mercado Pago y la reserva queda confirmada. Menos consultas por mensaje para coordinar horarios.',
      puntos: [
        'Disponibilidad por horario y por servicio.',
        'Seña con Mercado Pago Checkout Pro, confirmada por webhook.',
        'Reseñas de clientes y un panel para el dueño.',
      ],
    },
    en: {
      tipo: 'Barbershop · bookings with a deposit',
      resumen:
        'Online booking without back-and-forth: the client chooses a service and a time, pays the deposit with Mercado Pago and the booking is confirmed. Fewer messages to coordinate schedules.',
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
        'Una plataforma para productores y artistas de la escena urbana: producción, beats, mezcla y mastering. Desarrollé el backend completo.',
      puntos: [
        'Frontend en Next.js con componentes shadcn/ui.',
        'API propia en Fastify y Prisma, con Mercado Pago y Spotify.',
        'Backoffice aparte en React y Vite para el equipo.',
      ],
    },
    en: {
      tipo: 'Music collective · platform and API',
      resumen:
        'A platform for producers and artists from the urban music scene: production, beats, mixing and mastering. I developed the entire backend.',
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
