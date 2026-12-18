import { useRoute, useRouter } from 'vue-router'
import { isGroup, type ZNavGroup, type ZNavLink } from './types'

/** Saber si un enlace (o un grupo que lo contiene) corresponde a la ruta actual. */
export function useNavActive() {
  const route = useRoute()
  const router = useRouter()
  const isLinkActive = (link: ZNavLink) => {
    if (!link.to) return false
    if (link.match && route.path.startsWith(link.match)) return true
    try { return router.resolve(link.to).path === route.path } catch { return false }
  }
  const groupHasActive = (g: ZNavGroup): boolean => g.children.some(c => (isGroup(c) ? groupHasActive(c) : isLinkActive(c)))
  return { isLinkActive, groupHasActive }
}
