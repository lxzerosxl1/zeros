import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Basic', 'Basic Timeline', '`VTimeline` con `side="end"` y `density="compact"`: cada `VTimelineItem` puede llevar archivos, personas o avatares.'],
  ['Outlined', 'Outlined Timeline', 'Puntos con borde: usa el slot `icon` con la clase `z-dot-ring` y el color que quieras.'],
]

export const demos = buildDemos(comps, raws, meta)
