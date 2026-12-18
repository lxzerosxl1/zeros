/** Datos de ejemplo para Roles y Permisos (inventados). */
import { reactive } from 'vue'

export const modules = [
  'Gestión de usuarios',
  'Gestión de contenido',
  'Gestión de reclamos',
  'Gestión de base de datos',
  'Gestión financiera',
  'Reportes',
  'Control de API',
  'Gestión de repositorios',
  'Planillas',
] as const

export type Access = { read: boolean; write: boolean; create: boolean }
export interface Role {
  id: number
  name: string
  users: number
  permissions: Record<string, Access>
}

const full = (on: boolean): Record<string, Access> =>
  Object.fromEntries(modules.map(m => [m, { read: on, write: on, create: on }]))

function partial(seed: number): Record<string, Access> {
  return Object.fromEntries(modules.map((m, i) => [m, { read: true, write: (i + seed) % 2 === 0, create: (i + seed) % 3 === 0 }]))
}

export const rolesList = reactive<Role[]>([
  { id: 1, name: 'Administrador', users: 4, permissions: full(true) },
  { id: 2, name: 'Gerente', users: 7, permissions: partial(1) },
  { id: 3, name: 'Usuarios', users: 5, permissions: partial(2) },
  { id: 4, name: 'Soporte', users: 6, permissions: partial(3) },
  { id: 5, name: 'Usuario restringido', users: 10, permissions: full(false) },
])

export const emptyPermissions = () => full(false)

export interface Permission {
  id: number
  name: string
  assignedTo: string[]
  createdAt: string
}

export const permissionColors: Record<string, string> = {
  Administrador: 'primary',
  Gerente: 'warning',
  Usuarios: 'success',
  Soporte: 'info',
  'Usuario restringido': 'error',
}

export const permissionsList = reactive<Permission[]>([
  { id: 1, name: 'Gestión', assignedTo: ['Administrador'], createdAt: '14 abr 2026, 8:43 p. m.' },
  { id: 2, name: 'Administrar facturación y roles', assignedTo: ['Administrador'], createdAt: '16 sep 2026, 5:20 p. m.' },
  { id: 3, name: 'Agregar y quitar usuarios', assignedTo: ['Administrador', 'Gerente'], createdAt: '14 oct 2026, 10:20 a. m.' },
  { id: 4, name: 'Ver proyecto', assignedTo: ['Administrador', 'Gerente', 'Usuarios', 'Soporte'], createdAt: '14 oct 2026, 10:20 a. m.' },
  { id: 5, name: 'Gestionar planes de pago', assignedTo: ['Administrador', 'Gerente'], createdAt: '23 ago 2026, 2:00 p. m.' },
  { id: 6, name: 'Ver reportes', assignedTo: ['Administrador', 'Gerente', 'Soporte'], createdAt: '1 jul 2026, 9:15 a. m.' },
  { id: 7, name: 'Gestionar tickets de soporte', assignedTo: ['Administrador', 'Soporte'], createdAt: '19 jun 2026, 11:30 a. m.' },
  { id: 8, name: 'Acceso a la API', assignedTo: ['Administrador'], createdAt: '3 may 2026, 4:45 p. m.' },
  { id: 9, name: 'Solo lectura', assignedTo: ['Usuario restringido'], createdAt: '12 mar 2026, 7:05 a. m.' },
  { id: 10, name: 'Exportar datos', assignedTo: ['Administrador', 'Gerente', 'Usuarios'], createdAt: '28 feb 2026, 6:40 p. m.' },
])
