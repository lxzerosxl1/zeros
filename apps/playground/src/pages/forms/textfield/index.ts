import type { Component } from 'vue'
import { buildDemos } from '@/utils'

// Cada demo es un SFC real; su código fuente (?raw) es lo que muestra el botón </>.
const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Basic', 'Basic', 'Los campos de texto se usan para capturar información ingresada por el usuario.'],
  ['Density', 'Density', 'La prop density reduce la altura del campo en 3 niveles: default, comfortable y compact.'],
  ['Variant', 'Variant', 'Usa las variantes solo, filled, outlined, plain y underlined para cambiar el estilo del campo.'],
  ['State', 'State', 'Los campos pueden estar deshabilitados (disabled) o en solo lectura (readonly).'],
  ['Counter', 'Counter', 'Usa la prop counter para informar al usuario el límite de caracteres.'],
  ['Clearable', 'Clearable', 'Con clearable aparece un botón para limpiar; puedes cambiar su ícono con clear-icon.'],
  ['CustomColors', 'Custom Colors', 'Usa la prop color para cambiar el color del borde y la etiqueta al enfocar.'],
  ['Icons', 'Icons', 'Agrega íconos con prepend-icon, append-icon, prepend-inner-icon y append-inner-icon.'],
  ['PrefixSuffix', 'Prefixes and suffixes', 'prefix y suffix agregan texto fijo, no editable, antes o después del valor.'],
  ['SingleLine', 'Single line', 'Con single-line la etiqueta no flota al enfocar ni al tener datos.'],
  ['Validation', 'Validation', 'Valida con la prop rules usando los validadores incluidos en @zeros/ui.'],
  ['IconEvents', 'Icon events', 'click:prepend, click:append, click:append-inner y click:clear se emiten al hacer clic en cada ícono.'],
  ['LabelSlot', 'Label Slot', 'La etiqueta puede definirse con el slot label para usar contenido HTML.'],
  ['Password', 'Password input', 'Un campo de tipo password con un ícono que alterna la visibilidad.'],
  ['IconSlots', 'Icon slots', 'En lugar de props de íconos puedes usar slots para extender el campo.'],
]

export const demos = buildDemos(comps, raws, meta)
