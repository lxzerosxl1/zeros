import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Radios', 'Custom Radios', 'Radios en forma de tarjeta con título, subtítulo y descripción.'],
  ['Checkboxes', 'Custom Checkboxes', 'Checkboxes en forma de tarjeta; el v-model es un arreglo.'],
  ['RadiosIcon', 'Custom Radios With Icon', 'Si las opciones tienen icon, la tarjeta se centra con el ícono arriba.'],
  ['CheckboxesIcon', 'Custom Checkboxes With Icon', 'La misma tarjeta con ícono, permitiendo varias opciones.'],
  ['RadiosImage', 'Custom Radios With Image', 'Si las opciones tienen image, la imagen llena la tarjeta y la selección se marca con el borde.'],
  ['CheckboxesImage', 'Custom Checkboxes With Image', 'Con imagen y varias opciones; la casilla aparece al pasar el mouse o al marcarla.'],
]

export const demos = buildDemos(comps, raws, meta)
