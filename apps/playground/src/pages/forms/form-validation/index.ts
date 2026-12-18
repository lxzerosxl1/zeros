import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Simple', 'Simple Form Validation', 'Usa la prop `rules` con los validadores de `@zeros/ui` y valida al enviar con `form.validate()`.'],
  ['MultipleRules', 'Validating Multiple Rules', 'Un campo puede tener varias reglas; se muestra el primer error que encuentre.'],
  ['Types', 'Validation Types', 'Todos los validadores incluidos: obligatorio, rango, entero, expresión regular, letras, largo, contraseña, confirmación, correo y enlace.'],
]

export const demos = buildDemos(comps, raws, meta)
