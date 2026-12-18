import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string, md?: number][] = [
  ['Basic', 'Basic', 'Asistente con pasos numerados (`ZStepper`) y `VWindow`; se puede saltar a cualquier paso.', 12],
  ['Validation', 'Validation', 'Cada paso tiene su `VForm`: no se avanza hasta que el paso actual sea válido.', 12],
  ['Vertical', 'Vertical', 'Con la prop `vertical` los pasos se muestran en una columna lateral.', 12],
]

export const demos = buildDemos(comps, raws, meta)
