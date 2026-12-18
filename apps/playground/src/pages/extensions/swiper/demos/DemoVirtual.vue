<script setup lang="ts">
import { shallowRef } from 'vue'
import { type Swiper, ZSwiper } from '@zeros/ui/swiper'

// 500 diapositivas, pero solo se crean en el DOM las que están cerca de la vista
const items = Array.from({ length: 500 }, (_, i) => `Diapositiva ${i + 1}`)
const swiper = shallowRef<Swiper>()
const go = (i: number) => swiper.value?.slideTo(i)
</script>

<template>
  <ZSwiper
    navigation pagination="fraction"
    :options="{ slidesPerView: 3, spaceBetween: 24, virtual: { slides: items, renderSlide: (s: unknown) => `<div class='swiper-slide z-virtual-slide'>${String(s)}</div>` } }"
    @ready="s => (swiper = s)"
  />
  <div class="d-flex flex-wrap justify-center ga-3 mt-4">
    <VBtn size="small" variant="tonal" @click="go(0)">Ir a la 1</VBtn>
    <VBtn size="small" variant="tonal" @click="go(249)">Ir a la 250</VBtn>
    <VBtn size="small" variant="tonal" @click="go(499)">Ir a la 500</VBtn>
  </div>
</template>
