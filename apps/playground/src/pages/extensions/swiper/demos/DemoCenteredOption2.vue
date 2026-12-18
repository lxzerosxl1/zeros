<script setup lang="ts">
import { ref } from 'vue'
import { ZSwiper, ZSwiperSlide } from '@zeros/ui/swiper'

const active = ref(0)
const topics = [
  { title: 'Primeros pasos', icon: 'rocket' },
  { title: 'Precios y planes', icon: 'circle-dollar-sign' },
  { title: 'Ventas', icon: 'shopping-cart' },
  { title: 'Guía de uso', icon: 'book-open' },
  { title: 'Guía general', icon: 'info' },
]
</script>

<template>
  <ZSwiper :options="{ centeredSlides: true, slidesPerView: 'auto', spaceBetween: 24, slideToClickedSlide: true }" @ready="s => s.on('slideChange', () => (active = s.activeIndex))">
    <ZSwiperSlide v-for="(t, i) in topics" :key="t.title" class="z-topic-slide">
      <VCard :variant="i === active ? 'flat' : 'elevated'" :color="i === active ? 'primary' : undefined" class="d-flex align-center justify-center ga-2 pa-5">
        <VIcon :icon="t.icon" size="22" />
        <span :class="i === active ? '' : 'text-high-emphasis'">{{ t.title }}</span>
      </VCard>
    </ZSwiperSlide>
  </ZSwiper>
</template>
