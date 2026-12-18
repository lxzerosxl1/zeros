<script setup lang="ts">
import { ref } from 'vue'
import PricingPlans from '@/pages/front-pages/PricingPlans.vue'

// Misma tabla de planes que la página pública de precios, dentro del panel
const annual = ref(false)
</script>

<template>
  <VCard>
    <VCardText class="pa-6 pa-md-12">
      <div class="text-center mb-8">
        <h4 class="text-h4 mb-2">Planes y precios</h4>
        <p class="text-body-1 mx-auto mb-0" style="max-inline-size: 520px;">Todos los planes incluyen más de 40 herramientas para impulsar tu producto. Elige el que mejor se adapte a ti.</p>
      </div>
      <PricingPlans v-model:annual="annual" />
    </VCardText>
  </VCard>
</template>
