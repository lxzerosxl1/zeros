import { reactive } from 'vue'

const avatars = Object.values(import.meta.glob<string>('@/assets/images/avatars/*.svg', { eager: true, import: 'default' }))

export type EmailFolder = 'inbox' | 'sent' | 'draft' | 'starred' | 'spam' | 'trash'
export const folders: { value: EmailFolder; title: string; icon: string }[] = [
  { value: 'inbox', title: 'Recibidos', icon: 'mail' },
  { value: 'sent', title: 'Enviados', icon: 'send' },
  { value: 'draft', title: 'Borradores', icon: 'file-pen-line' },
  { value: 'starred', title: 'Destacados', icon: 'star' },
  { value: 'spam', title: 'Spam', icon: 'circle-exclamation-point' },
  { value: 'trash', title: 'Papelera', icon: 'trash' },
]
export type EmailLabel = 'personal' | 'empresa' | 'importante' | 'privado'
export const labels: { value: EmailLabel; title: string; color: string }[] = [
  { value: 'personal', title: 'Personal', color: 'success' },
  { value: 'empresa', title: 'Empresa', color: 'primary' },
  { value: 'importante', title: 'Importante', color: 'warning' },
  { value: 'privado', title: 'Privado', color: 'error' },
]
export const labelMeta = (v: string) => labels.find(l => l.value === v)!

export interface Person { name: string; email: string; avatar?: string }
export interface EmailMessage {
  from: Person
  to: Person[]
  time: string // ISO
  body: string // HTML
  attachments: { name: string; size: string }[]
}
export interface Email {
  id: number
  subject: string
  /** Carpeta real; "Destacados" es una vista de los que tienen estrella. */
  folder: Exclude<EmailFolder, 'starred'>
  labels: EmailLabel[]
  starred: boolean
  read: boolean
  /** Conversación: el primero es el original y luego las respuestas. */
  messages: EmailMessage[]
}

export const me: Person = { name: 'Pablo Herrera', email: 'pablo@zeros.dev', avatar: avatars[7] }
const people: Person[] = [
  { name: 'Lucía Rojas', email: 'lucia@cafealtura.pe', avatar: avatars[0] },
  { name: 'Mateo Díaz', email: 'mateo@tecnomarket.co', avatar: avatars[1] },
  { name: 'Valeria Mendoza', email: 'valeria@clinicasanmartin.cl', avatar: avatars[2] },
  { name: 'Jorge Flores', email: 'jorge@ferreteriadelcentro.pe', avatar: avatars[3] },
  { name: 'Sofía Ortiz', email: 'sofia@modanativa.ar', avatar: avatars[4] },
  { name: 'Luis Cruz', email: 'luis@distribuidorasur.pe' },
  { name: 'Camila Ramírez', email: 'camila@inmoandina.mx', avatar: avatars[5] },
  { name: 'Equipo Zeros', email: 'novedades@zeros.dev', avatar: avatars[6] },
  { name: 'Banco Andino', email: 'alertas@bancoandino.pe' },
  { name: 'Ofertas Express', email: 'promo@ofertas-express.biz' },
]
export const contacts = people.filter(p => !p.email.includes('promo') && !p.email.includes('alertas'))

const ago = (h: number) => new Date(Date.now() - h * 36e5).toISOString()
const p = (...t: string[]) => t.map(x => `<p>${x}</p>`).join('')

let seq = 0
export const nextEmailId = () => ++seq
function mail(e: { from: number | 'me'; to?: number[]; subject: string; body: string; hours: number; folder?: Email['folder']; labels?: EmailLabel[]; starred?: boolean; read?: boolean; attachments?: EmailMessage['attachments'] }): Email {
  const from = e.from === 'me' ? me : people[e.from]!
  return {
    id: nextEmailId(),
    subject: e.subject,
    folder: e.folder ?? 'inbox',
    labels: e.labels ?? [],
    starred: e.starred ?? false,
    read: e.read ?? true,
    messages: [{ from, to: e.to ? e.to.map(i => people[i]!) : [me], time: ago(e.hours), body: e.body, attachments: e.attachments ?? [] }],
  }
}

