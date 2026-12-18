<script setup lang="ts">
import { ZSwiper, ZSwiperSlide } from '@zeros/ui/swiper'
import { slides } from '@/data/slides'
</script>

<template>
  <!-- 4 columnas x 2 filas -->
  <ZSwiper pagination :options="{ slidesPerView: 4, grid: { rows: 2, fill: 'row' }, spaceBetween: 24 }" class="z-swiper-grid">
    <ZSwiperSlide v-for="(s, i) in slides" :key="i"><img :src="s" :alt="`Paisaje ${i + 1}`" class="z-slide-img z-slide-img--thumb"></ZSwiperSlide>
  </ZSwiper>
</template>
