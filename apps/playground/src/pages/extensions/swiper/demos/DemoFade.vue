<script setup lang="ts">
import { ZSwiper, ZSwiperSlide } from '@zeros/ui/swiper'
import { slides } from '@/data/slides'
</script>

<template>
  <ZSwiper navigation pagination :options="{ effect: 'fade', fadeEffect: { crossFade: true } }">
    <ZSwiperSlide v-for="(s, i) in slides.slice(0, 5)" :key="i"><img :src="s" :alt="`Paisaje ${i + 1}`" class="z-slide-img"></ZSwiperSlide>
  </ZSwiper>
</template>
