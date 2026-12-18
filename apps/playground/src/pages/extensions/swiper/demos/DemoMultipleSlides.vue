<script setup lang="ts">
import { ZSwiper, ZSwiperSlide } from '@zeros/ui/swiper'
import { slides } from '@/data/slides'
</script>

<template>
  <ZSwiper pagination :options="{ slidesPerView: 3, spaceBetween: 24 }">
    <ZSwiperSlide v-for="(s, i) in slides.slice(0, 6)" :key="i"><img :src="s" :alt="`Paisaje ${i + 1}`" class="z-slide-img z-slide-img--short"></ZSwiperSlide>
  </ZSwiper>
</template>
