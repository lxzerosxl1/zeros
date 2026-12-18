import { h, type FunctionalComponent } from 'vue'

/** Círculo relleno con una X calada (para cerrar chips). Diseño propio de Zeros. 24×24, currentColor. */
export const ZCircleXFilled: FunctionalComponent = () =>
  h('svg', { xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 24 24', width: 24, height: 24, class: 'v-icon__svg z-icon__svg--solid', 'aria-hidden': 'true' }, [
    h('path', { d: 'M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20Z M9.53 16.03 L12.00 13.56 L14.47 16.03 L16.03 14.47 L13.56 12.00 L16.03 9.53 L14.47 7.97 L12.00 10.44 L9.53 7.97 L7.97 9.53 L10.44 12.00 L7.97 14.47 Z', fill: 'currentColor', 'fill-rule': 'evenodd' }),
  ])
