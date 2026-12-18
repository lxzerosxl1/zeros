import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Basic', 'Basic', 'El file input se usa para seleccionar archivos.'],
  ['Density', 'Density', 'La prop density reduce la altura del campo: default, comfortable y compact.'],
  ['Variant', 'Variant', 'Usa las variantes solo, filled, outlined, plain y underlined para cambiar su apariencia.'],
  ['Accept', 'Accept', 'Con accept limitas los tipos de archivo que se pueden elegir.'],
  ['Chips', 'Chips', 'Con chips el archivo seleccionado se muestra como chip.'],
  ['Counter', 'Counter', 'Con show-size y counter se muestra debajo la cantidad de archivos y su tamaño total.'],
  ['Multiple', 'Multiple', 'Con multiple se pueden elegir varios archivos a la vez.'],
  ['PrependIcon', 'Prepend icon', 'El ícono de la izquierda se puede cambiar con prepend-icon.'],
  ['ShowSize', 'Show size', 'Con show-size se muestra el tamaño del archivo seleccionado.'],
  ['Validation', 'Validation', 'Con la prop rules defines tus propias validaciones (aquí, tamaño máximo).'],
  ['SelectionSlot', 'Selection slot', 'Con el slot selection personalizas cómo se muestran los archivos elegidos.'],
  ['Loading', 'Loading', 'La prop loading muestra una barra de progreso lineal.'],
]

export const demos = buildDemos(comps, raws, meta)
