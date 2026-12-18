import { reactive } from 'vue'

const avatars = Object.values(import.meta.glob<string>('@/assets/images/avatars/*.svg', { eager: true, import: 'default' }))

export type ChatStatus = 'online' | 'away' | 'busy' | 'offline'
export const statusMeta: Record<ChatStatus, { label: string; color: string }> = {
  online: { label: 'En línea', color: 'success' },
  away: { label: 'Ausente', color: 'warning' },
  busy: { label: 'No molestar', color: 'error' },
  offline: { label: 'Desconectado', color: 'secondary' },
}

export interface ChatContact {
  id: number
  name: string
  role: string
  about: string
  email: string
  phone: string
  hours: string
  avatar?: string
  /** Color de las iniciales cuando no hay avatar. */
  color?: string
  status: ChatStatus
}
export interface ChatMessage {
  id: number
  from: number // 0 = yo
  text: string
  time: string // ISO
  state?: 'sent' | 'delivered' | 'read'
}
export interface Chat {
  contactId: number
  unread: number
  messages: ChatMessage[]
}

export const me = reactive({
  id: 0,
  name: 'Pablo Herrera',
  role: 'Administrador',
  about: 'Construyendo Zeros, un framework de componentes para paneles administrativos.',
  avatar: avatars[7],
  status: 'online' as ChatStatus,
  twoStep: true,
  notifications: false,
})

export const contacts: ChatContact[] = [
  { id: 1, name: 'Lucía Rojas', role: 'Diseñadora UI/UX', about: 'Me encanta diseñar interfaces simples y accesibles.', email: 'lucia@zeros.dev', phone: '+51 912 345 678', hours: 'Lun – Vie, 9:00 – 18:00', avatar: avatars[0], status: 'online' },
  { id: 2, name: 'Mateo Díaz', role: 'Desarrollador frontend', about: 'Vue, TypeScript y mucho café.', email: 'mateo@zeros.dev', phone: '+57 310 555 0199', hours: 'Lun – Vie, 8:00 – 17:00', avatar: avatars[1], status: 'away' },
  { id: 3, name: 'Valeria Mendoza', role: 'Gerente de producto', about: 'Ordenando prioridades, un sprint a la vez.', email: 'valeria@zeros.dev', phone: '+52 55 1234 5678', hours: 'Lun – Vie, 10:00 – 19:00', avatar: avatars[2], status: 'busy' },
  { id: 4, name: 'Jorge Flores', role: 'Desarrollador backend', about: 'APIs rápidas y bases de datos ordenadas.', email: 'jorge@zeros.dev', phone: '+51 987 222 333', hours: 'Lun – Sáb, 9:00 – 15:00', avatar: avatars[3], status: 'offline' },
  { id: 5, name: 'Sofía Ortiz', role: 'Marketing', about: 'Contando historias que venden.', email: 'sofia@zeros.dev', phone: '+56 9 8765 4321', hours: 'Lun – Vie, 9:00 – 18:00', avatar: avatars[4], status: 'online' },
  { id: 6, name: 'Luis Cruz', role: 'QA', about: 'Si algo puede fallar, lo encuentro.', email: 'luis@zeros.dev', phone: '+54 11 4567 8901', hours: 'Lun – Vie, 9:00 – 18:00', color: 'info', status: 'offline' },
  { id: 7, name: 'Camila Ramírez', role: 'Ventas', about: 'Clientes felices, metas cumplidas.', email: 'camila@zeros.dev', phone: '+52 55 9876 5432', hours: 'Lun – Vie, 9:00 – 18:00', avatar: avatars[5], status: 'away' },
  { id: 8, name: 'Andrés Torres', role: 'Soporte', about: 'Resolviendo dudas desde temprano.', email: 'andres@zeros.dev', phone: '+51 955 111 222', hours: 'Lun – Dom, 7:00 – 15:00', color: 'warning', status: 'online' },
]
export const contactOf = (id: number) => contacts.find(c => c.id === id)!
export const initials = (name: string) => name.split(' ').map(w => w[0]).slice(0, 2).join('')

let msgSeq = 0
const ago = (min: number) => new Date(Date.now() - min * 60000).toISOString()
const m = (from: number, text: string, minAgo: number, state: ChatMessage['state'] = 'read'): ChatMessage =>
  ({ id: ++msgSeq, from, text, time: ago(minAgo), state: from === 0 ? state : undefined })
export const nextMessageId = () => ++msgSeq

export const chats = reactive<Chat[]>([
  {
    contactId: 1,
    unread: 0,
    messages: [
      m(1, '¡Hola Pablo! ¿Pudiste revisar el nuevo diseño del panel?', 95),
      m(0, 'Sí, me gustó mucho. Solo ajustaría el espaciado de las tarjetas.', 90),
      m(0, '¿Puedes compartirme el archivo actualizado?', 90),
      m(1, 'Claro, te lo envío en un rato.', 60),
      m(1, 'Ya lo subí a la carpeta del proyecto 🙌', 12),
    ],
  },
  {
    contactId: 3,
    unread: 2,
    messages: [
      m(0, '¿A qué hora es la reunión de planificación?', 300),
      m(3, 'A las 9:00, en la sala 2.', 290),
      m(3, 'No olvides traer el avance del calendario.', 35),
      m(3, '¿Lo tendrás listo?', 34),
    ],
  },
  {
    contactId: 2,
    unread: 0,
    messages: [
      m(2, 'Terminé el componente de Kanban.', 1500),
      m(0, '¡Genial! Lo reviso mañana temprano.', 1440, 'delivered'),
    ],
  },
  {
    contactId: 5,
    unread: 1,
    messages: [
      m(5, '¿Almorzamos hoy?', 3000),
    ],
  },
])

/** Respuestas automáticas del demo. */
export const autoReplies = [
  '¡Perfecto, gracias!',
  'Dame un momento y lo reviso.',
  'Suena bien 👍',
  '¿Lo vemos en la reunión de mañana?',
  'Anotado. Te aviso cuando esté listo.',
]
