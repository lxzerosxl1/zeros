<script setup lang="ts">
import gamepad from '@/assets/images/cards/gamepad-gold.svg'

const slides = [
  { title: 'Electrodomésticos y electrónica', items: [['16', 'Televisores'], ['40', 'Parlantes'], ['19', 'Cámaras'], ['18', 'Consolas']] },
  { title: 'Celulares y computadores', items: [['24', 'Celulares'], ['12', 'Tabletas'], ['50', 'Accesorios'], ['38', 'Computadores']] },
  { title: 'Hogar', items: [['10', 'Muebles'], ['22', 'Cocina'], ['15', 'Iluminación'], ['7', 'Decoración']] },
]
</script>

<template>
  <VCard color="primary" class="z-carousel-card h-100">
    <VCarousel cycle :interval="5000" height="auto" hide-delimiter-background :show-arrows="false">
      <VCarouselItem v-for="s in slides" :key="s.title">
        <div class="d-flex align-center justify-space-between flex-wrap">
          <div>
            <VCardItem>
              <VCardTitle class="text-white">Ventas semanales</VCardTitle>
              <VCardSubtitle class="text-white">
                Total 245.8k ventas <span class="z-up">+62% <VIcon icon="chevron-up" size="16" /></span>
              </VCardSubtitle>
            </VCardItem>
            <VCardText>
              <h6 class="text-h6 text-white mb-3">{{ s.title }}</h6>
              <div class="z-stat-grid">
                <div v-for="it in s.items" :key="it[1]" class="d-flex align-center ga-2">
                  <span class="z-stat-pill">{{ it[0] }}</span><span class="text-body-2 text-white">{{ it[1] }}</span>
                </div>
              </div>
            </VCardText>
          </div>
          <img :src="gamepad" alt="" width="150" class="me-6">
        </div>
      </VCarouselItem>
    </VCarousel>
  </VCard>
</template>

<style scoped>
.z-stat-grid { display: grid; grid-template-columns: repeat(2, minmax(110px, auto)); gap: 12px 24px; }
.z-stat-pill { min-inline-size: 30px; padding: 2px 8px; border-radius: 6px; background: rgba(255, 255, 255, .16); text-align: center; font-weight: 500; color: #fff; }
.z-up { color: #A3F7B5; font-weight: 500; }
.text-h6.text-white { color: #fff !important; }
</style>