export const emails = reactive<Email[]>([
  mail({ from: 0, subject: 'Nuevo diseño del panel', hours: 0.5, read: false, labels: ['empresa'], starred: true,
    body: p('Hola Pablo,', 'Te comparto la nueva versión del panel con los ajustes de espaciado que conversamos. También agregué una variante oscura para las tarjetas de estadísticas.', '¿Podemos revisarlo mañana a primera hora?', 'Saludos,<br>Lucía'),
    attachments: [{ name: 'panel-v2.fig', size: '4,2 MB' }, { name: 'paleta.png', size: '320 KB' }] }),
  mail({ from: 2, subject: 'Reunión de planificación del sprint', hours: 2, read: false, labels: ['empresa', 'importante'],
    body: p('Hola equipo,', 'La reunión de planificación será el lunes a las 9:00 en la sala 2. Traigan la lista de tareas pendientes y sus estimaciones.', 'Gracias,<br>Valeria') }),
  mail({ from: 4, subject: '¿Almorzamos el viernes?', hours: 5, read: false, labels: ['personal'],
    body: p('¡Hola!', 'Abrieron un restaurante nuevo cerca de la oficina. ¿Te animas a ir el viernes?', 'Sofía') }),
  mail({ from: 7, subject: 'Novedades de Zeros: componente Kanban', hours: 9,
    body: p('Ya está disponible el nuevo componente <strong>ZKanban</strong> con arrastrar y soltar para mouse y pantallas táctiles.', 'Revisa la documentación para ver todos sus slots y eventos.') }),
  mail({ from: 1, subject: 'Factura #5021 pendiente', hours: 20, labels: ['empresa'],
    body: p('Hola Pablo,', 'Te escribo por la factura #5021. ¿Podrías confirmarme la fecha de pago?', 'Quedo atento,<br>Mateo'),
    attachments: [{ name: 'factura-5021.pdf', size: '180 KB' }] }),
  mail({ from: 3, subject: 'Pedido de materiales', hours: 30, starred: true,
    body: p('Buen día,', 'Adjunto la lista de materiales para el siguiente trimestre. Avísame si necesitas cambiar alguna cantidad.', 'Jorge'),
    attachments: [{ name: 'materiales-q1.xlsx', size: '96 KB' }] }),
  mail({ from: 8, subject: 'Tu estado de cuenta está disponible', hours: 48, labels: ['privado'],
    body: p('Estimado cliente,', 'Tu estado de cuenta del mes ya se encuentra disponible en la banca por internet.') }),
  mail({ from: 6, subject: 'Visita a la nueva oficina', hours: 70, labels: ['empresa'],
    body: p('Hola Pablo,', 'La visita a la nueva oficina quedó para el jueves a las 11:00. Te envío la dirección más tarde.', 'Camila') }),
  mail({ from: 5, subject: 'Resultados de las pruebas', hours: 96, labels: ['importante'],
    body: p('Equipo,', 'Terminé las pruebas del módulo de facturas: todo pasó salvo un caso con descuentos del 100 %. Ya abrí la incidencia.', 'Luis') }),
  mail({ from: 0, subject: 'Fotos del paseo', hours: 140, labels: ['personal'],
    body: p('¡Mira las fotos del paseo del domingo! Salieron geniales.'), attachments: [{ name: 'paseo.zip', size: '24 MB' }] }),
  mail({ from: 'me', to: [1], subject: 'Re: Integración con la API', hours: 3, folder: 'sent',
    body: p('Mateo,', 'Ya habilité el acceso de prueba a la API. Las credenciales te llegarán por otro canal.', 'Pablo') }),
  mail({ from: 'me', to: [2], subject: 'Avance del calendario', hours: 26, folder: 'sent', labels: ['empresa'],
    body: p('Valeria,', 'El calendario ya permite crear, mover y filtrar eventos. Te lo muestro en la reunión.', 'Pablo') }),
  mail({ from: 'me', to: [6], subject: 'Propuesta comercial', hours: 12, folder: 'draft',
    body: p('Hola Camila,', 'Te comparto la propuesta para el próximo trimestre…') }),
  mail({ from: 9, subject: '¡¡Ganaste un premio!! Reclámalo hoy', hours: 15, folder: 'spam', read: false,
    body: p('Haz clic aquí para reclamar tu premio. Oferta válida solo por hoy.') }),
  mail({ from: 9, subject: 'Descuentos increíbles solo por hoy', hours: 60, folder: 'spam',
    body: p('Los mejores descuentos del año te esperan.') }),
  mail({ from: 4, subject: 'Invitación cancelada', hours: 200, folder: 'trash',
    body: p('Al final no podremos hacer la reunión del sábado. ¡Lo reprogramamos!') }),
])
