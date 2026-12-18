import type { Component } from 'vue'
import { buildDemos } from '@/utils'

const comps = import.meta.glob<Component>('./demos/*.vue', { eager: true, import: 'default' })
const raws = import.meta.glob<string>('./demos/*.vue', { eager: true, query: '?raw', import: 'default' })

const meta: [file: string, title: string, desc: string][] = [
  ['Basic', 'Basic', '`ZSwiper` con `ZSwiperSlide`: desliza con el mouse, el dedo o el teclado.'],
  ['Navigation', 'Navigation', 'Con `navigation` aparecen flechas (íconos Lucide) para avanzar y retroceder.'],
  ['Pagination', 'Pagination', 'Con `pagination` se muestran puntos para ir a cada diapositiva.'],
  ['Progress', 'Progress', 'Con `pagination="progressbar"` la paginación es una barra de progreso.'],
  ['MultipleSlides', 'Multiple Slides Per View', 'Muestra varias a la vez con `slidesPerView` y `spaceBetween`.'],
  ['Grid', 'Grid', 'Organiza las diapositivas en filas con la opción `grid`.'],
  ['CenteredOption1', 'Centered Slides Option 1', 'Con `centeredSlides` y `slidesPerView: \'auto\'` la activa queda al centro; puedes marcarla con otro estilo.'],
  ['CenteredOption2', 'Centered Slides Option 2', 'La misma idea, con la tarjeta activa rellena de color.'],
  ['Fade', 'Fade', 'Transición de desvanecido con `effect: \'fade\'`.'],
  ['Cube', 'Cube Effect', 'Efecto de cubo 3D con `effect: \'cube\'`.'],
  ['Coverflow', 'Coverflow Effect', 'Efecto coverflow con `effect: \'coverflow\'`.'],
  ['Autoplay', 'Autoplay', 'Avance automático con `autoplay`; se pausa al pasar el mouse.'],
  ['Gallery', 'Gallery', 'Galería con miniaturas: el segundo carrusel se conecta al primero con `thumbs`.'],
  ['LazyLoading', 'Lazy Loading', 'Usa `loading="lazy"` en las imágenes para descargarlas solo cuando se van a ver.'],
  ['Responsive', 'Responsive Breakpoints', 'Con `breakpoints` cambias cuántas se muestran según el ancho de la pantalla.'],
  ['Virtual', 'Virtual Slides', 'Con `virtual` puedes tener cientos de diapositivas: solo se crean las visibles.'],
]

export const demos = buildDemos(comps, raws, meta)
