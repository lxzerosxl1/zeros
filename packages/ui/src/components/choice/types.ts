/** Opción de ZCustomRadios / ZCustomCheckboxes. El diseño se elige solo:
 *  - con `image` → tarjeta de imagen
 *  - con `icon`  → tarjeta centrada con ícono
 *  - sin ambos   → tarjeta con título, subtítulo y descripción
 */
export interface ZChoiceItem {
  value: string | number
  title?: string
  subtitle?: string
  desc?: string
  icon?: string
  image?: string
  disabled?: boolean
}

/** Columnas de la grilla por breakpoint (igual que VCol). */
export interface ZChoiceGrid {
  cols?: number | string
  sm?: number | string
  md?: number | string
  lg?: number | string
}

export type ZChoiceLayout = 'default' | 'icon' | 'image'

export const choiceLayout = (items: ZChoiceItem[]): ZChoiceLayout =>
  items.some(i => i.image) ? 'image' : items.some(i => i.icon) ? 'icon' : 'default'
