import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string, md?: number][] = [
  ['Basic', 'Basic', '`VTabs` sirve para mostrar el contenido por secciones; combínalo con `VWindow` para el contenido de cada pestaña.'],
  ['BasicPill', 'Basic Pill', 'Agrega la clase `z-tabs-pill` a `VTabs` para pestañas tipo píldora.'],
  ['Stacked', 'Stacked', 'Con la prop `stacked` cada pestaña muestra un ícono encima del texto.'],
  ['Vertical', 'Vertical', 'Con `direction="vertical"` las pestañas se apilan verticalmente.'],
  ['VerticalPill', 'Vertical Pill', 'La clase `z-tabs-pill` también funciona con pestañas verticales.'],
  ['Alignment', 'Alignment', 'Usa la prop `align-tabs` para alinear las pestañas al inicio, al centro o al final.'],
  ['Pagination', 'Pagination', 'Si las pestañas no caben, con `show-arrows` aparecen flechas para desplazarlas.'],
  ['CustomIcons', 'Custom Icons', 'Las props `prev-icon` y `next-icon` cambian los íconos de las flechas.'],
  ['Fixed', 'Fixed', 'Con `fixed-tabs` las pestañas ocupan todo el espacio disponible hasta un ancho máximo de 300px.', 12],
  ['Grow', 'Grow', 'Con `grow` las pestañas ocupan todo el espacio disponible, sin límite.', 12],
  ['Programmatic', 'Programmatic Navigation', 'Cambia de pestaña desde tu código modificando el `v-model`.'],
  ['Dynamic', 'Dynamic', 'Las pestañas se pueden agregar y quitar dinámicamente; `VTabs` reacciona a los cambios.'],
]

export const demos = buildDemos(comps, raws, meta)
