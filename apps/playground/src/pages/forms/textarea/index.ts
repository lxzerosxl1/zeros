import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Basic', 'Basic', 'El textarea es un campo de texto de varias líneas, útil para textos largos.'],
  ['AutoGrow', 'Auto Grow', 'Con auto-grow el textarea crece automáticamente cuando el texto supera su tamaño.'],
  ['Variant', 'Variant', 'Usa las variantes filled, plain, outlined, solo y underlined para cambiar su apariencia.'],
  ['States', 'States', 'Usa disabled y readonly para cambiar el estado del textarea.'],
  ['BrowserAutocomplete', 'Browser autocomplete', 'La prop autocomplete permite que el navegador sugiera lo que el usuario va a escribir.'],
  ['Clearable', 'Clearable', 'Con clearable aparece un botón para borrar el texto; puedes cambiar su ícono con clear-icon.'],
  ['Counter', 'Counter', 'La prop counter informa al usuario cuántos caracteres lleva.'],
  ['Icons', 'Icons', 'append-icon, prepend-icon, append-inner-icon y prepend-inner-icon dan contexto al textarea.'],
  ['Rows', 'Rows', 'rows define cuántas filas tiene; combinado con row-height ajustas la altura de cada fila.'],
  ['NoResize', 'No resize', 'Con no-resize el textarea mantiene su tamaño sin importar el contenido.'],
  ['Validation', 'Validation', 'Valida con la prop rules; cada regla devuelve true o el mensaje de error.'],
]

export const demos = buildDemos(comps, raws, meta)
