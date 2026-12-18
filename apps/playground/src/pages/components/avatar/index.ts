import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Colors', 'Colors', 'Usa la prop `color` para cambiar el color de fondo del avatar.'],
  ['Tonal', 'Tonal', 'Usa `variant="tonal"` para crear avatares con fondo suave.'],
  ['Sizes', 'Sizes', 'La prop `size` cambia el alto y ancho del avatar.'],
  ['Icons', 'Icons', 'Usa la prop `icon` para mostrar un ícono dentro del avatar.'],
  ['Rounded', 'Rounded', 'La prop `rounded` cambia el radio del borde del avatar.'],
  ['Images', 'Images', 'Usa la prop `image` para mostrar una imagen en el avatar.'],
  ['Group', 'Group', 'Usa `ZAvatarGroup` para superponer avatares; con `max` muestra un contador con el resto.'],
]

export const demos = buildDemos(comps, raws, meta)
