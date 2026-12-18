import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Basic', 'Basic Editor', '`ZEditor` (basado en TipTap) con la barra básica: negrita, subrayado, cursiva, tachado y alineación. El `v-model` es HTML.'],
  ['Custom', 'Custom Editor', 'Con `toolbar="full"` se agregan títulos, listas, cita, código, línea, quitar formato y deshacer/rehacer.'],
]

export const demos = buildDemos(comps, raws, meta)
