export const CV_URL = '/CV_ThiagoVazquez.pdf'

export const CONTACTO = {
  email: 'thiagovazquezalm@gmail.com',
  whatsapp: 'https://wa.me/5493875875001?text=Hola%20Thiago%2C%20vi%20tu%20portafolio%20y%20quiero%20consultarte%20por%20un%20proyecto.',
  instagram: 'https://instagram.com/tmsolucionesdigitales',
  linkedin: 'https://www.linkedin.com/in/thiago-vazquez-09a749351',
  github: 'https://github.com/thiagourcvazquez-coder',
}

export type Proyecto = {
  nombre: string
  anio: string
  texto: string
  stack: string
  captura: string
  url: string
}

export const PROYECTOS: Proyecto[] = [
  {
    nombre: 'Vazquez Estudio Penal',
    anio: '2026',
    texto:
      'El sitio de un estudio jurídico de Salta. Los clientes dejan su consulta y al estudio le llega un mail; las novedades las publican ellos mismos desde un panel, sin pasar por mí.',
    stack: 'Next.js · Tailwind · Supabase',
    captura: '/proyectos/estudio.png',
    url: 'https://vazquezestudiopenal.com.ar',
  },
  {
    nombre: 'Don Valdez Barber Studio',
    anio: '2026',
    texto:
      'Turnero para una barbería. Elegís servicio y horario, pagás la seña con Mercado Pago y el turno queda confirmado solo. El dueño ve y maneja todo desde un panel.',
    stack: 'Next.js · Supabase · Mercado Pago',
    captura: '/proyectos/donvaldez.png',
    url: 'https://don-valdez.vercel.app',
  },
  {
    nombre: 'Punto Norte',
    anio: '2026',
    texto:
      'Sitio y sistema para un colectivo de productores y artistas de la escena urbana. Tiene API propia, venta de entradas con Mercado Pago y un panel aparte para administrar.',
    stack: 'Next.js · Fastify · Prisma · Supabase',
    captura: '/proyectos/puntonorte.png',
    url: 'https://punto-norte-frontend.vercel.app',
  },
]

export const EXPERIMENTOS = [
  {
    nombre: 'Analizador de expedientes',
    texto:
      'Un chat para que un abogado le pregunte a un expediente en PDF, incluso escaneado, y reciba la respuesta con el documento y la página de donde sale. Si no encuentra nada, lo dice.',
    stack: 'Next.js · Supabase con pgvector · Gemini',
  },
  {
    nombre: 'Trazano',
    texto:
      'Hackathon Monad Metropolis. Trazabilidad del tabaco salteño sobre blockchain: cada entrega queda firmada por las dos partes y un monitor marca cuando los números no cierran.',
    stack: 'Solidity · Hardhat · Node.js · Next.js',
  },
]

export const QUE_HAGO = [
  'Sitios para negocios, que se vean bien en el celular y que Google encuentre.',
  'Reservas y cobros con Mercado Pago, que se confirmen solos.',
  'Paneles para que cargues y cambies tu contenido sin llamarme.',
  'Sistemas a medida, si hoy lo hacés en planillas o a mano.',
]

export const SOBRE_MI = [
  'Soy de Salta. Me recibí de Técnico Universitario en Programación en Teclab en julio de 2026 y ahora curso la Licenciatura en Seguridad Informática.',
  'Empecé haciendo sitios para gente conocida: un estudio jurídico, una barbería, un grupo de música. Cada uno me enseñó algo distinto, sobre todo a escuchar qué necesita la persona antes de escribir una línea de código.',
]

export const ANTES = {
  empresa: 'Campy',
  detalle: 'Upgrade Stack',
  rol: 'Desarrollador full stack',
  texto:
    'Campy es una plataforma de inteligencia operativa para sitios remotos. Fui parte del equipo de desarrollo y trabajé en el producto completo: pantallas, servidor y datos.',
  url: 'https://www.linkedin.com/company/campyapp/',
}
