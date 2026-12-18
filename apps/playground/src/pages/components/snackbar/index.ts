import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Basic', 'Basic', '`VSnackbar` muestra un mensaje rápido al usuario. Permite elegir la posición, el tiempo antes de cerrarse y reaccionar al cierre.'],
  ['WithAction', 'With Action', 'Usa el slot `actions` para agregar botones, como cerrar o deshacer.'],
  ['MultiLine', 'Multi Line', 'Con la prop `multi-line` el snackbar es más alto para mensajes largos.'],
  ['Timeout', 'Timeout', 'La prop `timeout` define cuántos milisegundos espera antes de cerrarse.'],
  ['Vertical', 'Vertical', 'Con la prop `vertical` el contenido y las acciones se apilan.'],
  ['Position', 'Position', 'Usa la prop `location` para cambiar la posición del snackbar.'],
  ['Variants', 'Variants', 'Aplica distintos estilos con `variant` y `color`: tonal, text, outlined, flat y más.'],
  ['Transition', 'Transition', 'Usa la prop `transition` para cambiar la animación de entrada y salida.'],
]

export const demos = buildDemos(comps, raws, meta)
