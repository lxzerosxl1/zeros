import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Basic', 'Basic', 'Con `ZCombobox` el usuario puede elegir de la lista o escribir un valor que no está en ella.'],
  ['Density', 'Density', 'Usa la prop `density` para reducir el alto: `default`, `comfortable` o `compact`.'],
  ['Variant', 'Variant', 'Cambia el estilo con `variant`: `solo`, `outlined`, `underlined`, `filled` o `plain`.'],
  ['Multiple', 'Multiple', 'Con `multiple` se pueden ingresar varios valores; muéstralos como `chips` o personaliza el slot `chip`.'],
  ['NoData', 'No data with chips', 'Usa el slot `no-data` para invitar a crear el valor cuando no existe en la lista.'],
  ['Clearable', 'Clearable', 'La prop `clearable` agrega un botón para limpiar todo.'],
]

export const demos = buildDemos(comps, raws, meta)
