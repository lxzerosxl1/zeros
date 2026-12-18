import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Basic', 'Basic', 'El select permite elegir una opción de una lista.'],
  ['Density', 'Density', 'La prop density reduce la altura del campo y de los ítems de la lista.'],
  ['Variant', 'Variant', 'Usa las variantes filled, outlined, solo, underlined y plain para cambiar su apariencia.'],
  ['CustomTextValue', 'Custom text and value', 'Con item-title e item-value eliges qué propiedades del objeto se muestran y se guardan; con return-object el v-model recibe el objeto completo.'],
  ['Icons', 'Icons', 'Agrega un ícono antes o después del campo con prepend-icon o append-icon.'],
  ['Chips', 'Chips', 'Con chips las opciones seleccionadas se muestran como chips.'],
  ['MenuProps', 'Menu Props', 'Con menu-props pasas props directamente al menú desplegable (por ejemplo, su transición).'],
  ['Multiple', 'Multiple', 'Con multiple se pueden seleccionar varias opciones.'],
  ['SelectionSlot', 'Selection slot', 'El slot selection personaliza cómo se muestran los valores seleccionados en el campo.'],
]

export const demos = buildDemos(comps, raws, meta)
