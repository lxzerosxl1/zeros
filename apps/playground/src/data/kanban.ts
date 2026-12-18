import { reactive } from 'vue'
import type { ZKanbanColumn } from '@zeros/ui'
import laptop from '@/assets/images/cards/laptop.svg'
import appScreen from '@/assets/images/cards/app-screen.svg'

const avatars = Object.values(import.meta.glob<string>('@/assets/images/avatars/*.svg', { eager: true, import: 'default' }))

/** Etiquetas disponibles para las tareas. */
export const labels = [
  { name: 'Diseño', color: 'info' },
  { name: 'Frontend', color: 'primary' },
  { name: 'Backend', color: 'secondary' },
  { name: 'Revisión', color: 'warning' },
  { name: 'Urgente', color: 'error' },
  { name: 'Documentación', color: 'success' },
] as const
export const labelColor = (name: string) => labels.find(l => l.name === name)?.color ?? 'secondary'

/** Personas que se pueden asignar. */
export const members = [
  { id: 1, name: 'Lucía Rojas', image: avatars[0] },
  { id: 2, name: 'Mateo Díaz', image: avatars[1] },
  { id: 3, name: 'Valeria Mendoza', image: avatars[2] },
  { id: 4, name: 'Jorge Flores', image: avatars[3] },
  { id: 5, name: 'Sofía Ortiz', image: avatars[4] },
  { id: 6, name: 'Luis Cruz', image: avatars[5] },
]

export interface KanbanTask {
  id: number
  title: string
  labels: string[]
  dueDate: string
  members: number[]
  attachments: number
  comments: number
  image?: string
  description?: string
}

let seq = 100
export const nextTaskId = () => ++seq
let colSeq = 10
export const nextColumnId = () => `col-${++colSeq}`

const task = (t: Omit<KanbanTask, 'id'>): KanbanTask => ({ id: nextTaskId(), ...t })

export const board = reactive<ZKanbanColumn<KanbanTask>[]>([
  {
    id: 'col-1',
    title: 'En progreso',
    items: [
      task({ title: 'Investigar referentes para el nuevo panel', labels: ['Diseño'], dueDate: '2026-12-22', members: [1, 3], attachments: 4, comments: 12 }),
      task({ title: 'Maquetar la pantalla de facturas', labels: ['Frontend', 'Urgente'], dueDate: '2026-12-19', members: [2, 4, 5], attachments: 2, comments: 5, image: laptop }),
    ],
  },
  {
    id: 'col-2',
    title: 'En revisión',
    items: [
      task({ title: 'Revisar la API de pagos', labels: ['Backend', 'Revisión'], dueDate: '2026-12-20', members: [6], attachments: 1, comments: 8 }),
      task({ title: 'Validar textos del onboarding', labels: ['Documentación'], dueDate: '2026-12-28', members: [1, 2], attachments: 0, comments: 3 }),
      task({ title: 'Diseño de la app móvil', labels: ['Diseño', 'Frontend'], dueDate: '2027-01-05', members: [3, 5, 6, 4], attachments: 6, comments: 14, image: appScreen }),
    ],
  },
  {
    id: 'col-3',
    title: 'Terminado',
    items: [
      task({ title: 'Gráficos del dashboard CRM', labels: ['Frontend'], dueDate: '2026-12-10', members: [2, 3], attachments: 3, comments: 9 }),
      task({ title: 'Migrar la base de datos de clientes', labels: ['Backend'], dueDate: '2026-12-08', members: [4], attachments: 5, comments: 2 }),
    ],
  },
])
