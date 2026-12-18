import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Location', 'Location', 'Usa la prop `location` para indicar en qué lado del elemento aparece el tooltip.'],
  ['Events', 'Events', 'Elige qué abre el tooltip con `open-on-hover`, `open-on-click` y `open-on-focus`.'],
  ['Delay', 'Delay On Hover', 'Con `open-delay` defines cuántos milisegundos esperar antes de mostrar el tooltip.'],
  ['VModel', 'V-Model Support', 'Muestra u oculta el tooltip desde tu código con `v-model`.'],
  ['Transition', 'Transition', 'Usa la prop `transition` para cambiar la animación del tooltip.'],
  ['VariousElements', 'Tooltip on Various Elements', 'Un tooltip puede envolver cualquier elemento: botones, avatares, íconos y más.'],
]

export const demos = buildDemos(comps, raws, meta)
