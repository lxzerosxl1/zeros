import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Basic', 'Basic', 'El radio es un botón de opción simple; se agrupa con ZRadioGroup.'],
  ['Colors', 'Colors', 'Usa la prop color con cualquiera de los colores del tema.'],
  ['Inline', 'Inline', 'Con inline los radios se muestran en una fila.'],
  ['Density', 'Density', 'La prop density ajusta el espacio del control: default, comfortable y compact.'],
  ['LabelSlot', 'Label Slot', 'Las etiquetas del grupo y de cada radio pueden definirse con el slot label para usar HTML.'],
  ['Icon', 'Icon', 'Usa false-icon y true-icon para cambiar el ícono de cada estado.'],
  ['Validation', 'Validation', 'Valida con la prop rules; cada regla devuelve true o el mensaje de error.'],
]

export const demos = buildDemos(comps, raws, meta)
