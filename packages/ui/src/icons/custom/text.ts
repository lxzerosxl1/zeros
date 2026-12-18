import { h, type FunctionalComponent } from 'vue'

/** Íconos de texto que no trae Lucide. Diseño propio de Zeros, en el mismo estilo de trazo (24×24, currentColor). */
const stroke = (paths: string[]): FunctionalComponent => (_, { attrs }) =>
  h('svg', {
    xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 24 24', width: 24, height: 24, fill: 'none',
    stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...attrs,
  }, paths.map(d => h('path', { d })))

/** Negrita: una "B" de dos lóbulos. */
export const ZBold = stroke(['M7 5h6a3.5 3.5 0 0 1 0 7H7z', 'M7 12h7a3.5 3.5 0 0 1 0 7H7z'])
