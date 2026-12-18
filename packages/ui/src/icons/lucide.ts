import { ZCircleXFilled } from './custom/close'
import { h, type Component, type FunctionalComponent } from 'vue'
import type { IconAliases, IconProps, IconSet } from 'vuetify'
import {
  icons,
  ArrowDown, ArrowUp, Calendar, Check, ChevronDown, ChevronLeft, ChevronRight, ChevronUp,
  ChevronFirst, ChevronLast, Circle, CircleCheck, CircleX, Ellipsis, Paperclip,
  GripVertical, Info, LoaderCircle, Menu, Minus, Pencil, Pipette, Plus,  Star, StarHalf, TriangleExclamationPoint, Upload, X,
} from '@lucide/vue'
import { ZCheckboxIndeterminate, ZCheckboxOff, ZCheckboxOn } from './custom/checkbox'
import { ZRadioOff, ZRadioOn } from './custom/radio'
import { ZBold } from './custom/text'

const registry = icons as unknown as Record<string, Component>

/** Íconos propios que faltan en Lucide; se usan por nombre igual que los demás: <VIcon icon="bold" /> */
const extra: Record<string, Component> = { Bold: ZBold }

/** 'map-pin' | 'MapPin' | 'lucide:map-pin' -> componente Lucide */
export function resolveLucide(name: string): Component | undefined {
  const clean = name.replace(/^lucide[:-]/, '')
  const pascal = clean.replace(/(^|[-_ ])([a-z0-9])/g, (_, __, c: string) => c.toUpperCase())
  return extra[pascal] ?? registry[pascal] ?? registry[clean]
}

/** 'ArrowDownAZ' -> 'arrow-down-a-z' (resolveLucide lo convierte de vuelta). */
const toKebab = (pascal: string) => pascal.replace(/(?!^)([A-Z])/g, '-$1').toLowerCase()

let names: string[] | undefined
/** Todos los nombres de íconos disponibles (Lucide + propios), en kebab-case y orden alfabético. */
export function lucideIconNames(): string[] {
  if (!names) {
    const seen = new Set<Component>()
    const list: string[] = []
    for (const [key, comp] of Object.entries({ ...registry, ...extra })) {
      if (!/^[A-Z]/.test(key) || key.endsWith('Icon') || key.startsWith('Lucide') || seen.has(comp)) continue
      const name = toKebab(key)
      if (resolveLucide(name) !== comp) continue // solo nombres que realmente funcionan en <VIcon>
      seen.add(comp)
      list.push(name)
    }
    names = list.sort()
  }
  return names
}

const LucideIconComponent = (props: IconProps) => {
  const icon = typeof props.icon === 'string' ? resolveLucide(props.icon) : (props.icon as Component)
  if (!icon && import.meta.env?.DEV) console.warn(`[zeros] Icono Lucide no encontrado: "${String(props.icon)}"`)
  return h(props.tag, { class: 'z-icon' }, icon ? [h(icon, { class: 'v-icon__svg z-icon__svg', 'stroke-width': 2, 'aria-hidden': 'true' })] : [])
}

/** Set de íconos para Vuetify: <VIcon icon="map-pin" /> */
export const lucide: IconSet = { component: LucideIconComponent as IconSet['component'] }

/** Envuelve un ícono Lucide para que respete el tamaño de VIcon. `filled` lo rellena (estrellas llenas). */
const sized = (icon: Component, filled = false): FunctionalComponent => () =>
  h(icon, {
    class: filled ? 'v-icon__svg z-icon__svg--filled' : 'v-icon__svg z-icon__svg',
    'stroke-width': 2,
    'aria-hidden': 'true',
  })

/** Íconos internos de Vuetify ($clear, $expand, $checkboxOn...) mapeados a Lucide. */
const raw: Record<string, Component> = {
  collapse: ChevronUp,
  complete: Check,
  cancel: CircleX,
  close: X,
  delete: ZCircleXFilled,
  clear: CircleX,
  success: CircleCheck,
  info: Info,
  warning: TriangleExclamationPoint,
  error: CircleX,
  prev: ChevronLeft,
  next: ChevronRight,
  checkboxOn: ZCheckboxOn,
  checkboxOff: ZCheckboxOff,
  checkboxIndeterminate: ZCheckboxIndeterminate,
  delimiter: Circle,
  sortAsc: ArrowUp,
  sortDesc: ArrowDown,
  expand: ChevronDown,
  menu: Menu,
  subgroup: ChevronDown,
  dropdown: ChevronDown,
  radioOn: ZRadioOn,
  radioOff: ZRadioOff,
  edit: Pencil,
  ratingEmpty: Star,
  loading: LoaderCircle,
  first: ChevronFirst,
  last: ChevronLast,
  unfold: GripVertical,
  file: Paperclip,
  plus: Plus,
  minus: Minus,
  calendar: Calendar,
  treeviewCollapse: ChevronDown,
  treeviewExpand: ChevronRight,
  eyeDropper: Pipette,
  upload: Upload,
  color: Pipette,
  command: Ellipsis,
}

// Íconos propios del framework (ya vienen con su tamaño y estilo)
const custom = new Set<Component>([ZCheckboxOn, ZCheckboxOff, ZCheckboxIndeterminate, ZRadioOn, ZRadioOff, ZCircleXFilled])

export const aliases: IconAliases = {
  ...Object.fromEntries(Object.entries(raw).map(([k, icon]) => [k, custom.has(icon) ? icon : sized(icon)])),
  ratingFull: sized(Star, true),
  ratingHalf: sized(StarHalf, true),
} as unknown as IconAliases
