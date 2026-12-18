import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Basic', 'Basic', 'Coloca el elemento que abre el menú en el slot `activator`.'],
  ['Transitions', 'Custom transitions', 'Vuetify incluye 3 transiciones estándar: `scale`, `slide-x` y `slide-y`. Usa la prop `transition` para aplicarlas.'],
  ['Location', 'Location', 'Con la prop `location` posicionas el menú respecto al botón que lo abre.'],
  ['OpenOnHover', 'Open on hover', 'Con la prop `open-on-hover` el menú se abre al pasar el mouse en lugar de hacer clic.'],
  ['Popover', 'Popover', 'Con `:close-on-content-click="false"` el menú no se cierra al hacer clic dentro y funciona como popover; útil cuando tiene varios elementos interactivos.'],
  ['ActivatorTooltip', 'Activator and tooltip', 'Para que un mismo botón abra un menú y muestre un tooltip, combina las props de ambos activadores con `mergeProps`.'],
]

export const demos = buildDemos(comps, raws, meta)
