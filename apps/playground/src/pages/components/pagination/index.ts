import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Basic', 'Basic', '`VPagination` sirve para dividir conjuntos largos de datos en páginas.'],
  ['Outline', 'Outline', 'Con `variant="outlined"` los botones de página tienen borde.'],
  ['Circle', 'Circle', 'Con `rounded="circle"` los botones de página son circulares.'],
  ['OutlineCircle', 'Outline Circle', 'Combina `variant="outlined"` y `rounded="circle"` para botones circulares con borde.'],
  ['Disabled', 'Disabled', 'Desactiva toda la paginación con la prop `disabled`.'],
  ['Icons', 'Icons', 'Personaliza los íconos de anterior y siguiente con `prev-icon` y `next-icon`.'],
  ['Length', 'Length', 'La prop `length` define cuántas páginas hay; si no caben, la lista se acorta con puntos suspensivos.'],
  ['TotalVisible', 'Total visible', 'Con `total-visible` fijas cuántos botones de página se muestran como máximo.'],
  ['Color', 'Color', 'Usa `active-color` para cambiar el color de la página activa.'],
  ['Size', 'Size', 'La prop `size` cambia el tamaño: `x-small`, `small`, `default`, `large` y `x-large`.'],
]

export const demos = buildDemos(comps, raws, meta)
