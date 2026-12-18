import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Style', 'Style', 'Combina props como `bordered`, `dot`, `inline` y `rounded` para darle estilo al badge.'],
  ['Color', 'Color', 'Usa la prop `color` para cambiar el fondo del badge.'],
  ['Position', 'Position', 'La prop `location` cambia la posición: `top end`, `bottom end`, `bottom start` y `top start`.'],
  ['Icon', 'Icon', 'Usa la prop `icon` o el slot `badge` para mostrar un ícono.'],
  ['AvatarStatus', 'Avatar Status', 'Un badge con `dot` y `bordered` sirve como indicador de estado de un avatar.'],
  ['Dynamic', 'Dynamic notifications', 'Enlaza el contenido y la visibilidad del badge con tu estado para crear un sistema de notificaciones.'],
  ['ShowOnHover', 'Show on hover', 'Controla la visibilidad con `model-value`; por ejemplo, para mostrar el badge al pasar el mouse.'],
  ['Tabs', 'Tabs', 'Los badges ayudan a comunicar información en distintos lugares, como las pestañas.'],
  ['MaxValue', 'Maximum Value', 'Usa la prop `max` para limitar el número que muestra el badge.'],
  ['Tonal', 'Tonal', 'Con la prop `tonal` de `ZBadge` el badge usa un fondo suave de su color.'],
]

export const demos = buildDemos(comps, raws, meta)
