<script setup lang="ts">
import { shallowRef } from 'vue'
import { type Swiper, ZSwiper, ZSwiperSlide } from '@zeros/ui/swiper'
import { slides } from '@/data/slides'

// La instancia de miniaturas se conecta al carrusel principal
const thumbs = shallowRef<Swiper>()
const gallery = slides.slice(0, 8)
</script>

<template>
  <ZSwiper navigation :options="{ spaceBetween: 10, thumbs: { swiper: thumbs } }" class="mb-3">
    <ZSwiperSlide v-for="(s, i) in gallery" :key="i"><img :src="s" :alt="`Paisaje ${i + 1}`" class="z-slide-img"></ZSwiperSlide>
  </ZSwiper>
  <ZSwiper :options="{ spaceBetween: 10, slidesPerView: 4, freeMode: true, watchSlidesProgress: true }" class="z-swiper-thumbs" @ready="s => (thumbs = s)">
    <ZSwiperSlide v-for="(s, i) in gallery" :key="i"><img :src="s" :alt="`Miniatura ${i + 1}`" class="z-slide-img z-slide-img--thumb"></ZSwiperSlide>
  </ZSwiper>
</template>
