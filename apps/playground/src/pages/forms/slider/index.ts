import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Basic', 'Basic', 'El slider es una forma visual de elegir un valor numérico.'],
  ['DisabledReadonly', 'Disabled and Readonly', 'No se puede interactuar con un slider deshabilitado o de solo lectura.'],
  ['Colors', 'Colors', 'Cambia los colores con las props color, track-color y thumb-color.'],
  ['Icons', 'Icons', 'Agrega íconos con las props prepend-icon y append-icon.'],
  ['Step', 'Step', 'Con step controlas la precisión del slider y cuánto avanza en cada paso.'],
  ['Validation', 'Validation', 'Valida con la prop rules; cada regla devuelve true o el mensaje de error.'],
  ['MinMax', 'Min and Max', 'Define los valores mínimo y máximo con min y max.'],
  ['Size', 'Size', 'Usa thumb-size, tick-size y track-size para cambiar el tamaño del thumb, las marcas y la pista.'],
  ['Thumb', 'Thumb', 'Con thumb-label muestras el valor al deslizar o siempre; también puedes personalizarlo.'],
  ['Ticks', 'Ticks', 'Las marcas representan valores predefinidos a los que se puede mover el slider.'],
  ['Vertical', 'Vertical', 'Con direction="vertical" el slider se muestra en orientación vertical.'],
  ['AppendTextField', 'Append text field', 'El slider se puede combinar con otros componentes, como un campo de texto.'],
  ['AppendPrepend', 'Append and prepend', 'Usa los slots append y prepend para adaptar el slider a cualquier situación.'],
]

export const demos = buildDemos(comps, raws, meta)
