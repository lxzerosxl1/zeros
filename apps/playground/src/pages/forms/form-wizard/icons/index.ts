import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string, md?: number][] = [
  ['Basic', 'Basic', 'Con `variant="icons"` cada paso muestra un ícono grande de Lucide; el último paso resume los datos.', 12],
  ['Validation', 'Validation', 'El mismo asistente, validando cada paso antes de continuar.', 12],
  ['Vertical', 'Vertical', 'Con `variant="tiles"` y `vertical`, cada paso es un cuadro con su ícono; los completados muestran un check.', 12],
]

export const demos = buildDemos(comps, raws, meta)
