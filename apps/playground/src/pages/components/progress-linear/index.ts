import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Color', 'Color', 'Usa las props `color` y `bg-color` para definir los colores.'],
  ['Buffering', 'Buffering', 'El valor principal se controla con `v-model` y el buffer con la prop `buffer-value`.'],
  ['Indeterminate', 'Indeterminate', 'Con la prop `indeterminate` la barra se anima de forma continua; indica un proceso sin duración conocida.'],
  ['Reversed', 'Reversed', 'Con la prop `reverse` la animación va en dirección contraria. También funciona con idiomas RTL.'],
  ['Rounded', 'Rounded', 'Zeros redondea las barras por defecto; con `height` cambias su grosor.'],
  ['Slots', 'Slots', 'Enlaza el valor con `v-model` y muestra contenido dentro de la barra con el slot por defecto. Con `clickable` el usuario puede cambiar el valor.'],
  ['Striped', 'Striped', 'La prop `striped` agrega un fondo a rayas.'],
]

export const demos = buildDemos(comps, raws, meta)
