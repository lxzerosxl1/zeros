import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Basic', 'Basic', 'En su forma más simple, el switch alterna entre 2 valores.'],
  ['Inset', 'Inset', 'Zeros usa el estilo inset por defecto; con :inset="false" vuelves al estilo clásico.'],
  ['Colors', 'Colors', 'Usa la prop color con cualquiera de los colores del tema.'],
  ['ModelArray', 'Model as array', 'Varios switch pueden compartir el mismo v-model usando un arreglo.'],
  ['LabelSlot', 'Label slot', 'La etiqueta puede definirse con el slot label para usar contenido HTML.'],
  ['TrueFalseValue', 'True and False Value', 'Usa true-value y false-value para definir el valor de cada estado.'],
  ['States', 'States', 'El switch puede estar activo, inactivo, deshabilitado o cargando.'],
]

export const demos = buildDemos(comps, raws, meta)
