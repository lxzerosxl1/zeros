import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string, md?: number][] = [
  ['HorizontalForm', 'Horizontal Form', 'Etiquetas a la izquierda y campos a la derecha con `VCol md="3"` y `md="9"`; en móvil se apilan.'],
  ['HorizontalFormIcons', 'Horizontal Form with Icons', 'Igual que el anterior, con íconos dentro de los campos usando `prepend-inner-icon`.'],
  ['VerticalForm', 'Vertical Form', 'Un campo por fila con su `label`.'],
  ['VerticalFormIcons', 'Vertical Form with Icons', 'El formulario vertical con íconos en cada campo.'],
  ['MultipleColumn', 'Multiple Column', 'Dos columnas en pantallas medianas (`md="6"`) y una en móvil.', 12],
  ['FormHint', 'Form Hint', 'Usa `hint` para dar una ayuda bajo el campo; con `persistent-hint` queda siempre visible.'],
  ['FormValidation', 'Form Validation', 'Valida con `rules`; `validate()`, `reset()` y `resetValidation()` controlan el formulario.'],
  ['FormTabs', 'Form with Tabs', 'Divide un formulario largo en pestañas con `VTabs` y `VWindow`.', 12],
  ['StickyActionBar', 'Sticky Action Bar', 'La barra con los botones queda fija arriba mientras te desplazas por el formulario.', 12],
]

export const demos = buildDemos(comps, raws, meta)
