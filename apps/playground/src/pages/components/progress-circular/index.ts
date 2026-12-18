import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Color', 'Color', 'Cambia el color de `VProgressCircular` con la prop `color`; `model-value` indica el avance (0 a 100).'],
  ['Indeterminate', 'Indeterminate', 'Con la prop `indeterminate` el círculo gira sin parar: úsalo cuando no sabes cuánto falta.'],
  ['Rotate', 'Rotate', 'La prop `rotate` cambia el punto donde empieza el círculo (en grados).'],
  ['Size', 'Size', 'Con `size` y `width` cambias el tamaño y el grosor; el contenido del slot va en el centro.'],
]

export const demos = buildDemos(comps, raws, meta)
