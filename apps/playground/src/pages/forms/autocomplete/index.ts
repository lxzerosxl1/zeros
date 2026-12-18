import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Basic', 'Basic', 'El autocomplete ofrece búsqueda mientras escribes; útil para listas grandes o datos traídos de una API.'],
  ['Density', 'Density', 'La prop density ajusta el espacio vertical: default, comfortable y compact.'],
  ['Variant', 'Variant', 'Usa las variantes solo, outlined, underlined, filled y plain para cambiar su apariencia.'],
  ['Multiple', 'Multiple', 'Con multiple se pueden seleccionar varias opciones; el valor es un arreglo.'],
  ['Clearable', 'Clearable', 'Con clearable aparece un botón para limpiar la selección.'],
  ['Chips', 'Chips', 'Con chips las opciones seleccionadas se muestran como chips.'],
  ['CustomFilter', 'Custom-Filter', 'Con custom-filter defines tu propia lógica de búsqueda; aquí se filtra por nombre o código de ciudad.'],
  ['Slots', 'Slots', 'Con los slots personalizas los chips y los ítems de la lista; aquí con avatares de iniciales.'],
  ['Async', 'Async items', 'Carga los resultados desde fuera según lo que el usuario escribe (consulta simulada).'],
  ['StateSelector', 'State Selector', 'Combinando slots y transiciones puedes crear un selector que alterna entre lectura y edición.'],
  ['Validation', 'Validation', 'Valida con la prop rules; cada regla devuelve true o el mensaje de error.'],
]

export const demos = buildDemos(comps, raws, meta)
