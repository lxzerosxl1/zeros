/**
 * Carrusel de Zeros en un punto de entrada aparte:
 *   import { ZSwiper, ZSwiperSlide } from '@zeros/ui/swiper'
 * Así Swiper solo se descarga en las páginas que lo usan.
 */
export { default as ZSwiper } from './components/ZSwiper.vue'
export { default as ZSwiperSlide } from './components/ZSwiperSlide.vue'
export type { Swiper, SwiperOptions } from 'swiper/types'
