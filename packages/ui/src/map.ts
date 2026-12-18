/**
 * Mapa de Zeros, en un punto de entrada aparte:
 *   import { ZMap } from '@zeros/ui/map'
 * Así Leaflet solo se descarga en las páginas que usan el mapa.
 */
export { default as ZMap } from './components/ZMap.vue'
export type { ZMapMarker, ZMapRoute } from './components/ZMap.vue'
