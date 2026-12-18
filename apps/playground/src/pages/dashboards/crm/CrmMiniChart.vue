<script setup lang="ts">
import type { EChartsOption } from '@zeros/ui'

/** Tarjeta pequeña: valor, variación, título y un mini gráfico. */
defineProps<{ value: string; change: number; title: string; option: EChartsOption }>()
</script>

<template>
  <VCard class="h-100">
    <VCardText class="pb-0">
      <div class="d-flex align-center ga-1 flex-wrap">
        <h5 class="text-h5">{{ value }}</h5>
        <span class="text-body-2" :class="change >= 0 ? 'text-success' : 'text-error'">{{ change >= 0 ? '+' : '' }}{{ change }}%</span>
      </div>
      <div class="text-body-2">{{ title }}</div>
    </VCardText>
    <VCardText class="pt-2"><ZChart :option="option" :height="110" /></VCardText>
  </VCard>
</template>
