import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Basic', 'Basic', 'En su forma más simple, el checkbox alterna entre 2 valores.'],
  ['Density', 'Density', 'La prop density reduce la altura del control: default, comfortable y compact.'],
  ['Colors', 'Colors', 'Usa la prop color con cualquiera de los colores del tema.'],
  ['ModelArray', 'Model as array', 'Varios checkbox pueden compartir el mismo v-model usando un arreglo.'],
  ['Icon', 'Icon', 'Usa true-icon y false-icon para cambiar el ícono del checkbox.'],
  ['Value', 'Checkbox Value', 'Usa true-value y false-value para definir el valor de cada estado.'],
  ['States', 'States', 'El checkbox puede estar activo, inactivo, indeterminado o deshabilitado.'],
  ['LabelSlot', 'Label Slot', 'La etiqueta puede definirse con el slot label para usar contenido HTML.'],
  ['InlineTextField', 'Inline text-field', 'Puedes ubicar el checkbox en línea con otros componentes, como un campo de texto.'],
]

export const demos = buildDemos(comps, raws, meta)
