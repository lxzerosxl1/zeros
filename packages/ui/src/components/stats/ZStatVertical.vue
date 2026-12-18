<script setup lang="ts">
import ZTrend from './ZTrend.vue'

/** Estadística vertical: ícono, tendencia, valor, título y chip.
 *  <ZStatVertical title="Pedidos totales" value="155k" :change="22" icon="shopping-cart" chip="Últimos 4 meses" /> */
withDefaults(defineProps<{ title: string; value: string | number; change?: number; icon: string; color?: string; chip?: string }>(), { color: 'primary' })
</script>

<template>
  <VCard class="z-stat h-100">
    <VCardText>
      <div class="d-flex justify-space-between align-center mb-4">
        <VAvatar rounded="lg" variant="tonal" :color="color" size="40"><VIcon :icon="icon" size="24" /></VAvatar>
        <ZTrend v-if="change !== undefined" :value="change" class="text-body-2" />
      </div>
      <h5 class="text-h5">{{ value }}</h5>
      <div class="text-body-1 mb-3">{{ title }}</div>
      <VChip v-if="chip" size="small" variant="tonal">{{ chip }}</VChip>
    </VCardText>
  </VCard>
</template>
