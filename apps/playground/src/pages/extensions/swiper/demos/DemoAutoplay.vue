<script setup lang="ts">
import { ZSwiper, ZSwiperSlide } from '@zeros/ui/swiper'
import { slides } from '@/data/slides'
</script>

<template>
  <!-- Avanza cada 2,5 s y se pausa al pasar el mouse -->
  <ZSwiper navigation pagination :options="{ centeredSlides: true, loop: true, autoplay: { delay: 2500, disableOnInteraction: false, pauseOnMouseEnter: true } }">
    <ZSwiperSlide v-for="(s, i) in slides.slice(0, 6)" :key="i"><img :src="s" :alt="`Paisaje ${i + 1}`" class="z-slide-img"></ZSwiperSlide>
  </ZSwiper>
</template>
