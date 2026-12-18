import { h, type FunctionalComponent } from 'vue'

/**
 * Íconos propios de Zeros para checkbox (diseño original del framework).
 * 24×24, se colorean con currentColor como cualquier ícono de Vuetify.
 */
const svg = (children: ReturnType<typeof h>[]) =>
  h('svg', { xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 24 24', width: 24, height: 24, fill: 'none', class: 'v-icon__svg z-icon__svg--solid', 'aria-hidden': 'true' }, children)

export const ZCheckboxOff: FunctionalComponent = () =>
  svg([h('rect', { x: 4, y: 4, width: 16, height: 16, rx: 4, stroke: 'currentColor', 'stroke-opacity': 0.6, 'stroke-width': 2 })])

export const ZCheckboxOn: FunctionalComponent = () =>
  svg([
    h('rect', { x: 3, y: 3, width: 18, height: 18, rx: 5, fill: 'currentColor' }),
    h('path', { d: 'M8 12.2l2.7 2.7L16 9.6', stroke: '#fff', 'stroke-width': 1.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
  ])

export const ZCheckboxIndeterminate: FunctionalComponent = () =>
  svg([
    h('rect', { x: 3, y: 3, width: 18, height: 18, rx: 5, fill: 'currentColor' }),
    h('path', { d: 'M8.5 12h7', stroke: '#fff', 'stroke-width': 1.6, 'stroke-linecap': 'round' }),
  ])
