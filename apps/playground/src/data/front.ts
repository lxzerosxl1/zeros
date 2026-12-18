/** Contenido de las páginas públicas (landing, precios, centro de ayuda). */
import char1 from '@/assets/images/cards/character-1.svg'
import char2 from '@/assets/images/cards/character-2.svg'
import char3 from '@/assets/images/cards/character-3.svg'
import char4 from '@/assets/images/cards/character-4.svg'

const avatars = Object.values(import.meta.glob<string>('@/assets/images/avatars/*.svg', { eager: true, import: 'default' }))

export const features = [
  { icon: 'code', title: 'Código de calidad', text: 'Una estructura que cualquier desarrollador entiende y disfruta mantener.' },
  { icon: 'refresh-cw', title: 'Actualizaciones continuas', text: 'Nuevas páginas, componentes y mejoras durante los próximos 12 meses.' },
  { icon: 'rocket', title: 'Kit de inicio', text: 'Empieza tu proyecto sin tener que borrar lo que no necesitas.' },
  { icon: 'plug', title: 'Listo para tu API', text: 'Cambia el endpoint y verás tus propios datos en segundos.' },
  { icon: 'book-open', title: 'Bien documentado', text: 'Guías fáciles de seguir, con ejemplos de código para cada componente.' },
  { icon: 'life-buoy', title: 'Soporte excelente', text: 'Un equipo real que responde tus dudas cuando te atascas.' },
]

/** Empresas ficticias: nombre + ícono, en lugar de logos de marcas reales. */
export const companies = [
  { name: 'Andina', icon: 'mountain' },
  { name: 'Nexo', icon: 'hexagon' },
  { name: 'Kallpa', icon: 'zap' },
  { name: 'Qori', icon: 'sun' },
  { name: 'Wayra', icon: 'wind' },
  { name: 'Mar Azul', icon: 'anchor' },
]

export const reviews = [
  { text: 'Nunca había usado un framework tan flexible. Ya es mi base para cualquier panel administrativo.', name: 'Lucía Rojas', role: 'Fundadora de Andina', avatar: avatars[0], company: 0, rating: 5 },
  { text: 'Lo mejor es saber que, si me atasco, la documentación y el soporte me sacan del apuro.', name: 'Mateo Díaz', role: 'CTO de Nexo', avatar: avatars[1], company: 1, rating: 5 },
  { text: 'El código, el diseño, las actualizaciones… todo el paquete es de primera. Excelente trabajo.', name: 'Valeria Mendoza', role: 'Gerente de producto en Kallpa', avatar: avatars[2], company: 2, rating: 5 },
  { text: 'Pensaron en todo lo que necesita un desarrollador. Puedo construir la interfaz que quiera.', name: 'Jorge Flores', role: 'Líder técnico en Qori', avatar: avatars[3], company: 3, rating: 4 },
  { text: 'Pasamos de idea a producción en semanas. Los componentes en español nos ahorraron muchísimo.', name: 'Sofía Ortiz', role: 'Fundadora de Wayra', avatar: avatars[4], company: 4, rating: 5 },
  { text: 'El modo oscuro y el diseño responsivo funcionan desde el primer día. Muy recomendable.', name: 'Luis Cruz', role: 'Desarrollador en Mar Azul', avatar: avatars[5], company: 5, rating: 5 },
]

export const team = [
  { name: 'Lucía Rojas', role: 'Gerente de proyecto', image: char1, color: 'primary' },
  { name: 'Mateo Díaz', role: 'Líder de desarrollo', image: char2, color: 'error' },
  { name: 'Valeria Mendoza', role: 'Gerente de marketing', image: char3, color: 'success' },
  { name: 'Jorge Flores', role: 'Diseñador UI', image: char4, color: 'info' },
]

export const stats = [
  { icon: 'layout-grid', value: 137, suffix: '+', label: 'Sitios terminados', color: 'primary' },
  { icon: 'clock', value: 1100, suffix: '+', label: 'Horas de trabajo', color: 'success' },
  { icon: 'face-grinning', value: 137, suffix: '+', label: 'Clientes felices', color: 'warning' },
  { icon: 'award', value: 23, suffix: '+', label: 'Premios ganados', color: 'info' },
]

