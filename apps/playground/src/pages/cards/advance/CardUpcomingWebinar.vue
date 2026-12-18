<script setup lang="ts">
import webinar from '@/assets/images/cards/webinar.svg'
</script>

<template>
  <VCard class="h-100">
    <VCardText>
      <div class="z-webinar-img mb-4">
        <img :src="webinar" alt="">
      </div>
      <h5 class="text-h5 text-high-emphasis mb-2 z-title-lg">Próximo webinar</h5>
      <p class="text-body-2 mb-4">Arquitectura frontend moderna con Vue 3, Vite y un sistema de diseño propio.</p>
      <div class="d-flex justify-space-between flex-wrap ga-4 mb-4">
        <div class="d-flex align-center ga-3">
          <VAvatar rounded variant="tonal" color="primary" size="38"><VIcon icon="calendar" size="20" /></VAvatar>
          <div><div class="text-high-emphasis text-body-2 font-weight-medium">17 Nov 26</div><div class="text-caption">Fecha</div></div>
        </div>
        <div class="d-flex align-center ga-3">
          <VAvatar rounded variant="tonal" color="primary" size="38"><VIcon icon="clock" size="20" /></VAvatar>
          <div><div class="text-high-emphasis text-body-2 font-weight-medium">32 minutos</div><div class="text-caption">Duración</div></div>
        </div>
      </div>
      <VBtn block>Unirse al evento</VBtn>
    </VCardText>
  </VCard>
</template>

<style scoped>
.z-webinar-img { display: grid; place-items: center; border-radius: 8px; background: rgba(var(--v-theme-primary), .12); overflow: hidden; }
.z-webinar-img img { display: block; inline-size: 100%; }
.z-title-lg { font-size: 18px !important; font-weight: 500; }
</style>
