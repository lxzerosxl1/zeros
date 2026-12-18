import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Color', 'Color', 'Usa la prop `color` para cambiar el color del chip.'],
  ['Elevated', 'Elevated', 'Con `variant="elevated"` el chip tiene fondo sólido.'],
  ['Outlined', 'Outlined', 'Con `variant="outlined"` el chip muestra solo el borde.'],
  ['Label', 'Label', 'La prop `label` crea chips con esquinas poco redondeadas, como una etiqueta.'],
  ['Closable', 'Closable', 'Los chips con `closable` se pueden cerrar; controla su visibilidad con `v-model`.'],
  ['WithIcon', 'With Icon', 'Agrega un ícono con `prepend-icon` o `append-icon`.'],
  ['WithAvatar', 'With Avatar', 'Usa `pill` y un `VAvatar` con `start` para mostrar una foto o ilustración.'],
  ['Sizes', 'Sizes', 'La prop `size` ofrece tamaños desde `x-small` hasta `x-large`.'],
  ['InSelects', 'In Selects', 'Los selects y combobox pueden mostrar la selección como chips. Prueba agregar tus propias etiquetas.'],
  ['Expandable', 'Expandable', 'Combina el chip con `VMenu` para mostrar más información o acciones.'],
]

export const demos = buildDemos(comps, raws, meta)
