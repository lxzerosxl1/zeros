<script setup lang="ts">
import appScreen from '@/assets/images/cards/app-screen.svg'
</script>

<template>
  <VCard class="h-100">
    <img :src="appScreen" alt="" class="z-project-img">
    <VCardText class="pt-4">
      <div class="d-flex justify-space-between align-center mb-3">
        <div class="d-flex ga-2">
          <VChip size="small" color="success" variant="tonal">Diseño UI</VChip>
          <VChip size="small" color="error" variant="tonal">Vue</VChip>
        </div>
        <ZMoreMenu :items="['Editar', 'Compartir', 'Eliminar']" />
      </div>
      <h5 class="z-title-lg text-high-emphasis mb-1">App financiera iOS</h5>
      <p class="text-body-2 mb-3"><span class="text-high-emphasis">Entrega:</span> 20/Dic/2026</p>
      <p class="text-body-2 mb-4">Administrar el dinero no es fácil. Esta app ayuda a llevar el control de ingresos y gastos sin complicaciones.</p>
      <div class="d-flex justify-space-between text-body-2 mb-1">
        <span class="text-high-emphasis">Progreso</span><span class="text-high-emphasis">68%</span>
      </div>
      <VProgressLinear :model-value="68" color="success" rounded height="8" class="mb-4" />
      <div class="d-flex justify-space-between align-center">
        <div class="z-avatar-group">
          <VAvatar v-for="(p, i) in [['AG', 'primary'], ['CR', 'success'], ['LP', 'warning'], ['MT', 'info']]" :key="i" :color="p[1]" variant="tonal" size="30" class="text-caption">{{ p[0] }}</VAvatar>
        </div>
        <div class="d-flex align-center ga-4 text-body-2">
          <span class="d-flex align-center ga-1"><VIcon icon="paperclip" size="18" />24</span>
          <span class="d-flex align-center ga-1"><VIcon icon="circle-check" size="18" />74/180</span>
        </div>
      </div>
    </VCardText>
  </VCard>
</template>

<style scoped>
.z-project-img { display: block; inline-size: 100%; block-size: 180px; object-fit: cover; }
.z-title-lg { font-size: 18px; font-weight: 500; line-height: 28px; }
</style>
