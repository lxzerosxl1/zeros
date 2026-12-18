<script setup lang="ts">
import { ZSwiper, ZSwiperSlide } from '@zeros/ui/swiper'
import { slides } from '@/data/slides'
</script>

<template>
  <div class="z-swiper-cube">
    <ZSwiper pagination :options="{ effect: 'cube', grabCursor: true, cubeEffect: { shadow: true, slideShadows: true, shadowOffset: 20, shadowScale: 0.94 } }">
      <ZSwiperSlide v-for="(s, i) in slides.slice(0, 4)" :key="i"><img :src="s" :alt="`Paisaje ${i + 1}`" class="z-slide-img z-slide-img--square"></ZSwiperSlide>
    </ZSwiper>
  </div>
</template>
