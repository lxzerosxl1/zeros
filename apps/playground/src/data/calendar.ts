import { reactive } from 'vue'

const avatars = Object.values(import.meta.glob<string>('@/assets/images/avatars/*.svg', { eager: true, import: 'default' }))

/** Calendarios (categorías) con su color del tema. */
export const calendars = [
  { name: 'Personal', color: 'error' },
  { name: 'Trabajo', color: 'primary' },
  { name: 'Familia', color: 'warning' },
  { name: 'Feriado', color: 'success' },
  { name: 'Otros', color: 'info' },
] as const
export type CalendarName = typeof calendars[number]['name']
export const calendarColor = (name: string) => calendars.find(c => c.name === name)?.color ?? 'primary'

export const guests = [
  { id: 1, name: 'Lucía Rojas', image: avatars[0] },
  { id: 2, name: 'Mateo Díaz', image: avatars[1] },
  { id: 3, name: 'Valeria Mendoza', image: avatars[2] },
  { id: 4, name: 'Jorge Flores', image: avatars[3] },
  { id: 5, name: 'Sofía Ortiz', image: avatars[4] },
  { id: 6, name: 'Luis Cruz', image: avatars[5] },
]

export interface CalendarEvent {
  id: string
  title: string
  calendar: CalendarName
  /** 'YYYY-MM-DD' (todo el día) o 'YYYY-MM-DD HH:mm'. */
  start: string
  end: string
  allDay: boolean
  url: string
  guests: number[]
  location: string
  description: string
}

const pad = (n: number) => String(n).padStart(2, '0')
/** Fecha relativa al día de hoy, para que el demo siempre tenga eventos visibles. */
export function rel(days: number, time?: string) {
  const d = new Date()
  d.setDate(d.getDate() + days)
  const date = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
  return time ? `${date} ${time}` : date
}
export function toLocal(d: Date, withTime: boolean) {
  const date = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
  return withTime ? `${date} ${pad(d.getHours())}:${pad(d.getMinutes())}` : date
}

let seq = 0
export const nextEventId = () => `ev-${++seq}`
const ev = (e: Partial<CalendarEvent> & Pick<CalendarEvent, 'title' | 'calendar' | 'start'>): CalendarEvent => ({
  id: nextEventId(), end: e.start, allDay: !e.start.includes(' '), url: '', guests: [], location: '', description: '', ...e,
})

export const events = reactive<CalendarEvent[]>([
  ev({ title: 'Reunión de planificación', calendar: 'Trabajo', start: rel(0, '09:00'), end: rel(0, '10:30'), guests: [1, 2, 3], location: 'Sala 2' }),
  ev({ title: 'Almuerzo con Sofía', calendar: 'Personal', start: rel(0, '13:00'), end: rel(0, '14:00'), guests: [5] }),
  ev({ title: 'Revisión de diseño', calendar: 'Trabajo', start: rel(1, '15:00'), end: rel(1, '16:00'), guests: [3, 4] }),
  ev({ title: 'Cumpleaños de mamá', calendar: 'Familia', start: rel(3) }),
  ev({ title: 'Viaje a Cusco', calendar: 'Personal', start: rel(5), end: rel(8), location: 'Cusco' }),
  ev({ title: 'Entrega del sprint', calendar: 'Trabajo', start: rel(-2, '17:00'), end: rel(-2, '18:00') }),
  ev({ title: 'Clase de yoga', calendar: 'Otros', start: rel(-4, '07:00'), end: rel(-4, '08:00') }),
  ev({ title: 'Día libre', calendar: 'Feriado', start: rel(8) }),
  ev({ title: 'Cena familiar', calendar: 'Familia', start: rel(-6, '20:00'), end: rel(-6, '22:00') }),
  ev({ title: 'Demo con el cliente', calendar: 'Trabajo', start: rel(10, '11:00'), end: rel(10, '12:00'), url: 'https://zeros.dev/demo' }),
  ev({ title: 'Dentista', calendar: 'Personal', start: rel(-9, '10:00'), end: rel(-9, '11:00') }),
  ev({ title: 'Taller de fotografía', calendar: 'Otros', start: rel(13) }),
  ev({ title: 'Retro del equipo', calendar: 'Trabajo', start: rel(-12, '16:00'), end: rel(-12, '17:00') }),
])
