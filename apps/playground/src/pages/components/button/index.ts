import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Colors', 'Colors', 'La prop `color` cambia el color de fondo del botón.'],
  ['Outlined', 'Outlined', 'Con `variant="outlined"` el botón usa el color solo en el borde y el texto.'],
  ['Flat', 'Flat', 'Los botones `flat` mantienen el color de fondo pero no tienen sombra.'],
  ['Rounded', 'Rounded', 'Usa la prop `rounded` para controlar el radio del borde del botón.'],
  ['Text', 'Text', 'Con `variant="text"` el botón no tiene sombra ni fondo.'],
  ['Plain', 'Plain', 'Con `variant="plain"` el botón tiene menor opacidad y reacciona al pasar el mouse o al recibir el foco.'],
  ['Tonal', 'Tonal', 'Con `variant="tonal"` el botón tiene un fondo suave de su color.'],
  ['Icon', 'Icon', 'Agrega íconos con `prepend-icon`, `append-icon` o dentro del botón para reforzar la acción.'],
  ['IconOnly', 'Icon Only', 'La prop `icon` crea un botón redondo que solo muestra un ícono.'],
  ['Sizing', 'Sizing', 'La prop `size` ofrece varios tamaños para distintos escenarios.'],
  ['Block', 'Block', 'La prop `block` hace que el botón ocupe todo el ancho disponible.'],
  ['Loaders', 'Loaders', 'Con la prop `loading` indicas que hay un proceso en curso. Por defecto se muestra un `VProgressCircular`, pero puedes personalizarlo con el slot `loader`.'],
  ['Router', 'Router', 'Usa la prop `to` para navegar con vue-router.'],
  ['Link', 'Link', 'Con `href` el botón funciona como un enlace; con `target="_blank"` se abre en otra pestaña.'],
  ['Group', 'Group', 'Agrupa botones con `VBtnToggle` y la clase `z-btn-toggle` para crear un selector de opciones.'],
]

export const demos = buildDemos(comps, raws, meta)
