<script setup lang="ts">
import { ZSwiper, ZSwiperSlide } from '@zeros/ui/swiper'
import { slides } from '@/data/slides'
</script>

<template>
  <!-- 1 por vista en móvil, 3 en tablet y 5 en escritorio -->
  <ZSwiper pagination :options="{ slidesPerView: 1, spaceBetween: 16, breakpoints: { 600: { slidesPerView: 3, spaceBetween: 24 }, 1280: { slidesPerView: 5, spaceBetween: 32 } } }">
    <ZSwiperSlide v-for="(s, i) in slides.slice(0, 9)" :key="i"><img :src="s" :alt="`Paisaje ${i + 1}`" class="z-slide-img z-slide-img--thumb"></ZSwiperSlide>
  </ZSwiper>
</template>
