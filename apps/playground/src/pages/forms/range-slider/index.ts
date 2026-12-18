import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Basic', 'Basic', '`ZRangeSlider` permite elegir un rango con dos controles; `v-model` es un arreglo `[mínimo, máximo]`.'],
  ['Disabled', 'Disabled', 'No se puede interactuar con un slider deshabilitado (`disabled`).'],
  ['Color', 'Color', 'Usa `color` para la parte elegida, `track-color` para el resto y `thumb-color` para los controles.'],
  ['Step', 'Step', 'Con `step` defines de cuánto en cuánto avanza; `show-ticks` muestra las marcas.'],
  ['ThumbLabel', 'Thumb label', 'Con `thumb-label` y su slot puedes mostrar cada valor con tu propio formato.'],
  ['Vertical', 'Vertical', 'Con `direction="vertical"` el slider se muestra en vertical.'],
]

export const demos = buildDemos(comps, raws, meta)
