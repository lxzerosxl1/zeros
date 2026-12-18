import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Basic', 'Basic', '`ZRating` es una forma simple de recoger la opinión de los usuarios.'],
  ['Density', 'Density', 'Controla el espacio entre estrellas con la prop `density`.'],
  ['Colors', 'Colors', 'Elige el color de las estrellas vacías con `color` y el de las elegidas con `active-color`.'],
  ['Size', 'Size', 'Usa los mismos tamaños de `VIcon` (`x-small` a `x-large`) o un número con la prop `size`.'],
  ['Length', 'Length', 'Cambia la cantidad de estrellas con la prop `length`.'],
  ['Clearable', 'Clearable', 'Con `clearable` se puede quitar la calificación haciendo clic en la estrella elegida.'],
  ['Readonly', 'Readonly', 'Para calificaciones que no se deben cambiar, usa `readonly`.'],
  ['Hover', 'Hover', 'Con `hover` las estrellas se iluminan al pasar el mouse.'],
  ['Incremented', 'Incremented', 'Con `half-increments` se pueden elegir medias estrellas (valores como 3,5).'],
  ['ItemSlot', 'Item slot', 'El slot `item` te deja dibujar cada opción como quieras, por ejemplo con caras.'],
]

export const demos = buildDemos(comps, raws, meta)
