import type { RouteLocationRaw } from 'vue-router'
import type { ZAbilityRule } from '../../composables/ability'

export interface ZNavLink {
  title: string
  /** Ruta interna. */
  to?: RouteLocationRaw
  /** Enlace externo (se abre en otra pestaña). Úsalo en lugar de `to`. */
  href?: string
  icon?: string
  badge?: string
  /** Prefijo de ruta que también marca el enlace como activo (p. ej. '/apps/user/view'). */
  match?: string
  /** Se muestra atenuado y no se puede abrir. */
  disabled?: boolean
  /** Permiso necesario para ver el ítem (ver createAbility y filterNavItems). */
  ability?: ZAbilityRule
}

export interface ZNavGroup {
  title: string
  icon?: string
  /** Enlaces o un segundo nivel de grupos (p. ej. Authentication → Login → v1/v2). */
  children: (ZNavLink | ZNavGroup)[]
  ability?: ZAbilityRule
}

export interface ZNavHeading {
  heading: string
  /** Ícono de la sección en el menú horizontal. */
  icon?: string
}

export type ZNavItem = ZNavLink | ZNavGroup | ZNavHeading

export const isHeading = (i: ZNavItem): i is ZNavHeading => 'heading' in i
export const isGroup = (i: ZNavItem): i is ZNavGroup => 'children' in i

/**
 * Quita del menú lo que el usuario no puede ver: ítems con `ability` no permitida,
 * grupos que se quedan vacíos y encabezados sin nada debajo.
 */
export function filterNavItems(items: ZNavItem[], can: (rule: ZAbilityRule) => boolean): ZNavItem[] {
  const keep = <T extends ZNavLink | ZNavGroup>(i: T): T | null => {
    if (i.ability && !can(i.ability)) return null
    if (!isGroup(i)) return i
    const children = i.children.map(keep).filter(Boolean) as (ZNavLink | ZNavGroup)[]
    return children.length ? ({ ...i, children } as T) : null
  }
  const out: ZNavItem[] = []
  for (const i of items) {
    if (isHeading(i)) { out.push(i); continue }
    const k = keep(i)
    if (k) out.push(k)
  }
  // Encabezados seguidos de otro encabezado (o al final) se eliminan
  return out.filter((i, idx) => !isHeading(i) || (out[idx + 1] && !isHeading(out[idx + 1]!)))
}
