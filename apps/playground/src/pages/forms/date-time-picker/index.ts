import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Basic', 'Basic', 'Selector de fecha básico; el v-model guarda la fecha como texto (Y-m-d).'],
  ['Time', 'Time Picker', 'Solo hora: enableTime + noCalendar.'],
  ['DateTime', 'Date and Time', 'Fecha y hora en el mismo selector.'],
  ['Multiple', 'Multiple Dates', 'Con mode: multiple se pueden elegir varias fechas.'],
  ['Range', 'Range', 'Con mode: range se elige un rango de fechas.'],
  ['HumanFriendly', 'Human Friendly', 'Muestra la fecha en un formato legible (altFormat) y guarda el formato técnico (dateFormat).'],
  ['DisabledRange', 'Disabled Range', 'Con disable bloqueas fechas o rangos de fechas.'],
  ['Inline', 'Inline', 'Con inline el calendario se muestra siempre, debajo del campo.'],
]

export const demos = buildDemos(comps, raws, meta)