export interface Plan {
  key: 'basic' | 'standard' | 'enterprise'
  title: string
  subtitle: string
  icon: string
  monthly: number
  yearly: number
  popular?: boolean
  features: string[]
}
export const plans: Plan[] = [
  { key: 'basic', title: 'Básico', subtitle: 'Para empezar sin complicaciones', icon: 'piggy-bank', monthly: 0, yearly: 0,
    features: ['100 respuestas al mes', 'Formularios y encuestas ilimitados', 'Campos ilimitados', 'Herramientas básicas de formularios', 'Hasta 2 subdominios'] },
  { key: 'standard', title: 'Estándar', subtitle: 'Para pequeñas y medianas empresas', icon: 'coins', monthly: 42, yearly: 460, popular: true,
    features: ['Respuestas ilimitadas', 'Formularios y encuestas ilimitados', 'Página de perfil personalizada', 'Integración con hojas de cálculo', 'Página de agradecimiento propia'] },
  { key: 'enterprise', title: 'Empresarial', subtitle: 'Para organizaciones grandes', icon: 'gem', monthly: 64, yearly: 690,
    features: ['Pagos en línea', 'Lógica condicional', 'Subida de archivos con 5 GB', 'Dominio personalizado', 'Integración con pasarelas de pago'] },
]
export const planOf = (k: string) => plans.find(p => p.key === k) ?? plans[1]!

/** Tabla comparativa: true / false / texto. */
export const comparison: { feature: string; values: (boolean | string)[] }[] = [
  { feature: 'Prueba gratis de 14 días', values: [true, true, true] },
  { feature: 'Usuarios ilimitados', values: [false, false, true] },
  { feature: 'Soporte del producto', values: [false, true, true] },
  { feature: 'Soporte por correo', values: [false, 'Complemento', true] },
  { feature: 'Integraciones', values: [false, true, true] },
  { feature: 'Quitar la marca Zeros', values: [false, 'Complemento', true] },
  { feature: 'Mantenimiento y soporte activos', values: [false, false, true] },
  { feature: 'Almacenamiento de datos por 365 días', values: [false, false, true] },
]

export const landingFaq = [
  { q: '¿Cobran por cada actualización?', a: 'No. Todas las actualizaciones de la versión que compraste son gratuitas durante 12 meses, incluidas nuevas páginas y componentes.' },
  { q: '¿Qué es la licencia regular?', a: 'Permite usar Zeros en un solo producto final por el que tus usuarios no pagan, como un panel interno o un sitio corporativo.' },
  { q: '¿Qué es la licencia extendida?', a: 'Permite usar Zeros en un producto por el que tus usuarios sí pagan, como una aplicación SaaS con suscripción.' },
  { q: '¿Qué licencia necesito para una aplicación SaaS?', a: 'La licencia extendida, porque tus clientes pagan por acceder al producto construido con Zeros.' },
]
export const pricingFaq = [
  { q: '¿Qué cuenta dentro del límite de 100 respuestas?', a: 'Cada envío de un formulario o encuesta cuenta como una respuesta. Las respuestas de prueba que borres no se cuentan.' },
  { q: '¿Cómo procesan los pagos?', a: 'Aceptamos tarjetas de crédito y débito y billeteras digitales. Los pagos se procesan con una pasarela segura; nunca guardamos los datos completos de tu tarjeta.' },
  { q: '¿Tienen garantía de devolución?', a: 'Sí. Si no estás conforme, te devolvemos el dinero dentro de las primeras 48 horas, sin preguntas.' },
  { q: 'Tengo más preguntas. ¿Dónde consigo ayuda?', a: 'Visita nuestro centro de ayuda o escríbenos desde el formulario de contacto: respondemos en menos de 24 horas.' },
]

