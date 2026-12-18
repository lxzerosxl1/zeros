import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Basic', 'Basic', '`ZDialog` tiene un slot `activator` para el botón que lo abre y el slot por defecto para el contenido. Ideal para políticas o avisos.'],
  ['Persistent', 'Persistent', 'Con la prop `persistent` el diálogo no se cierra al hacer clic fuera ni con Escape.'],
  ['Scrollable', 'Scrollable', 'Con la prop `scrollable` el título y las acciones quedan fijos y solo el contenido hace scroll.'],
  ['Loader', 'Loader', 'Un `VDialog` con una barra de progreso sirve para mostrar una carga personalizada.'],
  ['Nesting', 'Nesting', 'Los diálogos se pueden anidar: puedes abrir uno desde otro.'],
  ['Overflowed', 'Overflowed', 'Si el contenido no cabe en la ventana, todo el diálogo hace scroll dentro del contenedor.'],
  ['Fullscreen', 'Fullscreen', 'Con `fullscreen` el diálogo ocupa toda la pantalla; muy útil en dispositivos móviles.'],
  ['Form', 'Form', 'Un ejemplo sencillo de formulario dentro de un diálogo.'],
]

export const demos = buildDemos(comps, raws, meta)
