import { createAbility } from '@zeros/ui'

/**
 * Permisos de la app de ejemplo.
 * - Administrador: puede todo.
 * - Usuario: solo lo común (no ve Analítica ni Roles y permisos).
 * Los ítems del menú y las rutas sin `ability` son visibles para todos.
 */
export const ability = createAbility({
  roles: {
    admin: [{ action: 'manage', subject: 'all' }],
    user: [{ action: 'read', subject: 'Common' }],
  },
  initial: 'admin',
  storageKey: 'zeros-role',
})

export const roleLabel: Record<string, string> = { admin: 'Administrador', user: 'Usuario' }
