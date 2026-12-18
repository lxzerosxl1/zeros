<script setup lang="ts">
import { ZSwiper, ZSwiperSlide } from '@zeros/ui/swiper'
import { slides } from '@/data/slides'
</script>

<template>
  <!-- loading="lazy": cada imagen se descarga recién cuando se va a mostrar -->
  <ZSwiper navigation pagination>
    <ZSwiperSlide v-for="(s, i) in slides.slice(0, 6)" :key="i">
      <img :src="s" :alt="`Paisaje ${i + 1}`" loading="lazy" class="z-slide-img">
      <div class="swiper-lazy-preloader" />
    </ZSwiperSlide>
  </ZSwiper>
</template>
