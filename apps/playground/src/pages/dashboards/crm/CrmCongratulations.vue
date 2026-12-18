<script setup lang="ts">
import trophy from '@/assets/images/cards/trophy.svg'
</script>

<template>
  <VCard class="h-100 position-relative overflow-visible">
    <VCardText>
      <h5 class="text-h5">¡Felicidades <span class="font-weight-bold">Pablo</span>! 🎉</h5>
      <div class="text-body-1 mb-4">Mejor vendedor del mes</div>
      <h4 class="text-h4 text-primary">$42.8k</h4>
      <div class="text-body-1 mb-4">78 % de la meta 🚀</div>
      <VBtn size="small">Ver ventas</VBtn>
    </VCardText>
    <img :src="trophy" alt="" class="crm-trophy">
  </VCard>
</template>

<style scoped>
.crm-trophy {
  position: absolute;
  inset-block-end: 12px;
  inset-inline-end: 16px;
  block-size: 140px;
}
</style>
