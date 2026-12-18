import { computed, ref, type Ref } from 'vue'

/**
 * Control de acceso por roles, simple y sin dependencias.
 *
 *   export const ability = createAbility({
 *     roles: {
 *       admin: [{ action: 'manage', subject: 'all' }],
 *       user: [{ action: 'read', subject: 'Common' }],
 *     },
 *     initial: 'user',
 *     storageKey: 'mi-app-rol',
 *   })
 *   ability.can({ action: 'read', subject: 'Analytics' })  // → false para 'user'
 *
 * Comodines: action 'manage' = cualquier acción; subject 'all' = cualquier sujeto.
 * Úsalo también en el menú (`ability` en cada ítem + filterNavItems) y en el router (meta.ability).
 */
export interface ZAbilityRule {
  action: string
  subject: string
}

export interface ZAbility<R extends string> {
  /** Rol actual (reactivo). */
  role: Ref<R>
  roles: R[]
  rules: Readonly<Ref<ZAbilityRule[]>>
  can: (rule: ZAbilityRule) => boolean
  setRole: (r: R) => void
}

export function createAbility<R extends string>(opts: { roles: Record<R, ZAbilityRule[]>; initial: NoInfer<R>; storageKey?: string }): ZAbility<R> {
  const roles = Object.keys(opts.roles) as R[]
  let saved: string | null = null
  try { saved = opts.storageKey ? localStorage.getItem(opts.storageKey) : null } catch { /* sin almacenamiento */ }
  const role = ref((saved && roles.includes(saved as R) ? saved : opts.initial) as R) as Ref<R>
  const rules = computed(() => opts.roles[role.value] ?? [])

  const can = ({ action, subject }: ZAbilityRule) =>
    rules.value.some(r => (r.action === 'manage' || r.action === action) && (r.subject === 'all' || r.subject === subject))

  function setRole(r: R) {
    role.value = r
    try { if (opts.storageKey) localStorage.setItem(opts.storageKey, r) } catch { /* sin almacenamiento */ }
  }
  return { role, roles, rules, can, setRole }
}
