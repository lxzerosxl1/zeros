import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Basic', 'Basic', '`VTable` da estilo a una tabla HTML normal: tú escribes `thead`, `tbody` y las filas.'],
  ['Theme', 'Theme', 'Usa la prop `theme` para mostrar la tabla con el tema oscuro (o cualquier otro).'],
  ['Density', 'Density', 'Con `density="compact"` las filas ocupan menos alto.'],
  ['Height', 'Height', 'Con la prop `height` la tabla tiene un alto fijo y se desplaza por dentro.'],
  ['FixedHeader', 'Fixed Header', 'Con `fixed-header` (junto a `height`) los encabezados quedan fijos al desplazarte.'],
]

export const demos = buildDemos(comps, raws, meta)