// ---------- Centro de ayuda ----------
export interface Article { slug: string; title: string; summary: string; body: string[] }
export interface HelpCategory { key: string; title: string; icon: string; color: string; articles: Article[] }
const art = (title: string, summary: string): Article => ({
  slug: title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  title,
  summary,
  body: [
    summary,
    'Para empezar, entra a tu cuenta y abre el menú de configuración. Allí encontrarás todas las opciones relacionadas con este tema, agrupadas por secciones.',
    'Si algo no funciona como esperabas, revisa que tu navegador esté actualizado y vuelve a intentarlo. Los cambios se guardan automáticamente y se aplican en pocos segundos.',
    '¿Necesitas más ayuda? Escríbenos desde el formulario de contacto y un miembro del equipo te responderá en menos de 24 horas.',
  ],
})
export const helpCategories: HelpCategory[] = [
  { key: 'cuenta', title: 'Cuenta', icon: 'user', color: 'primary', articles: [
    art('Crear una cuenta', 'Regístrate con tu correo y confirma tu dirección para activar la cuenta.'),
    art('Cambiar tu contraseña', 'Actualiza tu contraseña desde Seguridad en la configuración de tu cuenta.'),
    art('Activar la verificación en dos pasos', 'Protege tu cuenta con un código adicional al iniciar sesión.'),
    art('Eliminar tu cuenta', 'Cómo cerrar tu cuenta y qué pasa con tus datos.'),
  ] },
  { key: 'pagos', title: 'Pagos', icon: 'credit-card', color: 'success', articles: [
    art('Métodos de pago aceptados', 'Tarjetas de crédito, débito y billeteras digitales.'),
    art('Descargar tus facturas', 'Encuentra y descarga todas tus facturas desde Facturación.'),
    art('Cambiar de plan', 'Pasa a otro plan cuando quieras; el cobro se ajusta de forma proporcional.'),
  ] },
  { key: 'envios', title: 'Envíos', icon: 'truck', color: 'warning', articles: [
    art('Plazos de entrega', 'Cuánto tarda en llegar tu pedido según tu ciudad.'),
    art('Seguir tu pedido', 'Consulta en qué etapa está tu envío en tiempo real.'),
    art('Cambiar la dirección de entrega', 'Puedes cambiarla mientras el pedido no haya sido despachado.'),
  ] },
  { key: 'devoluciones', title: 'Devoluciones', icon: 'rotate-ccw', color: 'error', articles: [
    art('Política de devoluciones', 'Tienes 30 días para devolver un producto sin usar.'),
    art('Solicitar un reembolso', 'Cómo pedir la devolución de tu dinero paso a paso.'),
    art('Cambiar un producto', 'Cambia la talla o el color de un producto que ya recibiste.'),
  ] },
  { key: 'pedidos', title: 'Pedidos', icon: 'shopping-bag', color: 'info', articles: [
    art('Hacer un pedido', 'Agrega productos al carrito y completa el pago en pocos pasos.'),
    art('Cancelar un pedido', 'Puedes cancelarlo antes de que sea despachado.'),
    art('Pedidos para empresas', 'Compras por volumen con factura a nombre de tu empresa.'),
  ] },
  { key: 'seguridad', title: 'Seguridad', icon: 'shield-keyhole', color: 'secondary', articles: [
    art('Reconocer correos falsos', 'Nunca te pediremos tu contraseña por correo.'),
    art('Dispositivos conectados', 'Revisa y cierra las sesiones abiertas en otros dispositivos.'),
    art('Reportar un problema de seguridad', 'Cuéntanos cualquier vulnerabilidad que encuentres.'),
  ] },
]
export const popularArticles = [
  { icon: 'rocket', title: 'Primeros pasos', text: 'Todo lo que necesitas saber para empezar a usar la plataforma.', slug: 'crear-una-cuenta' },
  { icon: 'gift', title: 'Tu primera compra', text: 'Cómo elegir, pagar y recibir tu pedido sin complicaciones.', slug: 'hacer-un-pedido' },
  { icon: 'puzzle', title: 'Complementos', text: 'Amplía tu plan con integraciones y herramientas adicionales.', slug: 'cambiar-de-plan' },
]
export const keepLearning = [
  { icon: 'pen-line', title: 'Blog', text: 'Novedades, tutoriales y buenas prácticas para sacarle provecho.' },
  { icon: 'lightbulb', title: 'Inspiración', text: 'Ideas y proyectos reales construidos con la plataforma.' },
  { icon: 'users', title: 'Comunidad', text: 'Conversa con otros usuarios y comparte lo que aprendiste.' },
]
export function findArticle(slug: string) {
  for (const c of helpCategories) {
    const a = c.articles.find(x => x.slug === slug)
    if (a) return { article: a, category: c }
  }
  return null
}
