/** Datos de ejemplo de usuarios (inventados) para las páginas de Apps → User. */
import { reactive } from 'vue'

export type UserRole = 'Administrador' | 'Editor' | 'Autor' | 'Suscriptor' | 'Mantenimiento'
export type UserPlan = 'Básico' | 'Estándar' | 'Empresa' | 'Equipo'
export type UserStatus = 'Activo' | 'Pendiente' | 'Inactivo'

export interface User {
  id: number
  fullName: string
  username: string
  email: string
  company: string
  country: string
  contact: string
  role: UserRole
  plan: UserPlan
  billing: string
  status: UserStatus
  avatar?: string
  language: string
  taxId: string
  tasksDone: number
  projectsDone: number
}

const avatars = Object.values(
  import.meta.glob<string>('@/assets/images/avatars/*.svg', { eager: true, import: 'default' }),
)

export const roleMeta: Record<UserRole, { icon: string; color: string }> = {
  Administrador: { icon: 'shield-check', color: 'error' },
  Editor: { icon: 'pencil', color: 'info' },
  Autor: { icon: 'pen-tool', color: 'warning' },
  Suscriptor: { icon: 'user', color: 'success' },
  Mantenimiento: { icon: 'wrench', color: 'primary' },
}
export const statusColor: Record<UserStatus, string> = { Activo: 'success', Pendiente: 'warning', Inactivo: 'secondary' }

export const roles = Object.keys(roleMeta) as UserRole[]
export const plans: UserPlan[] = ['Básico', 'Estándar', 'Empresa', 'Equipo']
export const statuses: UserStatus[] = ['Activo', 'Pendiente', 'Inactivo']
export const countries = ['Colombia', 'Perú', 'Chile', 'Argentina', 'Ecuador', 'México', 'Bolivia', 'Uruguay']

const firstNames = ['Ana', 'Luis', 'Jorge', 'Camila', 'Andrés', 'Sofía', 'Mateo', 'Valeria', 'Diego', 'Lucía', 'Pedro', 'Daniela', 'Tomás', 'Isabel', 'Martín', 'Carla', 'Felipe', 'Gabriela', 'Hugo', 'Elena', 'Ricardo', 'Paula', 'Sergio', 'Natalia', 'Iván', 'Mónica', 'Julián', 'Renata', 'Óscar', 'Adriana']
const lastNames = ['Torres', 'Ramírez', 'Díaz', 'Rojas', 'Vega', 'Paredes', 'Ríos', 'Cruz', 'Salas', 'Mendoza', 'Castro', 'Herrera', 'Navarro', 'Guzmán', 'Flores', 'Ortiz', 'Silva', 'Romero', 'Molina', 'Suárez']
const companies = ['Andina Tech', 'Grupo Pacífico', 'Nube Sur', 'Datos Claros', 'Constructora Norte', 'Mercado Vivo', 'Ruta Verde', 'Café del Valle']
const languages = ['Español', 'Inglés', 'Portugués']

const plain = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

function build(i: number): User {
  const first = firstNames[i % firstNames.length]!
  const last = lastNames[(i * 7) % lastNames.length]!
  const plan = plans[(i * 3) % plans.length]!
  const prices: Record<UserPlan, string> = { Básico: 'Automático', Estándar: 'Manual', Empresa: 'Automático', Equipo: 'Manual' }
  return {
    id: i + 1,
    fullName: `${first} ${last}`,
    username: plain(`${first[0]}${last}`),
    email: plain(`${first}.${last}@zeros.dev`),
    company: companies[i % companies.length]!,
    country: countries[(i * 5) % countries.length]!,
    contact: `+51 9${String(10000000 + i * 1234567).slice(0, 8)}`,
    role: roles[(i * 2) % roles.length]!,
    plan,
    billing: prices[plan],
    status: statuses[(i * 5) % 7 < 4 ? 0 : (i % 2 ? 1 : 2)]!,
    avatar: i % 4 === 3 ? undefined : avatars[i % avatars.length],
    language: languages[i % languages.length]!,
    taxId: `RUC ${20100000000 + i * 97}`,
    tasksDone: 300 + ((i * 137) % 1200),
    projectsDone: 20 + ((i * 53) % 600),
  }
}

/** Lista reactiva compartida (se puede agregar, editar y eliminar en memoria). */
export const users = reactive<User[]>(Array.from({ length: 48 }, (_, i) => build(i)))

export const initials = (name: string) => name.split(' ').filter(Boolean).slice(0, 2).map(p => p[0]!.toUpperCase()).join('')

export function nextUserId() {
  return Math.max(0, ...users.map(u => u.id)) + 1
}
