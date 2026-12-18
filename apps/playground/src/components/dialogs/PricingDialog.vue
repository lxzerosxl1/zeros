<script setup lang="ts">
import { ref } from 'vue'
import PricingPlans from '@/pages/front-pages/PricingPlans.vue'

/** Planes de precios dentro de un diálogo (reutiliza las mismas tarjetas de la landing y de Precios). */
const open = defineModel<boolean>({ required: true })
withDefaults(defineProps<{ current?: string }>(), { current: 'basic' })
const annual = ref(false)
</script>

<template>
  <ZDialog v-model="open" size="xl" centered title="Planes de precios" subtitle="Todos los planes incluyen más de 40 herramientas. Elige el que mejor se adapte a tu equipo.">
    <PricingPlans v-model:annual="annual" :current="current" />
  </ZDialog>
</template>
