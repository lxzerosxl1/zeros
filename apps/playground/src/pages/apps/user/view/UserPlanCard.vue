<script setup lang="ts">
import { ref } from 'vue'
import type { User } from '@/data/users'

defineProps<{ user: User }>()
const upgradeOpen = ref(false)
const features = ['10 usuarios', 'Hasta 10 GB de almacenamiento', 'Soporte básico']
</script>

<template>
  <VCard class="z-plan-card">
    <VCardText class="d-flex justify-space-between align-start">
      <VChip color="primary" size="small" variant="tonal">{{ user.plan }}</VChip>
      <div class="d-flex align-baseline">
        <sup class="text-primary text-body-1">$</sup>
        <span class="text-h3 text-primary font-weight-medium">99</span>
        <sub class="text-body-1 ms-1">/mes</sub>
      </div>
    </VCardText>
    <VCardText class="pt-0">
      <ul class="z-plan-list mb-5">
        <li v-for="f in features" :key="f"><span class="z-status-dot bg-secondary" />{{ f }}</li>
      </ul>
      <div class="d-flex justify-space-between text-body-1 text-high-emphasis font-weight-medium mb-1">
        <span>Días</span><span>26 de 30 días</span>
      </div>
      <VProgressLinear :model-value="86" />
      <p class="text-body-2 mt-1">Quedan 4 días</p>
      <VBtn block @click="upgradeOpen = true">Mejorar plan</VBtn>
    </VCardText>
  </VCard>

  <ZDialog v-model="upgradeOpen" title="Mejorar plan" size="sm">
    <p class="text-center mb-5">Elige el plan que mejor se adapte a tu equipo.</p>
    <div class="d-flex ga-3 align-center">
      <ZSelect :items="['Básico - $0/mes', 'Estándar - $99/mes', 'Empresa - $499/mes', 'Equipo - $999/mes']" label="Plan" model-value="Empresa - $499/mes" />
    </div>
    <template #actions="{ close }">
      <VBtn variant="outlined" color="secondary" @click="close">Cancelar</VBtn>
      <VBtn @click="close">Mejorar</VBtn>
    </template>
  </ZDialog>
</template>
