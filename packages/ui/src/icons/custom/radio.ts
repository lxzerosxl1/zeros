import { h, type FunctionalComponent } from 'vue'

/** Íconos propios de Zeros para radio (diseño original del framework). 24×24, currentColor. */
const svg = (children: ReturnType<typeof h>[]) =>
  h('svg', { xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 24 24', width: 24, height: 24, fill: 'none', class: 'v-icon__svg z-icon__svg--solid', 'aria-hidden': 'true' }, children)

export const ZRadioOff: FunctionalComponent = () =>
  svg([h('circle', { cx: 12, cy: 12, r: 8, stroke: 'currentColor', 'stroke-opacity': 0.6, 'stroke-width': 2 })])

export const ZRadioOn: FunctionalComponent = () =>
  svg([
    h('circle', { cx: 12, cy: 12, r: 9, fill: 'currentColor' }),
    h('circle', { cx: 12, cy: 12, r: 3.5, fill: '#fff' }),
  ])
