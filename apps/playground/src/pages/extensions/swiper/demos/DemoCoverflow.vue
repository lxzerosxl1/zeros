<script setup lang="ts">
import { ZSwiper, ZSwiperSlide } from '@zeros/ui/swiper'
import { slides } from '@/data/slides'
</script>

<template>
  <ZSwiper pagination :options="{ effect: 'coverflow', grabCursor: true, initialSlide: 2, centeredSlides: true, slidesPerView: 'auto', coverflowEffect: { rotate: 50, stretch: 0, depth: 100, modifier: 1, slideShadows: true } }">
    <ZSwiperSlide v-for="(s, i) in slides.slice(0, 9)" :key="i" class="z-coverflow-slide"><img :src="s" :alt="`Paisaje ${i + 1}`" class="z-slide-img z-slide-img--square"></ZSwiperSlide>
  </ZSwiper>
</template>
