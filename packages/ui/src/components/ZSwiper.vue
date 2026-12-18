<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import Swiper from 'swiper'
import {
  A11y, Autoplay, EffectCoverflow, EffectCube, EffectFade, FreeMode, Grid, Keyboard, Navigation, Pagination, Thumbs, Virtual,
} from 'swiper/modules'
import type { SwiperOptions } from 'swiper/types'
import 'swiper/css/bundle'

/**
 * Carrusel de Zeros (basado en Swiper, licencia MIT).
 *   <ZSwiper navigation pagination :options="{ loop: true }">
 *     <ZSwiperSlide v-for="s in slides" :key="s.id">…</ZSwiperSlide>
 *   </ZSwiper>
 *
 * - `options`: cualquier opción de Swiper (slidesPerView, spaceBetween, effect, grid, autoplay, breakpoints…).
 * - `navigation`: flechas propias con íconos Lucide.
 * - `pagination`: true (puntos) o 'bullets' | 'progressbar' | 'fraction'.
 * - `@ready(swiper)`: entrega la instancia (útil para galerías con miniaturas).
 * Impórtalo desde `@zeros/ui/swiper` para que Swiper solo se cargue donde se usa.
 */
const props = withDefaults(defineProps<{
  options?: SwiperOptions
  navigation?: boolean
  pagination?: boolean | 'bullets' | 'progressbar' | 'fraction'
}>(), { options: () => ({}), navigation: false, pagination: false })

const emit = defineEmits<{ ready: [swiper: Swiper] }>()

const el = ref<HTMLElement>()
const prev = ref<HTMLElement>()
const next = ref<HTMLElement>()
const pag = ref<HTMLElement>()
const swiper = shallowRef<Swiper>()

onMounted(() => {
  const o = props.options
  const params: SwiperOptions = {
    modules: [A11y, Autoplay, EffectCoverflow, EffectCube, EffectFade, FreeMode, Grid, Keyboard, Navigation, Pagination, Thumbs, Virtual],
    observer: true,
    observeParents: true,
    a11y: { prevSlideMessage: 'Anterior', nextSlideMessage: 'Siguiente', firstSlideMessage: 'Primera diapositiva', lastSlideMessage: 'Última diapositiva', paginationBulletMessage: 'Ir a la diapositiva {{index}}' },
    ...o,
  }
  // Solo se agregan si se piden (pasar `undefined` rompería los valores por defecto de Swiper)
  if (props.navigation) params.navigation = { prevEl: prev.value!, nextEl: next.value! }
  if (props.pagination) {
    params.pagination = {
      el: pag.value!, clickable: true, type: props.pagination === true ? 'bullets' : props.pagination,
      ...(typeof o.pagination === 'object' ? o.pagination : {}),
    }
  }
  swiper.value = new Swiper(el.value!, params)
  emit('ready', swiper.value)
})

// Galería: la instancia de miniaturas puede llegar después de crear el carrusel principal
watch(() => (props.options.thumbs as { swiper?: Swiper } | undefined)?.swiper, t => {
  const s = swiper.value
  if (!s || !t || !s.thumbs) return
  s.thumbs.swiper = t
  s.thumbs.init()
  s.thumbs.update(true)
})

onBeforeUnmount(() => swiper.value?.destroy(true, true))
defineExpose({ swiper })
</script>

<template>
  <div ref="el" class="swiper z-swiper">
    <div class="swiper-wrapper"><slot /></div>
    <div v-if="pagination" ref="pag" class="swiper-pagination" />
    <template v-if="navigation">
      <button ref="prev" type="button" class="z-swiper__nav z-swiper__nav--prev" aria-label="Anterior"><VIcon icon="chevron-left" size="22" /></button>
      <button ref="next" type="button" class="z-swiper__nav z-swiper__nav--next" aria-label="Siguiente"><VIcon icon="chevron-right" size="22" /></button>
    </template>
  </div>
</template>
